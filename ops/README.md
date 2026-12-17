# ops — keeping the free database alive and backed up

The Supabase project behind the accounts runs on the Free plan, which
pauses a project after about seven days without database activity and
keeps no automatic backups. These two scripts cover both.

| script | when | what |
|---|---|---|
| `keepalive.py` | 09:40, 15:40, 21:40 daily | one `select count(*) from public.profiles` so the project never goes a week without a query; logs `keepalive ok: 200, profiles=N` |
| `dump_db.py` | Sundays, 10:10 | `pg_dump --data-only` of the six public tables to `/home/grf/backups/fefe-academy/`, newest 8 kept, directory `700`, files `600` |

Both run as **systemd user timers** on this machine:

    fefe-academy-keepalive.timer  →  fefe-academy-keepalive.service
    fefe-academy-dump.timer       →  fefe-academy-dump.service

    systemctl --user list-timers 'fefe-academy-*'
    systemctl --user start fefe-academy-keepalive.service   # run it now
    journalctl --user -u fefe-academy-keepalive.service -n 20

`Persistent=true` on both timers, so a missed run catches up after a
reboot. The keep-alive runs three times a day because Supabase's own
docs say "a few user requests to the database each day" is typically
what keeps a Free project awake. The machine lingers (`loginctl show-user grf | grep Linger` →
`Linger=yes`), so the timers fire without a login session.

## Why these connect to the pooler

The direct database host (`db.<ref>.supabase.co`) is **IPv6-only**, which
this machine cannot route to. The pooler is IPv4:

- `aws-2-us-east-1.pooler.supabase.com` — the project's own pooler host
  (from `GET /v1/projects/<ref>/config/database/pooler`; `aws-0`/`aws-1`
  answer `tenant/user ... not found`).
- port **6543** for `keepalive.py` (transaction mode is fine for one query)
- port **5432** for `dump_db.py` (session mode: one connection for the
  whole dump)

## Why the keep-alive is not a REST request

The site's browser client holds the **publishable** key. Since
`0002_badges.sql` the `anon` role can read nothing at all, so a REST
count on `profiles` answers `401 permission denied for table profiles`.
A real `psql` query from the `postgres` role is both simpler and a
better signal that the database is awake.

## Credentials

Both scripts read `~/.hermes/profiles/fefe-agent-profile/.env`
(override with `FEFE_ENV`). The database password goes in `PGPASSWORD`
for the child process, never in the connection URL, so it does not show
in `ps`.

The dump holds learner data. It is written **outside the repository**
(`/home/grf/backups/fefe-academy/`), which is public. Never commit one.

## Restoring the dump

    gunzip -c fefe-academy_YYYY-MM-DD.sql.gz | psql "<pooler dsn>"
