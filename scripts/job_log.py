#!/usr/bin/env python3
"""Fetch the log of a GitHub Actions job and print the interesting lines.

    python3 scripts/job_log.py <owner> <repo> <run_id>

The job log endpoint answers with a redirect to a signed blob URL, which
rejects the Authorization header. So the redirect is followed without it.
"""
import io
import json
import re
import sys
import urllib.error
import urllib.request
import zipfile

ENV = "/home/grf/.hermes/.env"


def token():
    with open(ENV, encoding="utf-8") as fh:
        for line in fh:
            if line.startswith("GITHUB_TOKEN_GRFONE="):
                return line.split("=", 1)[1].strip().strip("\"'")
    raise SystemExit("no token")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return urllib.request.Request(newurl, headers={})


OPENER = urllib.request.build_opener(NoRedirect)


def fetch(url, auth=True):
    headers = {"Accept": "application/vnd.github+json"}
    if auth:
        headers["Authorization"] = "Bearer " + token()
    try:
        with OPENER.open(urllib.request.Request(url, headers=headers), timeout=60) as r:
            return r.status, r.headers, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read()


def main():
    owner, repo, run_id = sys.argv[1], sys.argv[2], sys.argv[3]
    st, h, data = fetch(
        "https://api.github.com/repos/%s/%s/actions/runs/%s/jobs" % (owner, repo, run_id)
    )
    jobs = json.loads(data)["jobs"]
    for job in jobs:
        print("the job: %s | %s | %s" % (job["name"], job["status"], job.get("conclusion")))
        for step in job.get("steps", []):
            print("   %-42s %-12s %s" % (step["name"], step["status"], step.get("conclusion")))

    st, h, data = fetch(
        "https://api.github.com/repos/%s/%s/actions/jobs/%s/logs" % (owner, repo, jobs[0]["id"])
    )
    if st in (301, 302, 307, 308):
        st, h, data = fetch(h.get("Location"), auth=False)
    if data[:2] == b"PK":
        z = zipfile.ZipFile(io.BytesIO(data))
        text = "".join(z.read(n).decode("utf-8", "replace") for n in z.namelist() if n.endswith(".txt"))
    else:
        text = data.decode("utf-8", "replace")

    keep = [
        l for l in text.split("\n")
        if re.search(r"(npm ERR|ERR!|npm ci|error|Error|Cannot|ENOENT|EUSAGE|lockfile|Missing|not found)", l)
    ]
    print()
    print("\n".join(keep[-50:])[:4000])


if __name__ == "__main__":
    main()
