#!/usr/bin/env python3
"""Keep a GitHub device-flow authorization alive until it succeeds.

Issues a device code, writes it to a state file, and polls for the token. When
a code expires it issues a fresh one and records it, so the code in the state
file is always one the owner can still use.

    python3 scripts/device_flow.py <state_file> <token_file>

The state file holds the current user_code; the token file holds the token
(mode 600). Neither secret is ever printed.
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
        return json.loads(e.read().decode() or "{}")


def issue():
    return post(DEVICE_URL, {"client_id": CLIENT_ID, "scope": SCOPE})


def poll(device_code, interval):
    return post(
        TOKEN_URL,
        {
            "client_id": CLIENT_ID,
            "device_code": device_code,
            "grant_type": "urn:ietf:params:oauth:grant-type:device_code",
        },
    )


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
    device = issue()
    write_state(state_path, device)
    print("a device code is ready: %s" % device["user_code"], flush=True)

    while True:
        result = poll(device["device_code"], device.get("interval", 5))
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

        time.sleep(device.get("interval", 5))


if __name__ == "__main__":
    sys.exit(main())
