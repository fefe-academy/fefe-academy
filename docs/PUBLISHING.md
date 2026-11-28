# Publishing FEFE Academy to GitHub

How the site reaches `fefe.academy`, and what was learned doing it.

---

## The stack

| piece | what it is |
|---|---|
| the generator | Astro 7, with Tailwind 4 and KaTeX for the formulas |
| the content | Markdown files under `src/content/topics/`, one per topic |
| the pages | `src/pages/` — the index, the levels, the subjects, the topic template |
| the search | Pagefind, run over the built site after the build |
| the host | GitHub Pages, on the Actions workflow |
| the domain | `fefe.academy`, with a `CNAME` file in `public/` |

## The pipeline

```
npm ci                  → the lockfile must satisfy the runner's npm
node scripts/check-content.mjs   → the content lint, before the build
npm run build           → Astro, then Pagefind
actions/upload-pages-artifact    → the built site
actions/deploy-pages            → GitHub Pages
```

The workflow is `.github/workflows/deploy.yml`. It runs on every push to
`main`.

---

## The two things that have to happen in order

### 1. The repository, the Pages site and the custom domain

The repository was created through the **official GitHub MCP server**
(`ghcr.io/github/github-mcp-server`), which is the same server Hermes is
wired to. The call is `create_repository` with `name`, `description`,
`private: false` and `autoInit: false`.

Then, with a token that acts as the repository's owner:

```
POST /repos/{owner}/{repo}/pages   {"build_type": "workflow"}
PUT  /repos/{owner}/{repo}/pages   {"cname": "fefe.academy"}
```

Both calls are needed. The Pages site has to exist **before** the
workflow can deploy to it, and the custom domain has to be set **before**
the DNS changes, so that nobody else can claim the domain in the gap.

The `CNAME` file in `public/` is not enough on its own — the workflow's
own token cannot create the Pages site, so `actions/configure-pages`
fails with `Resource not accessible by integration` even with
`enablement: true`.

### 2. The DNS

See `docs/DOMAIN.md` for the records. In short: four A records for the
apex, one CNAME for `www`, and the Squarespace records removed. A bare
domain cannot be a CNAME, which is why the apex needs the four A
records.

---

## Things that cost time, and what they teach

### The MCP creates the repository under the token's account

`create_repository` takes no owner argument. The repository always lands
under the account the token belongs to. `fefe-academy` is a personal
account, not an organisation, so there is no organisation to point it at.

The consequence: a token that acts as another account creates the
repository on the wrong account, and it has to be moved or deleted
afterwards.

### The device-flow token is app-restricted

The GitHub device flow works with client id
`Iv1.b507a08c87ecfe98` (GitHub's own "GitHub Copilot Plugin"). It
returns a `ghu_` user token that reads fine — `get_me`, the repository
list, the Pages configuration — but two calls come back `403 Resource
not accessible by integration`:

```
POST /user/repos      → cannot create a repository
POST /repos/{o}/{r}/pages   → cannot create a Pages site
```

The token is scoped to what that app is allowed to do, not to the OAuth
scope that was asked for. A full user token (a personal access token)
does not have this limit.

### A repository transfer needs the recipient to accept

`POST /repos/{owner}/{repo}/transfer` with `new_owner` returns `202`
immediately. The repository does not move until the receiving account
accepts, which happens in that account's own notifications. Until then
the source still owns it, and the Pages site and the custom domain stay
with it.

### The lockfile has to satisfy the runner's npm

The first deploy failed at `npm ci` with:

```
npm error `npm ci` can only install packages when your package.json and
package-lock.json ... are in sync.
npm error Missing: @emnapi/core@1.11.3 from lock file
```

The lockfile had been written by npm 11, which omits the optional
`@emnapi/*` packages. The runner has Node 22, and npm 10, which wants
them. Regenerating the lockfile with npm 10 satisfies both:

```
npx npm@10 install --package-lock-only
```

After that both npm 10 and npm 11 accept it.

### The `npm ci` step is worth keeping

`npm ci` refuses to install anything that is not exactly what the
lockfile says. It is slower than `npm install` and it is the reason the
deploy is reproducible.

---

## The scripts in `scripts/`

| script | what it does |
|---|---|
| `mcp_call.py` | calls one tool on the MCP server, with the token in a file |
| `publish.py` | creates the repository, pushes, enables Pages, sets the domain, watches the deploy |
| `publish_when_authorized.py` | waits for the token, then runs `publish.py` |
| `device_flow.py` | keeps a device code alive until the owner authorizes it |
| `authorize_device.py` | fills GitHub's device-code form, which splits the code across nine fields |
| `dns_to_github_pages.py` | reads the live DNS records and prints the replacement |
| `oauth_loopback.py` | catches the OAuth callback on a loopback address |
| `job_log.py` | fetches a job log and prints the interesting lines |
| `check-content.mjs` | the content lint, run by the workflow |
| `build-topics.mjs` | generates the topic pages from the course map |
