#!/usr/bin/env python3
"""Keep a GitHub device-flow authorization alive until it succeeds.

Issues a device code, writes it to a state file, and polls for the token. When
a code expires it issues a fresh one and records it, so the code in the state
file is always one the owner can still use.

    python3 scripts/device_flow.py <state_file> <token_file> [refresh_flag]

The state file holds the current user_code; the token file holds the token
(mode 600). Neither secret is ever printed.

The owner can ask for a fresh code at any moment without waiting for the
old one to expire: touch the refresh flag (the optional third argument)
and the flow issues a new code and records it. That matters because the
codes are short-lived and the owner may only see the message after the
one they were given has gone.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

CLIENT_ID = "Iv1.b507a08c87ecfe98"
# delete_repo is included so the throwaway repositories can be removed afterwards.
SCOPE = "repo delete_repo read:user user:email"
DEVICE_URL = "https://github.com/login/device/code"
TOKEN_URL = "https://github.com/login/oauth/access_token"


def post(url, data):
    """POST and return the decoded JSON.

    A network failure (a timeout, a dropped connection) is returned as
    {"error": "network"} rather than raised. The caller decides whether to
    retry; the flow must survive a flaky network without losing the
    device code the owner is in the middle of typing.
    """
    req = urllib.request.Request(
        url,
        data=urllib.parse.urlencode(data).encode(),
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json",
            "User-Agent": "fefe-academy-mcp/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        # A 4xx/5xx still carries a JSON body, which may hold the real error.
        try:
            return json.loads(e.read().decode() or "{}")
        except ValueError:
            return {"error": "http_%s" % e.code}
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        return {"error": "network", "detail": str(e)[:120]}


def issue(retries=6):
    """Get a device code, retrying through a flaky network."""
    for attempt in range(retries):
        result = post(DEVICE_URL, {"client_id": CLIENT_ID, "scope": SCOPE})
        if result.get("device_code"):
            return result
        print(
            "could not reach GitHub for a device code (%s); retrying" % result.get("error"),
            flush=True,
        )
        time.sleep(5 * (attempt + 1))
    raise SystemExit("no device code could be issued")


def poll(device_code, interval):
    return post(
        TOKEN_URL,
        {
            "client_id": CLIENT_ID,
            "device_code": device_code,
            "grant_type": "urn:ietf:params:oauth:grant-type:device_code",
        },
    )


def interval_of(device):
    """The polling interval, as a number."""
    try:
        return max(5, int(device.get("interval", 5)))
    except (TypeError, ValueError):
        return 5


def write_state(path, device):
    tmp = path + ".tmp"
    with open(tmp, "w") as fh:
        json.dump(
            {
                "user_code": device["user_code"],
                "verification_uri": device["verification_uri"],
                "expires_at": time.time() + device["expires_in"],
            },
            fh,
        )
    os.replace(tmp, path)


def write_token(path, token):
    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as fh:
        json.dump(token, fh)


def main():
    state_path, token_path = sys.argv[1], sys.argv[2]
    refresh_flag = sys.argv[3] if len(sys.argv) > 3 else None
    device = issue()
    write_state(state_path, device)
    print("a device code is ready: %s" % device["user_code"], flush=True)

    while True:
        # The owner can ask for a new code at any time. This is the only
        # way they can act on a message they read late: the code they were
        # given has usually expired by then.
        if refresh_flag and os.path.exists(refresh_flag):
            try:
                os.remove(refresh_flag)
            except OSError:
                pass
            device = issue()
            write_state(state_path, device)
            print("a fresh code is ready: %s" % device["user_code"], flush=True)
            continue

        result = poll(device["device_code"], interval_of(device))
        if result.get("access_token"):
            write_token(token_path, result)
            print("TOKEN RECEIVED (stored, not printed)", flush=True)
            return 0

        err = result.get("error")
        if err in ("expired_token", "access_denied", "incorrect_device_code"):
            device = issue()
            write_state(state_path, device)
            print("the code expired; a fresh one is ready: %s" % device["user_code"], flush=True)
            continue

        if err == "network":
            # The network hiccuped, not the authorization. Keep the same code
            # and try again; the owner may be typing it right now.
            print("the network hiccuped; still waiting for %s" % device["user_code"], flush=True)
            time.sleep(5)
            continue

        time.sleep(interval_of(device))


if __name__ == "__main__":
    sys.exit(main())
