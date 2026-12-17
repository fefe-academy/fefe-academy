#!/usr/bin/env python3
"""Keep the Supabase Free project awake.

Supabase pauses a Free project that shows too little database activity
over a 7-day window. Supabase's docs say "a few user requests to the
database each day" is typically enough to prevent that. This runs three
times a day from a systemd user timer (09:40, 15:40, 21:40) and makes
one tiny query each time, so the project never goes a week without a
request.

Why a direct database query: the site's browser client uses the
publishable key, and after the badge migration the `anon` role can read
nothing at all (the row level security policies are the whole security
model, and anon has no policies). So the keep-alive cannot be a plain
REST count on `profiles` - that now answers 401. It connects to the
pooler with psql instead, which is a real database query from a real
role.

The password goes in PGPASSWORD, never in the URL, so it is not visible
in `ps` output.

    python3 ops/keepalive.py

Exit 0 on success; prints the row count it read. Exit 1 on failure.
"""
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ENV = os.environ.get(
    "FEFE_ENV", "/home/grf/.hermes/profiles/fefe-agent-profile/.env"
)
POOLER_HOST = os.environ.get("FEFE_POOLER_HOST", "aws-2-us-east-1.pooler.supabase.com")
LOG = os.environ.get("FEFE_KEEPALIVE_LOG", "")


def load_env(path):
    """Read KEY=VALUE lines without printing any value."""
    out = {}
    try:
        with open(path) as fh:
            for line in fh:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                out[k.strip()] = v.strip().strip('"').strip("'")
    except OSError as err:
        print("cannot read the env file:", err, file=sys.stderr)
    return out


def log(line):
    print(line)
    if LOG:
        try:
            os.makedirs(os.path.dirname(LOG), exist_ok=True)
            with open(LOG, "a") as fh:
                fh.write(line + "\n")
        except OSError:
            pass


def main():
    env = load_env(ENV)
    ref = env.get("SUPABASE_PROJECT_REF")
    password = env.get("SUPABASE_DB_PASSWORD")
    if not ref or not password:
        log("keepalive FAILED: SUPABASE_PROJECT_REF / SUPABASE_DB_PASSWORD missing")
        return 1

    # No password in the URL: psql reads it from PGPASSWORD.
    dsn = f"postgresql://postgres.{ref}@{POOLER_HOST}:6543/postgres?sslmode=require"
    sql = "select count(*) from public.profiles"
    started = time.time()
    proc = subprocess.run(
        ["psql", dsn, "-tAc", sql],
        capture_output=True, text=True, timeout=60,
        env={**os.environ, "PGPASSWORD": password, "PGCONNECT_TIMEOUT": "30"},
    )
    took = time.time() - started

    if proc.returncode != 0:
        log("keepalive FAILED: " + (proc.stderr or "").strip()[:400])
        return 1

    log(f"keepalive ok: 200, profiles={proc.stdout.strip()}, {took:.1f}s")
    return 0


if __name__ == "__main__":
    sys.exit(main())
