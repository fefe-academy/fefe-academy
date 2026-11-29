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
# The flag the device flow watches for a request to issue a fresh code.
REFRESH_FLAG = os.environ.get("FEFE_REFRESH_FLAG", "/tmp/fefe_refresh")


def main():
    token_file, state_file = sys.argv[1], sys.argv[2]
    # The deadline has to outlast the owner's absence. Four hours was not
    # enough: the owner read the message hours after it was sent, and the
    # watcher gave up before the code they typed was authorised.
    deadline = time.time() + 60 * 60 * 24 * 7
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

            # If the code the owner was given has expired, ask the flow for
            # a fresh one. The owner may be reading a message from hours ago
            # and typing a code that no longer works.
            expires = state.get("expires_at") or 0
            if expires and expires < time.time() + 120:
                try:
                    # touch, not utime: utime fails on a file that is not
                    # there yet, and the flag is removed by the flow.
                    with open(REFRESH_FLAG, "w"):
                        pass
                    print("the code was about to expire; asking for a fresh one", flush=True)
                    announced = None
                except OSError:
                    pass
        time.sleep(10)

    print("no authorization arrived")
    return 1


if __name__ == "__main__":
    sys.exit(main())
