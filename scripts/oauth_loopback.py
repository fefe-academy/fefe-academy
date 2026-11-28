#!/usr/bin/env python3
"""Catch the OAuth callback on a loopback address and save the code.

GitHub's OAuth apps allow a loopback redirect with any port, so the browser
can be pointed at http://127.0.0.1:<port>/ and the authorization code comes
back to this server.

    python3 scripts/oauth_loopback.py <port> <output_file>

Runs until the code arrives, then writes it to the output file and exits.
"""
import sys
import urllib.parse
from http.server import BaseHTTPRequestHandler, HTTPServer


class Handler(BaseHTTPRequestHandler):
    out_path: str = ""

    def do_GET(self):
        query = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        code = (query.get("code") or [""])[0]
        if code:
            with open(self.out_path, "w") as fh:
                fh.write(code)
            body = b"<html><body style='font-family:sans-serif;padding:3rem'>" \
                   b"<h1>Authorized</h1><p>You can close this tab.</p></body></html>"
        else:
            body = b"<html><body style='font-family:sans-serif;padding:3rem'>" \
                   b"<h1>Nothing received</h1></body></html>"
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
        if code:
            # the code arrived; the caller stops the server
            raise SystemExit(0)

    def log_message(self, format, *args):
        pass


def main():
    port = int(sys.argv[1])
    Handler.out_path = sys.argv[2]
    server = HTTPServer(("127.0.0.1", port), Handler)
    print("waiting on http://127.0.0.1:%d/" % port, flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
