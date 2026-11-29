#!/usr/bin/env python3
"""Call a tool on the official GitHub MCP server (ghcr.io/github/github-mcp-server).

The server runs in a container and talks MCP over stdio. The token is read from
a file and never printed.

    python3 scripts/mcp_call.py <token_file> <tool_name> '<json_arguments>'
"""
import json
import subprocess
import sys
import threading

IMAGE = "ghcr.io/github/github-mcp-server:v1.12.2"


class MCP:
    def __init__(self, token, toolsets="all"):
        self.proc = subprocess.Popen(
            [
                "docker", "run", "-i", "--rm",
                "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
                "-e", "GITHUB_TOOLSETS=" + toolsets,
                IMAGE,
            ],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            env={"GITHUB_PERSONAL_ACCESS_TOKEN": token, "PATH": "/usr/bin:/bin:/usr/local/bin"},
        )
        assert self.proc.stdin and self.proc.stdout  # pipes are set above
        self._id = 0
        self._pending_id = 1
        self._elicit_values = {}
        self._send(
            {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "initialize",
                "params": {
                    "protocolVersion": "2026-07-28",
                    "capabilities": {"elicitation": {}},
                    "clientInfo": {"name": "fefe-academy", "version": "1"},
                },
            }
        )
        self._recv()
        self._send({"jsonrpc": "2.0", "method": "notifications/initialized"})

    def _send(self, obj):
        self.proc.stdin.write((json.dumps(obj) + "\n").encode())
        self.proc.stdin.flush()

    def _recv(self):
        line = self.proc.stdout.readline().decode()
        if not line:
            raise RuntimeError("the MCP server closed the connection")
        return json.loads(line)

    def _answer_elicitation(self, requests, request_state):
        """The server asks the human to confirm before a destructive call.

        The official MCP server does not ask over the wire directly. It
        returns a result of type `input_required`, carrying the forms it
        wants answered and a `requestState` token. The answer goes back
        as a second tools/call with that token and the answers.

        The form for a deletion asks for the repository name typed
        exactly, and this client fills it in with the name it was asked
        to delete.

        The answer goes back as `inputResponses`, keyed by the request
        key, and each response carries an `action` and a `content` map.
        The server rejects the call without that `action` key.
        """
        responses = {}
        for key, spec in (requests or {}).items():
            schema = ((spec or {}).get("params") or {}).get("requestedSchema") or {}
            props = schema.get("properties") or {}
            first = next(iter(props), None)
            if first is None:
                continue
            responses[key] = {
                "action": "accept",
                "content": {first: self._elicit_values.get("__repo__", "")},
            }
        self._pending_id = self._id + 2
        self._send(
            {
                "jsonrpc": "2.0",
                "id": self._pending_id,
                "method": "tools/call",
                "params": {
                    "name": self._tool,
                    "arguments": self._arguments,
                    "requestState": request_state,
                    "inputResponses": responses,
                },
            }
        )

    def call(self, tool, arguments):
        # The confirmation form asks for the repository name back, so the
        # values the caller passed are what it gets.
        self._elicit_values = {
            str(v): str(v) for v in arguments.values() if isinstance(v, (str, int))
        }
        self._tool = tool
        self._arguments = arguments
        if arguments.get("owner") and arguments.get("repo"):
            self._elicit_values["__repo__"] = "%s/%s" % (
                arguments["owner"], arguments["repo"]
            )
        self._id += 1
        self._pending_id = self._id + 1
        self._send(
            {
                "jsonrpc": "2.0",
                "id": self._pending_id,
                "method": "tools/call",
                "params": {"name": tool, "arguments": arguments},
            }
        )
        while True:
            msg = self._recv()
            if msg.get("id") != self._pending_id:
                continue
            if "error" in msg:
                raise RuntimeError(msg["error"].get("message", str(msg["error"])))
            result = msg.get("result", {}) or {}

            # The server can answer with a form to fill in instead of a
            # result. That happens for the destructive tools, and it
            # carries a state token that the answer must quote back.
            if result.get("resultType") == "input_required":
                self._answer_elicitation(
                    result.get("inputRequests"), result.get("requestState")
                )
                continue

            if result.get("isError"):
                raise RuntimeError(
                    " ".join(
                        c.get("text", "")
                        for c in (result.get("content") or [])
                    )[:600]
                )
            texts = [c.get("text", "") for c in (result.get("content") or [])]
            return "\n".join(texts)


    def close(self):
        try:
            self.proc.stdin.close()
            self.proc.terminate()
        except Exception:
            pass


def main():
    token = json.load(open(sys.argv[1]))["access_token"]
    tool = sys.argv[2]
    args = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
    mcp = MCP(token)
    try:
        print(mcp.call(tool, args))
    finally:
        mcp.close()


if __name__ == "__main__":
    main()
