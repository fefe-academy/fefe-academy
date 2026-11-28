#!/usr/bin/env python3
"""Wait for the device-flow token, then publish the site.

Runs the whole publish sequence as soon as the token file appears:

    python3 scripts/publish_when_authorized.py <token_file> <state_file> [site_dir]

The token file is produced by scripts/device_flow.py once the owner has
authorized the device code while signed in as fefe-academy. Nothing is
printed except progress and public identifiers; the token itself is never
printed.
"""
import json
import os
import subprocess
import sys
import time

SITE = sys.argv[3] if len(sys.argv) > 3 else "/home/grf/PycharmProjects/fefe-academy"


def main():
    token_file, state_file = sys.argv[1], sys.argv[2]
    deadline = time.time() + 60 * 60 * 4
    announced = None

    while time.time() < deadline:
        if os.path.exists(token_file):
            print("the token is here; publishing")
            out = subprocess.run(
                [sys.executable, os.path.join(SITE, "scripts", "publish.py"), token_file, SITE],
                capture_output=True, text=True, timeout=3600,
            )
            print(out.stdout)
            if out.stderr.strip():
                print("the stderr:", out.stderr.strip()[:1500])
            return out.returncode

        if os.path.exists(state_file):
            try:
                state = json.load(open(state_file))
            except Exception:
                state = {}
            code = state.get("user_code")
            if code and code != announced:
                announced = code
                print("waiting for the authorization of code %s" % code, flush=True)
        time.sleep(10)

    print("no authorization arrived")
    return 1


if __name__ == "__main__":
    sys.exit(main())
