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
        self._send(
            {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "initialize",
                "params": {
                    "protocolVersion": "2024-11-05",
                    "capabilities": {},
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

    def call(self, tool, arguments):
        self._id += 1
        self._send(
            {
                "jsonrpc": "2.0",
                "id": self._id + 1,
                "method": "tools/call",
                "params": {"name": tool, "arguments": arguments},
            }
        )
        while True:
            msg = self._recv()
            if msg.get("id") == self._id + 1:
                if "error" in msg:
                    raise RuntimeError(msg["error"].get("message", str(msg["error"])))
                result = msg["result"]
                if result.get("isError"):
                    raise RuntimeError(
                        " ".join(
                            c.get("text", "") for c in result.get("content", [])
                        )[:600]
                    )
                texts = [c.get("text", "") for c in result.get("content", [])]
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
