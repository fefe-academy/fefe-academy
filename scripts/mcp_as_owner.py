#!/usr/bin/env python3
"""Call a GitHub MCP tool as the OWNER of a repository.

The MCP server takes the token from GITHUB_PERSONAL_ACCESS_TOKEN, and the
token decides whose account the tools act as. `create_repository` has no
owner argument, so a token belonging to `grfone` creates the repository
under `grfone` — which is not what the FEFE Academy site belongs to.

This script runs the MCP server with a token that belongs to the target
account, so every tool call acts as that account.

    python3 scripts/mcp_as_owner.py <owner> <tool_name> '<json_arguments>'

The token is read from the environment, never printed. Two ways to
supply it:

  FEFE_GITHUB_TOKEN   the token itself, in the environment
  FEFE_GITHUB_TOKEN_FILE  a file holding the token

If neither is set, the script looks for the SSH key that is registered
on the target account and prints the steps for the owner, because an
SSH key can push but cannot authorise an API token.
"""
import json
import os
import subprocess
import sys

IMAGE = "ghcr.io/github/github-mcp-server:v1.12.2"


def find_token():
    """The token for the target account, or None."""
    token = os.environ.get("FEFE_GITHUB_TOKEN")
    if token:
        return token.strip()
    path = os.environ.get("FEFE_GITHUB_TOKEN_FILE")
    if path and os.path.exists(path):
        with open(path) as handle:
            return handle.read().strip()
    return None


def owner_identity(token):
    """Which account does this token act as? The login, never the token."""
    import urllib.request

    request = urllib.request.Request("https://api.github.com/user")
    request.add_header("Authorization", "Bearer " + token)
    request.add_header("Accept", "application/vnd.github+json")
    with urllib.request.urlopen(request, timeout=30) as response:
        body = json.loads(response.read().decode())
    return body.get("login")


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    owner = sys.argv[1]
    tool = sys.argv[2]
    arguments = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}

    token = find_token()
    if not token:
        print("no token for the target account.", file=sys.stderr)
        print(file=sys.stderr)
        print(
            "To give the MCP server access to %s, the owner has to "
            "create a personal access token while signed in as that "
            "account:" % owner,
            file=sys.stderr,
        )
        print(
            "  1. Open https://github.com/settings/tokens/new while "
            "signed in as %s." % owner,
            file=sys.stderr,
        )
        print(
            "  2. Give it a name, set an expiry, and tick these "
            "scopes:",
            file=sys.stderr,
        )
        print(
            "     - repo        (full control of private repositories, "
            "and the public one)",
            file=sys.stderr,
        )
        print(
            "     - delete_repo (so the MCP can delete a repository)",
            file=sys.stderr,
        )
        print(
            "     - workflow    (so the Pages deployment workflow can run)",
            file=sys.stderr,
        )
        print(
            "     - read:user   (so the server can report whose account "
            "it is acting as)",
            file=sys.stderr,
        )
        print(
            "  3. Copy the token once. Put it in the file "
            "~/.hermes/.env as:",
            file=sys.stderr,
        )
        print("       FEFE_GITHUB_TOKEN=<the token>", file=sys.stderr)
        print(
            "  The token is never printed, and never sent anywhere but "
            "GitHub.",
            file=sys.stderr,
        )
        return 5

    identity = owner_identity(token)
    if identity != owner:
        print(
            "refusing to act as %s: this token belongs to %s."
            % (owner, identity),
            file=sys.stderr,
        )
        return 4

    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import mcp_call

    mcp = mcp_call.MCP(token)
    try:
        print(mcp.call(tool, arguments))
    finally:
        mcp.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
