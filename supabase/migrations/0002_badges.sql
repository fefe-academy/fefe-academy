-- FEFE Academy: badges, the lesson catalog, and the XP awards that go
-- with them. This is the second migration; 0001 created profiles,
-- lesson_progress and xp_events.
--
-- Safe to run twice: every object is created with IF NOT EXISTS or
-- CREATE OR REPLACE, and every policy is dropped before being recreated.
--
-- The rule that shapes this file: the browser writes nothing. It reads
-- its own rows and calls complete_lesson(). Every point and every badge
-- is awarded inside that function, from the learner's own rows, so a
-- crafted request cannot post a badge it did not earn.

-- --------------------------------------------------------------- lessons
-- The catalog of the course, so the function knows what a "whole unit"
-- is. Seeded by supabase/seed/lessons.sql, which
-- scripts/build-lesson-catalog.mjs generates from src/content/topics.
-- `status` is the same word the site uses; 'planned' lessons have no
-- button on the page and cannot be completed.
create table if not exists public.lessons (
  slug    text primary key check (length(slug) between 1 and 200),
  title   text not null,
  subject text not null,
  level   smallint not null check (level between 1 and 5),
  unit    text not null check (length(unit) between 1 and 2),
  status  text not null check (status in ('available', 'in-production', 'scripted', 'planned'))
);

-- ---------------------------------------------------------------- badges
-- The badge catalog. A table and not a build-time constant, so a badge
-- can be added later without a deploy.
create table if not exists public.badges (
  id          text primary key,
  name        text not null,
  description text not null,
  xp_bonus    integer not null default 0 check (xp_bonus >= 0),
  sort        integer not null default 0
);

insert into public.badges (id, name, description, xp_bonus, sort) values
  ('first-step',    'First step',          'Your first finished lesson.',                                   10, 1),
  ('unit-done',     'One whole unit',      'Every lesson in a unit is finished.',                          25, 2),
  ('level-done',    'One whole level',     'Every lesson in one subject at one level is finished.',        150, 3),
  ('streak-7',      'Seven days running',  'A lesson finished on seven days in a row.',                     50, 4),
  ('streak-30',     'Thirty days running', 'A lesson finished on thirty days in a row.',                   200, 5),
  ('first-hundred', 'The first hundred',   'A hundred lessons finished.',                                    0, 6),
  ('both-sides',    'Both sides',          'Finished lessons in two different subjects.',                    0, 7)
on conflict (id) do update set
  name        = excluded.name,
  description = excluded.description,
  xp_bonus    = excluded.xp_bonus,
  sort        = excluded.sort;

-- ----------------------------------------------------------- user_badges
-- One row per learner per badge. A badge is earned once and never
-- removed: primary key (user_id, badge_id).
create table if not exists public.user_badges (
  user_id   uuid not null references auth.users(id) on delete cascade,
  badge_id  text not null references public.badges(id) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

create index if not exists user_badges_user_idx
  on public.user_badges (user_id, earned_at desc);

-- ------------------------------------------------------------- award_badge
-- Inserts the badge if it is not held yet and pays its bonus once.
-- Returns the badge as jsonb when it was newly awarded, or null when the
-- learner already had it.
--
-- NOT for the browser: EXECUTE is revoked from PUBLIC below, so only
-- complete_lesson() (security definer, owned by postgres) can call it.
-- If the browser could call it, anyone could award themselves 'unit-done'
-- without finishing the unit.
create or replace function public.award_badge(p_uid uuid, p_badge text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name  text;
  v_desc  text;
  v_bonus integer;
  v_rows  integer;
begin
  select name, description, xp_bonus
    into v_name, v_desc, v_bonus
    from public.badges where id = p_badge;
  if not found then
    return null;
  end if;

  insert into public.user_badges (user_id, badge_id)
  values (p_uid, p_badge)
  on conflict (user_id, badge_id) do nothing;

  get diagnostics v_rows = row_count;
  if v_rows = 0 then
    return null;   -- already earned
  end if;

  if v_bonus > 0 then
    insert into public.xp_events (user_id, topic_slug, amount, reason)
    values (p_uid, p_badge, v_bonus, 'badge:' || p_badge)
    on conflict (user_id, topic_slug, reason) do nothing;

    get diagnostics v_rows = row_count;
    if v_rows > 0 then
      update public.profiles set xp = xp + v_bonus where id = p_uid;
    end if;
  end if;

  return jsonb_build_object(
    'id', p_badge,
    'name', v_name,
    'description', v_desc,
    'xp_bonus', v_bonus
  );
end;
$$;

-- ------------------------------------------------------------ complete_lesson
-- The only path that grants experience points and badges. Runs as the
-- definer so it can update profiles.xp, which the browser is not
-- allowed to touch.
--
-- Returns:
--   already_completed  true if the lesson was finished before
--   xp_awarded         what this call just paid (lesson + any badge bonuses)
--   total_xp           the learner's total after the call
--   streak_days        the streak after the call
--   badges             array of badges newly earned by this call
create or replace function public.complete_lesson(p_topic_slug text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid         uuid := auth.uid();
  v_xp          constant integer := 50;
  v_rows        integer;
  v_total       integer;
  v_streak      integer;
  v_last        date;
  v_subject     text;
  v_level       smallint;
  v_unit        text;
  v_unit_total  integer;
  v_unit_done   integer;
  v_level_total integer;
  v_level_done  integer;
  v_done        integer;
  v_subjects    integer;
  v_b           jsonb;
  v_badges      jsonb := '[]'::jsonb;
  v_awarded     integer := 0;
begin
  if v_uid is null then
    raise exception 'not signed in';
  end if;

  if p_topic_slug is null or length(p_topic_slug) = 0 then
    raise exception 'topic_slug is required';
  end if;

  -- Must be a real lesson of the course that is open to be finished.
  -- A 'planned' lesson has no page to finish; a made-up slug earns nothing.
  select subject, level, unit
    into v_subject, v_level, v_unit
    from public.lessons
   where slug = p_topic_slug and status = 'available';
  if not found then
    raise exception 'not an available lesson: %', p_topic_slug;
  end if;

  insert into public.lesson_progress (user_id, topic_slug, xp_awarded)
  values (v_uid, p_topic_slug, v_xp)
  on conflict (user_id, topic_slug) do nothing;

  get diagnostics v_rows = row_count;

  if v_rows = 0 then
    select xp, streak_days into v_total, v_streak from public.profiles where id = v_uid;
    return jsonb_build_object(
      'already_completed', true,
      'xp_awarded', 0,
      'total_xp', coalesce(v_total, 0),
      'streak_days', coalesce(v_streak, 0),
      'badges', v_badges
    );
  end if;

  insert into public.xp_events (user_id, topic_slug, amount, reason)
  values (v_uid, p_topic_slug, v_xp, 'lesson_complete')
  on conflict (user_id, topic_slug, reason) do nothing;

  v_awarded := v_xp;

  -- ------------------------------------------------------------- streak
  -- One date per learner: the last day a lesson was finished. The day
  -- after continues the streak; any longer gap starts it again at one.
  select streak_days, last_active into v_streak, v_last
    from public.profiles where id = v_uid for update;

  if v_last is null or v_last < current_date - 1 then
    v_streak := 1;
  elsif v_last = current_date - 1 then
    v_streak := coalesce(v_streak, 0) + 1;
  else
    v_streak := greatest(coalesce(v_streak, 1), 1);   -- already counted today
  end if;

  update public.profiles
     set xp = xp + v_xp,
         streak_days = v_streak,
         last_active = current_date
   where id = v_uid
   returning xp into v_total;

  -- ------------------------------------------------------------- badges
  -- Every check below reads the learner's own rows. A unit or a level
  -- means every AVAILABLE lesson in it: the four planned lessons have no
  -- page to finish, so counting them would make those units unreachable.

  -- first lesson ever
  if (select count(*) from public.lesson_progress where user_id = v_uid) = 1 then
    v_b := public.award_badge(v_uid, 'first-step');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  -- a whole unit
  select count(*) into v_unit_total
    from public.lessons
   where subject = v_subject and level = v_level and unit = v_unit
     and status = 'available';

  select count(*) into v_unit_done
    from public.lesson_progress p
    join public.lessons l on l.slug = p.topic_slug
   where p.user_id = v_uid
     and l.subject = v_subject and l.level = v_level and l.unit = v_unit
     and l.status = 'available';

  if v_unit_total > 0 and v_unit_done >= v_unit_total then
    v_b := public.award_badge(v_uid, 'unit-done');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  -- a whole level
  select count(*) into v_level_total
    from public.lessons
   where subject = v_subject and level = v_level and status = 'available';

  select count(*) into v_level_done
    from public.lesson_progress p
    join public.lessons l on l.slug = p.topic_slug
   where p.user_id = v_uid
     and l.subject = v_subject and l.level = v_level
     and l.status = 'available';

  if v_level_total > 0 and v_level_done >= v_level_total then
    v_b := public.award_badge(v_uid, 'level-done');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  -- streaks
  if v_streak >= 7 then
    v_b := public.award_badge(v_uid, 'streak-7');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  if v_streak >= 30 then
    v_b := public.award_badge(v_uid, 'streak-30');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  -- a hundred lessons
  select count(*) into v_done
    from public.lesson_progress p
    join public.lessons l on l.slug = p.topic_slug
   where p.user_id = v_uid and l.status = 'available';

  if v_done >= 100 then
    v_b := public.award_badge(v_uid, 'first-hundred');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  -- two subjects
  select count(distinct l.subject) into v_subjects
    from public.lesson_progress p
    join public.lessons l on l.slug = p.topic_slug
   where p.user_id = v_uid and l.status = 'available';

  if v_subjects >= 2 then
    v_b := public.award_badge(v_uid, 'both-sides');
    if v_b is not null then
      v_badges := v_badges || jsonb_build_array(v_b);
      v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
    end if;
  end if;

  -- award_badge updated profiles.xp directly; read the final total
  select xp into v_total from public.profiles where id = v_uid;

  return jsonb_build_object(
    'already_completed', false,
    'xp_awarded', v_awarded,
    'total_xp', coalesce(v_total, 0),
    'streak_days', v_streak,
    'badges', v_badges
  );
end;
$$;

-- ------------------------------------------------------- Row Level Security
alter table public.lessons     enable row level security;
alter table public.badges      enable row level security;
alter table public.user_badges enable row level security;

-- the catalog is the same for everyone who is signed in
drop policy if exists badges_select_all on public.badges;
create policy badges_select_all
  on public.badges for select
  to authenticated
  using (true);

drop policy if exists lessons_select_all on public.lessons;
create policy lessons_select_all
  on public.lessons for select
  to authenticated
  using (true);

-- your badges are yours alone
drop policy if exists user_badges_select_own on public.user_badges;
create policy user_badges_select_own
  on public.user_badges for select
  to authenticated
  using (user_id = auth.uid());

-- ------------------------------------------------------------------ grants
-- Same pattern as 0001, and just as load-bearing: Supabase grants ALL
-- on a new public table to anon and authenticated by default. A
-- column-level GRANT adds to that; only the REVOKE takes it away.
revoke insert, update, delete, truncate, references, trigger, maintain
  on public.lessons from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger, maintain
  on public.badges from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger, maintain
  on public.user_badges from anon, authenticated;

revoke select on public.lessons, public.badges, public.user_badges from anon;

grant select on public.lessons     to authenticated;
grant select on public.badges      to authenticated;
grant select on public.user_badges to authenticated;

-- award_badge is not callable from the browser: only complete_lesson(),
-- running as its owner, may call it.
revoke all on function public.award_badge(uuid, text) from public, anon, authenticated;

-- --------------------------------------------------- tidy up 0001's grants
-- The first migration left TRUNCATE, REFERENCES, TRIGGER and MAINTAIN on
-- two of the tables with anon and authenticated, and let anon read the
-- tables (RLS returns nothing, but the privilege is not needed). The
-- busiest call also does not need anon: being signed in is the point.
revoke truncate, references, trigger, maintain
  on public.profiles, public.lesson_progress, public.xp_events from anon, authenticated;
revoke select on public.profiles, public.lesson_progress, public.xp_events from anon;

revoke execute on function public.complete_lesson(text) from public, anon;
grant execute on function public.complete_lesson(text) to authenticated;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ------------------------------------------------------------- sanity check
-- Should list five tables, all with rowsecurity = true.
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('profiles', 'lesson_progress', 'xp_events', 'lessons', 'badges', 'user_badges')
order by tablename;
