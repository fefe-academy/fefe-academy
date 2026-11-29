#!/usr/bin/env bash
# Print the current GitHub device code, and issue a fresh one first.
#
#    bash scripts/fresh_code.sh
#
# The device codes are short-lived, so a code quoted in an old message is
# usually dead by the time it is read. This touches the refresh flag, waits
# for the running device_flow.py to issue a new code, and prints it.
#
# The code itself is a one-time authorisation code, not a credential: it
# only works for the account that types it, and it is useless once used or
# expired. It is printed here because the owner has to type it.
set -u

SITE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STATE="${STATE:-/tmp/fefe_state.json}"
TOKEN="${TOKEN:-/tmp/fefe_token.json}"
FLAG="${FLAG:-/tmp/fefe_refresh}"

if [ -f "$TOKEN" ]; then
  echo "the token has already arrived; nothing to authorise"
  exit 0
fi

old="$(python3 -c "import json,sys; print(json.load(open('$STATE')).get('user_code',''))" 2>/dev/null || true)"

touch "$FLAG"

for _ in $(seq 1 30); do
  sleep 1
  new="$(python3 -c "import json,sys; print(json.load(open('$STATE')).get('user_code',''))" 2>/dev/null || true)"
  if [ -n "$new" ] && [ "$new" != "$old" ]; then
    echo "the code is: $new"
    echo "go to https://github.com/login/device and type it"
    exit 0
  fi
done

echo "the flow did not issue a new code; check that device_flow.py is running"
exit 1
