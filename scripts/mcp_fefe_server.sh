#!/usr/bin/env bash
# Run the official GitHub MCP server as the FEFE Academy account.
#
# The token lives in ~/.hermes/.env as FEFE_GITHUB_TOKEN and is never
# printed. If it is not there, the server is not started and the reason
# is stated instead, so a missing token cannot break the session.
#
# The MCP server decides whose account the tools act as by the token it
# is given. This entry therefore acts as fefe-academy, and creates,
# reads and deletes repositories under that account — which is the whole
# point of a separate entry from the grfone one.
set -u

ENV_FILE="${HOME}/.hermes/.env"
IMAGE="ghcr.io/github/github-mcp-server:v1.12.2"

if [ ! -f "$ENV_FILE" ]; then
  echo "the MCP server for fefe-academy did not start: ${ENV_FILE} is missing." >&2
  exit 1
fi

TOKEN="$(grep -E '^FEFE_GITHUB_TOKEN=' "$ENV_FILE" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'" | tr -d '[:space:]')"

if [ -z "$TOKEN" ]; then
  echo "the MCP server for fefe-academy did not start: FEFE_GITHUB_TOKEN is not set in ${ENV_FILE}." >&2
  echo "The owner has to create a personal access token while signed in as fefe-academy and put it there." >&2
  exit 1
fi

# The token has to be in the environment of the docker command, because
# `-e NAME` without a value copies it from there. Without the export the
# server finds no token and falls back to the OAuth device flow, which
# needs the owner to authorise a code in a browser.
export GITHUB_PERSONAL_ACCESS_TOKEN="$TOKEN"

exec docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN "$IMAGE"
