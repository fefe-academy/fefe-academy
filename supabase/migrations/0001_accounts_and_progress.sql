-- FEFE Academy: accounts, lesson progress and experience points.
--
-- Run this once in the Supabase SQL editor for project jgxpqudfgbjetmcywebu.
-- It is safe to run twice: every object is created with IF NOT EXISTS or
-- CREATE OR REPLACE, and the policies are dropped before being recreated.
--
-- The security model in one line: the browser holds the publishable key,
-- which anyone can read from the page source. Row Level Security is what
-- stops one signed-in learner reading or writing another learner's rows.
-- Experience points are never written by the browser at all -- they are
-- awarded only by complete_lesson(), so a learner cannot post xp = 999999.

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  xp           integer not null default 0 check (xp >= 0),
  streak_days  integer not null default 0 check (streak_days >= 0),
  last_active  date,
  created_at   timestamptz not null default now()
);

-- A learner's row is created the moment they sign up, by a trigger on
-- auth.users. The browser never inserts a profile itself.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data->>'full_name', ''),
      nullif(new.raw_user_meta_data->>'user_name', ''),
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill for anyone who signed up before this migration ran.
insert into public.profiles (id, display_name)
select u.id,
       coalesce(
         nullif(u.raw_user_meta_data->>'full_name', ''),
         nullif(u.raw_user_meta_data->>'user_name', ''),
         split_part(u.email, '@', 1)
       )
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id)
on conflict (id) do nothing;

-- --------------------------------------------------------- lesson_progress
create table if not exists public.lesson_progress (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references auth.users(id) on delete cascade,
  topic_slug   text not null check (length(topic_slug) between 1 and 200),
  xp_awarded   integer not null default 0 check (xp_awarded >= 0),
  completed_at timestamptz not null default now(),
  unique (user_id, topic_slug)
);

create index if not exists lesson_progress_user_idx
  on public.lesson_progress (user_id, completed_at desc);

-- --------------------------------------------------------------- xp_events
-- The audit ledger. Every point a learner owns can be traced to a row here.
create table if not exists public.xp_events (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  topic_slug text not null,
  amount     integer not null check (amount > 0),
  reason     text not null,
  created_at timestamptz not null default now(),
  unique (user_id, topic_slug, reason)
);

create index if not exists xp_events_user_idx
  on public.xp_events (user_id, created_at desc);

-- ------------------------------------------------------------ complete_lesson
-- The only path that grants experience points. Runs as the definer so it
-- can update profiles.xp, which the browser is not allowed to touch.
-- Returns how much XP was just awarded, or zero if the lesson was already
-- finished, so the button can say "already done" instead of double-paying.
create or replace function public.complete_lesson(p_topic_slug text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid   uuid := auth.uid();
  v_xp    constant integer := 50;
  v_rows  integer;
  v_total integer;
begin
  if v_uid is null then
    raise exception 'not signed in';
  end if;

  if p_topic_slug is null or length(p_topic_slug) = 0 then
    raise exception 'topic_slug is required';
  end if;

  insert into public.lesson_progress (user_id, topic_slug, xp_awarded)
  values (v_uid, p_topic_slug, v_xp)
  on conflict (user_id, topic_slug) do nothing;

  get diagnostics v_rows = row_count;

  if v_rows = 0 then
    select xp into v_total from public.profiles where id = v_uid;
    return jsonb_build_object(
      'already_completed', true,
      'xp_awarded', 0,
      'total_xp', coalesce(v_total, 0)
    );
  end if;

  insert into public.xp_events (user_id, topic_slug, amount, reason)
  values (v_uid, p_topic_slug, v_xp, 'lesson_complete')
  on conflict (user_id, topic_slug, reason) do nothing;

  update public.profiles
     set xp = xp + v_xp,
         last_active = current_date
   where id = v_uid
   returning xp into v_total;

  return jsonb_build_object(
    'already_completed', false,
    'xp_awarded', v_xp,
    'total_xp', coalesce(v_total, 0)
  );
end;
$$;

-- ------------------------------------------------------- Row Level Security
alter table public.profiles        enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.xp_events       enable row level security;

-- profiles: read your own row; change only your display name.
-- xp and streak are deliberately NOT in the update policy's column list,
-- so a crafted request cannot set them.
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- lesson_progress: read your own rows. No client insert or update --
-- complete_lesson() writes these, so a learner cannot mark a lesson done
-- without the award logic running.
drop policy if exists lesson_progress_select_own on public.lesson_progress;
create policy lesson_progress_select_own
  on public.lesson_progress for select
  to authenticated
  using (user_id = auth.uid());

-- xp_events: read your own rows only.
drop policy if exists xp_events_select_own on public.xp_events;
create policy xp_events_select_own
  on public.xp_events for select
  to authenticated
  using (user_id = auth.uid());

-- ------------------------------------------------------------------ grants
--
-- Supabase grants ALL on every new table in the public schema to anon and
-- authenticated. A column-level GRANT ADDS to that; it does not replace it.
-- Without the REVOKE first, `grant update (display_name)` leaves the broad
-- UPDATE in place, and any signed-in learner can run
--   update public.profiles set xp = 999999 where id = auth.uid();
-- from the browser console. That was found and fixed in testing on
-- 2026-12-13, so the revokes below are load-bearing, not tidying.
grant usage on schema public to anon, authenticated;

revoke insert, update, delete, truncate, references, trigger
  on public.profiles from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger
  on public.lesson_progress from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger
  on public.xp_events from anon, authenticated;

-- Back to exactly what the site needs: read your own rows, and the one
-- column a learner is allowed to change.
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant select on public.lesson_progress to authenticated;
grant select on public.xp_events to authenticated;
grant execute on function public.complete_lesson(text) to authenticated;

-- ------------------------------------------------------------- sanity check
-- Should return three tables, all with rowsecurity = true.
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('profiles', 'lesson_progress', 'xp_events')
order by tablename;
