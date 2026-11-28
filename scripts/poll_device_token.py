#!/usr/bin/env python3
"""Poll GitHub's device flow for the MCP authorization and store the token.

The token is written to a mode-600 file and never printed. The script exits 0
when a token arrives, 1 when the code expires without one.

    python3 scripts/poll_device_token.py <device_json> <out_file>
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

CLIENT_ID = "Iv1.b507a08c87ecfe98"
TOKEN_URL = "https://github.com/login/oauth/access_token"


def poll(device_code, interval, deadline):
    while time.time() < deadline:
        body = urllib.parse.urlencode(
            {
                "client_id": CLIENT_ID,
                "device_code": device_code,
                "grant_type": "urn:ietf:params:oauth:grant-type:device_code",
            }
        ).encode()
        req = urllib.request.Request(
            TOKEN_URL,
            data=body,
            headers={
                "Content-Type": "application/x-www-form-urlencoded",
                "Accept": "application/json",
                "User-Agent": "fefe-academy-mcp/1.0",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                data = json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            data = json.loads(e.read().decode() or "{}")
        except Exception:
            data = {}

        if data.get("access_token"):
            return data
        err = data.get("error")
        if err in ("expired_token", "access_denied", "incorrect_device_code"):
            return {"error": err}
        time.sleep(interval)
    return {"error": "expired_token"}


def main():
    device = json.load(open(sys.argv[1]))
    out_path = sys.argv[2]
    result = poll(
        device["device_code"],
        device.get("interval", 5),
        time.time() + device.get("expires_in", 900) - 10,
    )
    if "access_token" not in result:
        print("NO TOKEN: %s" % result.get("error", "unknown"))
        return 1

    fd = os.open(out_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as fh:
        json.dump(result, fh)
    print("TOKEN RECEIVED (stored at %s, not printed)" % out_path)
    return 0


if __name__ == "__main__":
    sys.exit(main())
