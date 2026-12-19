#!/usr/bin/env bash
# Run the official GitHub MCP server as the FEFE Academy account.
#
# The token lives in the token file written by scripts/github_oauth_token.py.
# It holds an access token and a refresh token; the script refreshes the
# access token before it expires, so the account is authorised once and
# then never again. The token is never printed.
#
# The MCP server on its own keeps its OAuth token in memory only, which is
# why it asks the owner to authorise a code every time it starts. This
# wrapper gives it a token that survives.
#
# If the token file is missing or stale, the server is not started and the
# reason is stated, so a missing token cannot break the session.
set -u

SITE="/home/grf/PycharmProjects/fefe-academy"
IMAGE="ghcr.io/github/github-mcp-server:v1.12.2"
# The token lives in the profile's secrets directory, not /tmp: /tmp is
# cleared on reboot and this token never expires, so losing it would mean
# walking the owner through the device flow again.
TOKEN_FILE="${FEFE_TOKEN_FILE:-$HOME/.hermes/profiles/fefe-agent-profile/secrets/fefe_token_fefe.json}"

if [ ! -f "$TOKEN_FILE" ]; then
  echo "the MCP server for fefe-academy did not start: no token file at ${TOKEN_FILE}." >&2
  echo "Run: python3 ${SITE}/scripts/github_oauth_token.py fefe-academy ${TOKEN_FILE}" >&2
  echo "and type the code it prints at https://github.com/login/device" >&2
  exit 1
fi

# Refresh the access token if it is about to expire. The script prints
# nothing sensitive, and exits non-zero only when it cannot refresh.
if ! python3 "$SITE/scripts/github_oauth_token.py" fefe-academy "$TOKEN_FILE" >/dev/null 2>&1; then
  echo "the MCP server for fefe-academy did not start: the token could not be refreshed." >&2
  echo "Run: python3 ${SITE}/scripts/github_oauth_token.py fefe-academy ${TOKEN_FILE}" >&2
  echo "and authorise it again." >&2
  exit 1
fi

TOKEN="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["access_token"])' "$TOKEN_FILE")"

if [ -z "$TOKEN" ]; then
  echo "the MCP server for fefe-academy did not start: the token file has no access token." >&2
  exit 1
fi

# The token has to be in the environment of the docker command, because
# `-e NAME` without a value copies it from there. Without the export the
# server finds no token and falls back to the OAuth device flow, which
# needs the owner to authorise a code in a browser.
export GITHUB_PERSONAL_ACCESS_TOKEN="$TOKEN"

exec docker run -i --rm \
  -e GITHUB_PERSONAL_ACCESS_TOKEN \
  "$IMAGE"
