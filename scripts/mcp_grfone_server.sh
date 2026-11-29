#!/usr/bin/env bash
# Run the official GitHub MCP server as the grfone account.
#
# The token lives in the token file written by scripts/github_oauth_token.py.
# It holds an access token and a refresh token; the script refreshes the
# access token before it expires, so the account is authorised once and
# then never again. The token is never printed.
#
# This is the sibling of mcp_fefe_server.sh. The MCP server acts as
# whoever the token belongs to, and the two accounts need to be separate:
# create_repository has no owner argument, so the token decides which
# account a new repository lands on.
set -u

SITE="/home/grf/PycharmProjects/fefe-academy"
IMAGE="ghcr.io/github/github-mcp-server:v1.12.2"
TOKEN_FILE="${FEFE_TOKEN_FILE:-/tmp/fefe_token_grfone.json}"

if [ ! -f "$TOKEN_FILE" ]; then
  echo "the MCP server for grfone did not start: no token file at ${TOKEN_FILE}." >&2
  echo "Run: python3 ${SITE}/scripts/github_oauth_token.py grfone ${TOKEN_FILE}" >&2
  echo "and type the code it prints at https://github.com/login/device" >&2
  exit 1
fi

# Refresh the access token if it is about to expire.
if ! python3 "$SITE/scripts/github_oauth_token.py" grfone "$TOKEN_FILE" >/dev/null 2>&1; then
  echo "the MCP server for grfone did not start: the token could not be refreshed." >&2
  echo "Run: python3 ${SITE}/scripts/github_oauth_token.py grfone ${TOKEN_FILE}" >&2
  echo "and authorise it again." >&2
  exit 1
fi

TOKEN="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["access_token"])' "$TOKEN_FILE")"

if [ -z "$TOKEN" ]; then
  echo "the MCP server for grfone did not start: the token file has no access token." >&2
  exit 1
fi

export GITHUB_PERSONAL_ACCESS_TOKEN="$TOKEN"

exec docker run -i --rm \
  -e GITHUB_PERSONAL_ACCESS_TOKEN \
  "$IMAGE"
