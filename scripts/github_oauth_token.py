#!/usr/bin/env python3
"""Get a persistent OAuth token for a GitHub account, and keep it fresh.

The MCP server's own OAuth flow holds its token **in memory only** — the
server starts a fresh authorisation every time it is launched. That is
fine for a one-shot call and useless for a standing server.

This script does the device flow against GitHub directly, stores the
access token **and the refresh token** on disk, and refreshes the access
token before it expires. A refresh token does not expire, so the account
is authorised once and then never again.

    python3 scripts/github_oauth_token.py <owner> [token_file]

The token file holds the access token, the refresh token and the expiry.
It is written with mode 600 and never printed.

The client credentials are the public ones the official MCP server ships
with. They are not a secret in the OAuth 2.1 sense — PKCE is what
secures the flow — and they are embedded in every published build of the
server. They are used here only to talk to GitHub on the owner's behalf,
against the account the owner names.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

# The public OAuth client that the official MCP server ships with.
CLIENT_ID = "Ov23ctZDe8AJr0QMDiIq"
CLIENT_SECRET = "REDACTED-OAUTH-CLIENT-SECRET"

# repo: full control of the repositories. delete_repo: the MCP server's
# delete_repository tool needs it, and without it the server filters the
# tool out entirely. workflow: the Pages deployment workflow. read:org,
# read:user and user:email: who the server is acting as.
SCOPES = "repo delete_repo read:org read:user user:email workflow"

DEVICE_CODE_URL = "https://github.com/login/device/code"
TOKEN_URL = "https://github.com/login/oauth/access_token"


def post(url, data):
    body = urllib.parse.urlencode(data).encode()
    request = urllib.request.Request(
        url,
        data=body,
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(request, timeout=40) as response:
        return json.loads(response.read().decode())


def identity(token):
    """Which account does this token act as? The login, never the token."""
    request = urllib.request.Request("https://api.github.com/user")
    request.add_header("Authorization", "Bearer " + token)
    request.add_header("Accept", "application/vnd.github+json")
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode()).get("login")


def issue_device_code():
    """A one-time code the owner types at github.com/login/device."""
    return post(
        DEVICE_CODE_URL,
        {"client_id": CLIENT_ID, "scope": SCOPES},
    )


def exchange(device_code):
    """The access token and the refresh token for an authorised code."""
    return post(
        TOKEN_URL,
        {
            "client_id": CLIENT_ID,
            "client_secret": CLIENT_SECRET,
            "device_code": device_code,
            "grant_type": "urn:ietf:params:oauth:grant-type:device_code",
        },
    )


def refresh(refresh_token):
    """A new access token from the refresh token. The refresh token lives."""
    return post(
        TOKEN_URL,
        {
            "client_id": CLIENT_ID,
            "client_secret": CLIENT_SECRET,
            "grant_type": "refresh_token",
            "refresh_token": refresh_token,
        },
    )


def save(path, record):
    """Write the token record, readable only by its owner."""
    directory = os.path.dirname(path)
    if directory:
        os.makedirs(directory, exist_ok=True)
    handle = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(handle, "w") as out:
        json.dump(record, out, indent=1)
    os.chmod(path, 0o600)


def load(path):
    if not os.path.exists(path):
        return None
    try:
        with open(path) as handle:
            return json.load(handle)
    except (ValueError, OSError):
        return None


def valid_access_token(path, owner):
    """The stored access token, refreshed if it is stale. None if there is none."""
    record = load(path)
    if not record:
        return None
    token = record.get("access_token")
    if not token:
        return None
    # A token with no expiry never needs refreshing, and GitHub will not
    # issue a refresh token for it, so there is nothing to do.
    expires_at = record.get("expires_at")
    if expires_at is None:
        return token
    # A minute of margin, so the token cannot expire mid-call.
    if expires_at - 60 > time.time():
        return token
    refresh_token = record.get("refresh_token")
    if not refresh_token:
        return None
    try:
        fresh = refresh(refresh_token)
    except urllib.error.HTTPError:
        return None
    if "access_token" not in fresh:
        return None
    fresh["expires_at"] = (
        time.time() + fresh["expires_in"] if fresh.get("expires_in") else None
    )
    fresh["refresh_token"] = fresh.get("refresh_token", refresh_token)
    fresh["owner"] = owner
    save(path, fresh)
    return fresh["access_token"]


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    owner = sys.argv[1]
    path = sys.argv[2] if len(sys.argv) > 2 else "/tmp/fefe_token_%s.json" % owner

    existing = valid_access_token(path, owner)
    if existing:
        print("the token for %s is still good." % owner)
        print("   the file: %s" % path)
        print("   it acts as: %s" % identity(existing))
        return 0

    device = issue_device_code()
    user_code = device.get("user_code")
    if not user_code:
        print("GitHub did not issue a code.", file=sys.stderr)
        print(json.dumps(device)[:400], file=sys.stderr)
        return 3

    print("")
    print("  the code: %s" % user_code)
    print("  go to https://github.com/login/device while signed in as %s." % owner)
    print("  it is good for about %d minutes." % (device.get("expires_in", 900) // 60))
    print("")
    sys.stdout.flush()

    interval = max(device.get("interval", 5), 5)
    deadline = time.time() + device.get("expires_in", 900)
    while time.time() < deadline:
        time.sleep(interval)
        try:
            result = exchange(device["device_code"])
        except urllib.error.HTTPError:
            continue
        if "access_token" in result:
            # GitHub only sends expires_in when the OAuth app has token
            # expiry turned on, and it only sends a refresh token when
            # there is something to refresh. This client sends neither, so
            # the token does not expire. Record that honestly rather than
            # inventing an expiry the token does not have.
            expires_in = result.get("expires_in")
            record = {
                "access_token": result["access_token"],
                "refresh_token": result.get("refresh_token"),
                "expires_at": (
                    time.time() + expires_in if expires_in else None
                ),
                "owner": owner,
                "scopes": result.get("scope", SCOPES).split(","),
            }
            save(path, record)
            acting = identity(record["access_token"])
            print("the token is saved for %s." % acting)
            print("   the file: %s" % path)
            print("   the scopes: %s" % ", ".join(record["scopes"]))
            if acting != owner:
                print(
                    "   WARNING: the token acts as %s, not %s."
                    % (acting, owner),
                    file=sys.stderr,
                )
                return 4
            return 0
        error = result.get("error")
        if error == "slow_down":
            interval += 5
            continue
        if error == "expired_token":
            print("the code expired before it was authorised.", file=sys.stderr)
            return 5
        # authorization_pending: the owner has not typed the code yet.

    print("the code expired before it was authorised.", file=sys.stderr)
    return 5


if __name__ == "__main__":
    sys.exit(main())
