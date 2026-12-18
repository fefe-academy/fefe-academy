# Connecting `fefe.academy` to the site

Two things, in this order: the **push** (so GitHub has the site) and
the **DNS** (so the domain points at it).

---

## 1. The push: the repository

**This step is already done.** The SSH key is registered on the
`fefe-academy` account, and the site is pushed, deployed and live.

The key is an **account-level** key (it appears in the account's own key
list, not in a repository's deploy-key list), so it authenticates as
`fefe-academy` itself:

```
ssh -T git@github.com
→ Hi fefe-academy! You've successfully authenticated...
```

The **public** half, for the record:

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAIgkMdMq9TcaLaEmHzX9Blao3uNBKcffhqtuKfq7hqq fefe-academy deploy key
```

Fingerprint, so you can check it matches:
`SHA256:I7NQ71pTzwUnGaa10C6G9Z4lPsOAhYRda2ZpZxb9Dn0`

The private half never leaves this machine, and there is no token to
store, rotate or revoke.

### The repository

| field | value |
|---|---|
| the name | `fefe-academy` |
| the owner | the `fefe-academy` account |
| the visibility | public — GitHub Pages on the free plan serves public repositories only |
| the description | The FEFE Academy: a free course in physics, chemistry, biology, geology and mathematics, in five levels. |
| the homepage | `https://fefe.academy` |

It was created through the official GitHub MCP server, which is the same
server Hermes is wired to. The Pages site is already enabled on the
Actions workflow, and the custom domain is already set to
`fefe.academy` — GitHub is waiting for the DNS below.

**Settings → Pages → Build and deployment → Source: GitHub Actions** is
already set. The workflow in `.github/workflows/deploy.yml` builds and
deploys on every push to `main`.

**Settings → Pages → Build and deployment → Source: GitHub Actions.**

The workflow in `.github/workflows/deploy.yml` builds and deploys on
every push to `main`. The `CNAME` file in `public/` is copied into the
built site, so the custom domain picks itself up.

**Settings → Pages → Custom domain → `fefe.academy` → Save** — also
already done.

That was set **before** the DNS change below, on purpose. GitHub asks
for this order for a reason: it proves you control the domain before
you point traffic at it, and it stops anyone else from claiming the
domain in the gap.

---

## 2. The DNS: what to change in Squarespace

**One note before you start.** Squarespace asks for a verification code
by email before it lets you change DNS records, and it sends that code
to the address on the account. That is a step only you can take: read
the code from the email and type it into the box Squarespace shows.

Your domain is registered and hosted at Squarespace, and the DNS
records you are looking at are Squarespace's defaults — they point
`fefe.academy` at Squarespace's own servers. They have to be
replaced, because a domain name cannot have a CNAME and an A record
at the same time.

**Before you change anything:** set the TTL on the records you are
about to touch to **5 minutes**, so the change propagates quickly.
You can raise it back to 4 hours afterwards.

### Delete these four records

| type | name | data | why |
|---|---|---|---|
| A | @ | `198.185.159.144` | Squarespace's web server |
| A | @ | `198.185.159.145` | Squarespace's web server |
| A | @ | `198.49.23.144` | Squarespace's web server |
| A | @ | `198.49.23.145` | Squarespace's web server |

### Delete these two as well

| type | name | data | why |
|---|---|---|---|
| CNAME | www | `ext-sq.squarespace.com` | Squarespace's web server |
| HTTPS | @ | `alpn="h2,http/1.1" ipv4hint="…"` | Squarespace's own certificate hint |

### Add four A records for the bare domain

A bare domain (`fefe.academy`) is an **apex**, and an apex cannot be a
CNAME. GitHub's documentation for an apex domain asks for A records
pointing at the four Pages servers:

| type | name | data | TTL |
|---|---|---|---|
| **A** | **@** | **`185.199.108.153`** | 5 min |
| **A** | **@** | **`185.199.109.153`** | 5 min |
| **A** | **@** | **`185.199.110.153`** | 5 min |
| **A** | **@** | **`185.199.111.153`** | 5 min |

Squarespace also offers an **ALIAS** record, which does the same job in
one line. If you would rather have one record than four, add an
**ALIAS** at `@` pointing to `fefe-academy.github.io` instead of the
four A records — but not both.

### Add one CNAME for `www`

| type | name | data | TTL |
|---|---|---|---|
| **CNAME** | **www** | **`fefe-academy.github.io`** | 5 min |

The value points at the **account's** Pages domain, with no repository
name in it. With the apex and `www` both configured this way, GitHub
redirects one to the other automatically.

### Leave these alone

| type | name | why |
|---|---|---|
| TXT | @ | the SPF record — it is about email, not the website |
| TXT | _dmarc | the email security policy |
| TXT | _domainkey | the DKIM key |
| CNAME | _domainconnect | Squarespace's own domain-Connect verification |

The nameservers stay as they are: `nsa1`–`nsa4.squarespacedns.com`.
Squarespace keeps hosting the DNS; it simply stops pointing the
domain at its own websites.

---

## 3. What happens next

1. The DNS change takes a few minutes to propagate. Check it with
   `dig fefe.academy` — you want to see
   `185.199.108.153` (and the other three).
2. GitHub Pages sees the domain, issues a TLS certificate for
   `fefe.academy` automatically, and serves the site over HTTPS.
3. Turn on **Settings → Pages → Enforce HTTPS** once the certificate
   is issued.

**Watch for:** GitHub sometimes shows a "Domain already assigned to
another site" warning if the domain was pointed at a Pages site
before. If that happens, remove the old assignment in the old
repository, or ask — it is a one-click fix in the GitHub settings.

---

## 4. Checking it worked

```bash
dig +short fefe.academy          # → 185.199.108.153 (and the other three)
dig +short www.fefe.academy       # → fefe-academy.github.io
curl -I https://fefe.academy     # → 200, and an HTTP/2 response
```

And in the GitHub repository: **Actions** shows the deploy run, and
**Settings → Pages** shows the deployment as "served from
`fefe.academy`".
