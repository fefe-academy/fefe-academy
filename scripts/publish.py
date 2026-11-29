#!/usr/bin/env python3
"""Create the GitHub repository for FEFE Academy and publish the site.

Steps, in the order GitHub requires:

1. create the repository through the official MCP server (it lands in the
   token's own account, which is the fefe-academy account)
2. push the site over SSH, using the key already registered on that account
3. enable GitHub Pages on the Actions workflow
4. set the custom domain
5. watch the first deploy

    python3 scripts/publish.py <token_json> [site_dir]

The token is read from the file and never printed.
"""
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request

REPO = os.environ.get("FEFE_REPO", "fefe-academy/fefe-academy")
SSH_KEY = os.environ.get("FEFE_SSH_KEY", "/home/grf/.ssh/fefe-academy_deploy")
PUSH_SSH = os.environ.get("FEFE_PUSH_SSH", "1") == "1"
SITE = sys.argv[2] if len(sys.argv) > 2 else "/home/grf/PycharmProjects/fefe-academy"


def remote_names(remote, repo):
    """Does this push URL point at exactly this owner/repo?

    The owner and the repository have to match, whatever form the URL
    takes: SSH, HTTPS, with or without a scheme, with or without a
    trailing ".git". A URL naming a different owner, or a different
    repository under the right owner, is not the one that was authorised.
    """
    # Strip the scheme and the credentials, then read the path. The SSH
    # form has no scheme and separates the host from the path with a
    # colon, so it is handled first.
    if "@" in remote and ":" in remote.split("@", 1)[-1]:
        path = remote.split("@", 1)[-1].split(":", 1)[-1]
    else:
        without_scheme = remote.split("://", 1)[-1]
        without_credentials = without_scheme.split("@", 1)[-1]
        path = without_credentials.split("/", 1)[-1] if "/" in without_credentials else ""
    path = path.strip("/")
    if path.endswith(".git"):
        path = path[:-4]
    wanted = repo.rstrip("/")
    if wanted.endswith(".git"):
        wanted = wanted[:-4]
    return path == wanted


def api(token, path, method="GET", body=None):
    req = urllib.request.Request("https://api.github.com" + path, method=method)
    req.add_header("Authorization", "Bearer " + token)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("X-GitHub-Api-Version", "2022-11-28")
    if body is not None:
        req.data = json.dumps(body).encode()
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode() or "{}")


def mcp_call(token_file, tool, args):
    out = subprocess.run(
        [sys.executable, os.path.join(SITE, "scripts", "mcp_call.py"), token_file, tool,
         json.dumps(args)],
        capture_output=True, text=True, timeout=300,
    )
    if out.returncode != 0:
        raise RuntimeError("the MCP call failed: %s" % (out.stderr.strip() or out.stdout.strip())[:500])
    return out.stdout.strip()


def main():
    token_file = sys.argv[1]
    token = json.load(open(token_file))["access_token"]
    name = REPO.split("/", 1)[1]

    print("== 1. who the MCP is acting as ==")
    me = mcp_call(token_file, "get_me", {})
    print("  ", me[:200])
    # create_repository puts the repository under the token's own account. If the
    # token belongs to somebody else, the repository lands on the wrong account
    # and has to be removed, so check before going any further.
    login = json.loads(me).get("login")
    if login != REPO.split("/", 1)[0]:
        raise SystemExit(
            "the token acts as %r but the repository must belong to %r" % (login, REPO.split("/", 1)[0])
        )

    print("\n== 2. the repository, through the MCP ==")
    print("  ", mcp_call(token_file, "create_repository", {
        "name": name,
        "description": "The FEFE Academy: a free course in physics and chemistry, in five levels.",
        "private": False,      # Pages on the free plan only serves public repositories
        "autoInit": False,     # the push below brings the history
    })[:300])

    status, repo = api(token, "/repos/" + REPO)
    if status != 200:
        raise SystemExit("the repository was not created: %s %s" % (status, repo))
    print("   the repository is public:", not repo["private"])

    print("\n== 3. the site, over SSH ==")
    env = dict(os.environ)
    env["GIT_SSH_COMMAND"] = (
        "ssh -o BatchMode=yes -o IdentitiesOnly=yes -i %s -o StrictHostKeyChecking=accept-new" % SSH_KEY
    )
    # The remote is fixed. It is never taken from the environment without
    # a check, because pushing the site to the wrong account is the one
    # mistake that cannot be undone by deleting the repository.
    owner = REPO.split("/", 1)[0]
    remote = "git@github.com:%s.git" % REPO
    if not PUSH_SSH:
        remote = os.environ["FEFE_PUSH_URL"]
        # An override is allowed, but it has to name the same
        # repository. The check is on the owner/repo path in the URL, not
        # on a loose substring: "grfone" appears inside a correct URL for
        # fefe-academy too, and a substring test would wave that through.
        # The point of the check is that the site never lands on an
        # account nobody authorised.
        if not remote_names(remote, REPO):
            raise SystemExit(
                "the push URL does not name %r, so the site would be "
                "published to the wrong owner. Refusing." % REPO
            )
    subprocess.run(["git", "-C", SITE, "remote", "remove", "origin"], env=env)
    subprocess.run(["git", "-C", SITE, "remote", "add", "origin", remote], env=env)
    if PUSH_SSH:
        push = subprocess.run(["git", "-C", SITE, "push", "-u", "origin", "main"],
                              capture_output=True, text=True, env=env)
    else:
        import tempfile
        ask = tempfile.NamedTemporaryFile("w", delete=False, suffix=".sh")
        ask.write("#!/bin/sh\nexec git \"$@\"\n")
        ask.close()
        os.chmod(ask.name, 0o700)
        env["GIT_ASKPASS"] = ask.name
        env["GIT_TERMINAL_PROMPT"] = "0"
        env["GIT_USERNAME"] = "x-access-token"
        env["GIT_PASSWORD"] = os.environ["FEFE_PUSH_TOKEN"]
        try:
            push = subprocess.run(["git", "-C", SITE, "push", "--force", remote, "main"],
                                  capture_output=True, text=True, env=env)
        finally:
            os.unlink(ask.name)
    print("  ", (push.stdout or push.stderr).strip()[-400:])
    if push.returncode != 0:
        raise SystemExit("the push failed")
    print("   the push succeeded")

    print("\n== 4. GitHub Pages, on the Actions workflow ==")
    status, pages = api(token, "/repos/%s/pages" % REPO)
    if status == 404:
        status, pages = api(token, "/repos/%s/pages" % REPO, "POST",
                            {"build_type": "workflow", "source": {"branch": "main", "path": "/"}})
    print("   the Pages site:", status, pages.get("build_type") or pages.get("message"))

    print("\n== 5. the custom domain ==")
    status, updated = api(token, "/repos/%s/pages" % REPO, "PUT", {"cname": "fefe.academy"})
    print("   the CNAME:", status, updated.get("cname") or updated.get("message"))

    print("\n== 6. the first deploy ==")
    run_id = None
    for _ in range(30):
        status, runs = api(token, "/repos/%s/actions/runs?per_page=5" % REPO)
        for r in runs.get("workflow_runs", []):
            if r["name"] == "Deploy to GitHub Pages":
                run_id = r["id"]
                break
        if run_id:
            break
        time.sleep(8)
    if not run_id:
        print("   no deploy run appeared")
        return
    while True:
        status, run = api(token, "/repos/%s/actions/runs/%s" % (REPO, run_id))
        print("   the run is %s" % run["status"])
        if run["status"] == "completed":
            print("   the conclusion:", run["conclusion"])
            break
        time.sleep(10)

    status, pages = api(token, "/repos/%s/pages" % REPO)
    print("\n== the result ==")
    print(json.dumps({k: pages.get(k) for k in ("url", "cname", "status", "build_type")}, indent=2))
    print("\nThe DNS still points at Squarespace. Change it now, as docs/DOMAIN.md describes.")


if __name__ == "__main__":
    main()
