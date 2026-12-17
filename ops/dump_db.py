#!/usr/bin/env python3
"""Weekly data backup of the FEFE Academy database.

The Supabase Free plan has no automatic backups. The repository holds
the schema (supabase/migrations) and the lesson catalogue, not the
learners' data. This writes a data-only dump of the six public tables
to a private directory outside the repository, and keeps the last few
weeks.

It runs through the Supabase pooler: the direct database host is
IPv6-only and is not reachable from this machine, while the pooler
answers on IPv4. Session mode (port 5432) is used so the dump holds a
single connection.

    python3 ops/dump_db.py

Exit 0 when a dump was written; prints its path and size. Exit 1
otherwise. The password goes in PGPASSWORD, never on the command line.
"""
import gzip
import os
import subprocess
import sys
import time

ENV = os.environ.get(
    "FEFE_ENV", "/home/grf/.hermes/profiles/fefe-agent-profile/.env"
)
POOLER_HOST = os.environ.get("FEFE_POOLER_HOST", "aws-2-us-east-1.pooler.supabase.com")
# Outside the repository on purpose: learner data must never be
# committed, and the repository is public.
DEST = os.environ.get(
    "FEFE_DUMP_DIR",
    "/home/grf/backups/fefe-academy",
)
KEEP = int(os.environ.get("FEFE_DUMP_KEEP", "8"))
TABLES = (
    "public.badges",
    "public.lessons",
    "public.profiles",
    "public.lesson_progress",
    "public.xp_events",
    "public.user_badges",
)


def load_env(path):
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


def main():
    env = load_env(ENV)
    ref = env.get("SUPABASE_PROJECT_REF")
    password = env.get("SUPABASE_DB_PASSWORD")
    if not ref or not password:
        print("dump FAILED: SUPABASE_PROJECT_REF / SUPABASE_DB_PASSWORD missing", file=sys.stderr)
        return 1

    os.makedirs(DEST, exist_ok=True)
    # learner data: only the owner may read the directory or the dump
    os.chmod(DEST, 0o700)
    stamp = time.strftime("%Y-%m-%d")
    final = os.path.join(DEST, f"fefe-academy_{stamp}.sql.gz")
    part = final + ".part"

    dsn = f"postgresql://postgres.{ref}@{POOLER_HOST}:5432/postgres?sslmode=require"
    cmd = [
        "pg_dump", dsn,
        "--data-only", "--no-owner", "--no-privileges",
    ]
    for t in TABLES:
        cmd += ["--table", t]

    started = time.time()
    # dump plain SQL first, then gzip it: a GzipFile is not an OS file
    # object, so it cannot be handed to subprocess as stdout
    plain = final + ".sql"
    try:
        with open(plain, "wb") as out:
            proc = subprocess.run(
                cmd, stdout=out, stderr=subprocess.PIPE,
                timeout=300,
                env={**os.environ, "PGPASSWORD": password, "PGCONNECT_TIMEOUT": "30"},
            )
    except subprocess.TimeoutExpired:
        for f in (plain, part):
            if os.path.exists(f):
                os.unlink(f)
        print("dump FAILED: timed out", file=sys.stderr)
        return 1

    if proc.returncode != 0:
        for f in (plain, part):
            if os.path.exists(f):
                os.unlink(f)
        print("dump FAILED:", proc.stderr.decode("utf-8", "ignore").strip()[:400], file=sys.stderr)
        return 1

    with open(plain, "rb") as src, gzip.open(part, "wb") as dst:
        while True:
            chunk = src.read(1 << 20)
            if not chunk:
                break
            dst.write(chunk)
    os.unlink(plain)
    os.replace(part, final)
    os.chmod(final, 0o600)
    size = os.path.getsize(final)

    # keep the newest KEEP files, drop the rest
    olds = sorted(
        (f for f in os.listdir(DEST) if f.startswith("fefe-academy_") and f.endswith(".sql.gz")),
        reverse=True,
    )
    for name in olds[KEEP:]:
        try:
            os.unlink(os.path.join(DEST, name))
        except OSError:
            pass

    print(f"dump ok: {final} ({size} bytes, {time.time() - started:.1f}s, {len(olds[:KEEP])} kept)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
