#!/usr/bin/env python3
"""Run a GitHub MCP tool as whoever authorises the device code.

The official MCP server can log in with OAuth instead of a Personal
Access Token. It asks for a one-time code, the owner types it at
https://github.com/login/device while signed in as the account they want
the tools to act as, and the server holds the resulting token in memory
for the life of the session.

**The token is in memory only. Nothing is written to disk.** So this
script runs the whole thing in one session: it asks for the code, waits
for the owner to authorise it, and then makes the tool call.

    python3 scripts/mcp_device_login.py <tool_name> '<json_arguments>'

The code is printed to the owner. The token never is.
"""
import json
import os
import re
import subprocess
import sys
import time

IMAGE = "ghcr.io/github/github-mcp-server:v1.12.2"
DEVICE_URL = "https://github.com/login/device"


PROC = None


def main():
    global PROC
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    tool = sys.argv[1]
    arguments = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}

    proc = subprocess.Popen(
        [
            "docker", "run", "-i", "--rm",
            "-e", "GITHUB_OAUTH_SCOPES=repo,delete_repo,read:org,read:user,user:email,workflow",
            IMAGE,
        ],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
    )
    PROC = proc
    assert proc.stdin and proc.stdout

    counter = [0]

    def send(obj):
        proc.stdin.write((json.dumps(obj) + "\n").encode())
        proc.stdin.flush()

    def recv():
        line = proc.stdout.readline().decode()
        if not line:
            raise RuntimeError("the MCP server closed the connection")
        return json.loads(line)

    counter[0] += 1
    send(
        {
            "jsonrpc": "2.0",
            "id": counter[0],
            "method": "initialize",
            "params": {
                "protocolVersion": "2026-07-28",
                "capabilities": {"elicitation": {}},
                "clientInfo": {"name": "fefe-academy", "version": "1"},
            },
        }
    )
    recv()
    send({"jsonrpc": "2.0", "method": "notifications/initialized"})

    # The tool list comes first: the server filters the tools by the
    # scopes it was asked for, and a tool it does not offer is not
    # callable at all.
    counter[0] += 1
    send({"jsonrpc": "2.0", "id": counter[0], "method": "tools/list", "params": {}})
    while True:
        message = recv()
        if message.get("id") == counter[0]:
            break
    offered = {t["name"] for t in (message.get("result", {}) or {}).get("tools", [])}
    if tool not in offered:
        print(
            "the MCP server does not offer %r with these scopes. It "
            "offers %d tools." % (tool, len(offered)),
            file=sys.stderr,
        )
        return 6

    # The first call comes back as a request for the device code.
    counter[0] += 1
    send(
        {
            "jsonrpc": "2.0",
            "id": counter[0],
            "method": "tools/call",
            "params": {"name": tool, "arguments": arguments},
        }
    )
    while True:
        message = recv()
        if message.get("id") != counter[0]:
            continue
        result = message.get("result", {}) or {}
        if result.get("resultType") != "input_required":
            break
        for spec in (result.get("inputRequests") or {}).values():
            text = ((spec.get("params") or {}).get("message") or "")
            code = re.search(r"enter the code ([A-Z0-9-]+)", text)
            if code:
                print("")
                print("  the code: %s" % code.group(1))
                print("  go to %s while signed in as the account you want." % DEVICE_URL)
                print("  it is good for about 15 minutes.")
                print("")
                sys.stdout.flush()
            state = result.get("requestState")
            responses = {}
            for key, item in (result.get("inputRequests") or {}).items():
                schema = ((item.get("params") or {}).get("requestedSchema") or {})
                first = next(iter(schema.get("properties") or {}), None)
                if first:
                    responses[key] = {
                        "action": "accept",
                        "content": {first: arguments.get("repo", "")},
                    }
            counter[0] += 1
            send(
                {
                    "jsonrpc": "2.0",
                    "id": counter[0],
                    "method": "tools/call",
                    "params": {
                        "name": tool,
                        "arguments": arguments,
                        "requestState": state,
                        "inputResponses": responses,
                    },
                }
            )
        break

    # If the server wanted a code, the call has not happened yet. Ask again:
    # the server has the token by then, and it does not ask twice.
    if message.get("result", {}).get("resultType") == "input_required":
        deadline = time.time() + 900
        while time.time() < deadline:
            time.sleep(5)
            counter[0] += 1
            send(
                {
                    "jsonrpc": "2.0",
                    "id": counter[0],
                    "method": "tools/call",
                    "params": {"name": tool, "arguments": arguments},
                }
            )
            while True:
                message = recv()
                if message.get("id") != counter[0]:
                    continue
                break
            result = message.get("result", {}) or {}
            if result.get("resultType") != "input_required":
                break
        else:
            print("the authorisation did not arrive in time.", file=sys.stderr)
            return 1

    result = message.get("result", {}) or {}
    if result.get("isError"):
        print(
            " ".join(c.get("text", "") for c in (result.get("content") or []))[:800],
            file=sys.stderr,
        )
        return 3
    texts = [c.get("text", "") for c in (result.get("content") or [])]
    print("\n".join(texts))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    finally:
        if PROC is not None:
            try:
                PROC.stdin.close()
                PROC.terminate()
            except Exception:
                pass
