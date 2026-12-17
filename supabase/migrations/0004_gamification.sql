-- FEFE Academy: the second gamification phase.
--
-- Four things in one migration, because they share the same server code:
--
--   1. streak freezes: a learner earns a freeze every seventh day running,
--      holds at most two, and one is spent automatically to bridge a single
--      missed day instead of losing the streak.
--   2. unit quizzes: a five-question check at the end of a unit, +20 XP for
--      a clean pass, a "Clean sweep" badge for the first one.
--   3. the "found a mistake" report: a signed-in reader can flag a lesson;
--      the badge is paid when the owner confirms the report.
--   4. two new badge rows (proofreader, quiz-passed) in the catalogue.
--
-- Same security model as 0001-0003: every point is still granted only by a
-- security-definer function, every table has RLS on, `anon` can read nothing,
-- `authenticated` can read only its own rows, and `award_badge` stays
-- unreachable from the browser.
--
-- Safe to run twice: columns are added IF NOT EXISTS, tables IF NOT EXISTS,
-- functions CREATE OR REPLACE, and the grants are re-asserted at the end.

-- ------------------------------------------------------- streak freezes
-- `freezes_held` is the balance. The spend is recorded in streak_freezes so
-- a learner can see which day was bridged; it carries no points, so it does
-- not belong in xp_events (whose amount is strictly greater than zero).
alter table public.profiles
  add column if not exists freezes_held smallint not null default 0;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_freezes_held_check'
  ) then
    alter table public.profiles
      add constraint profiles_freezes_held_check
      check (freezes_held between 0 and 2);
  end if;
end;
$$;

create table if not exists public.streak_freezes (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  spent_on   date not null,
  created_at timestamptz not null default now(),
  unique (user_id, spent_on)
);

create index if not exists streak_freezes_user_idx
  on public.streak_freezes (user_id, spent_on desc);

-- ------------------------------------------------------------ quiz_attempts
-- One row per learner per unit, the best result so far. Retaking a quiz
-- replaces the row only when the new result is better, so failing never
-- takes away a previous pass.
create table if not exists public.quiz_attempts (
  id       bigint generated always as identity primary key,
  user_id  uuid not null references auth.users(id) on delete cascade,
  unit_id  text not null check (length(unit_id) between 1 and 40),
  correct  smallint not null default 0 check (correct between 0 and 20),
  total    smallint not null default 5 check (total between 1 and 20),
  passed   boolean not null default false,
  taken_at timestamptz not null default now(),
  unique (user_id, unit_id)
);

create index if not exists quiz_attempts_user_idx
  on public.quiz_attempts (user_id, taken_at desc);

-- ---------------------------------------------------------------- quiz_keys
-- The answer key for each unit's quiz, written by scripts/build-quizzes.mjs
-- from the same data the page is rendered from, so the two cannot drift.
-- It lives server-side so the browser cannot mark its own paper: it sends
-- the five chosen option numbers and submit_quiz() does the scoring.
create table if not exists public.quiz_keys (
  unit_id    text primary key check (length(unit_id) between 1 and 40),
  answer_key text not null check (answer_key ~ '^[0-9](,[0-9]){4}$')
);

-- ------------------------------------------------------------ error_reports
-- A reader's note that a lesson has a mistake. One report per learner per
-- lesson: the unique index stops one reader filling the table from the
-- console, and a second press says "you already told us".
create table if not exists public.error_reports (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  topic_slug text not null check (length(topic_slug) between 1 and 200),
  note       text not null default '' check (length(note) <= 500),
  status     text not null default 'new'
             check (status in ('new', 'confirmed', 'dismissed')),
  created_at timestamptz not null default now(),
  unique (user_id, topic_slug)
);

create index if not exists error_reports_status_idx
  on public.error_reports (status, created_at desc);

-- --------------------------------------------------------------- new badges
insert into public.badges (id, name, description, xp_bonus, sort, category) values
  ('proofreader', 'Proofreader',   'You found a mistake in a lesson and it was put right.', 25, 32, 'explore'),
  ('quiz-passed', 'Clean sweep',  'A whole unit''s quiz, every question right.',          15, 46, 'mastery')
on conflict (id) do update set
  name        = excluded.name,
  description = excluded.description,
  xp_bonus    = excluded.xp_bonus,
  sort        = excluded.sort,
  category    = excluded.category;

-- --------------------------------------------------------------- submit_quiz
-- Marks a unit quiz. The browser cannot write XP or quiz_attempts: it calls
-- this function, which checks the score itself and pays 20 XP once for a
-- clean pass, plus the "Clean sweep" badge the first time.
--
-- A quiz is always five questions. Anything else is refused, so a crafted
-- call cannot pass a one-question quiz.
-- The first draft took the score from the browser; that signature is gone.
drop function if exists public.submit_quiz(text, integer, integer);

create or replace function public.submit_quiz(
  p_unit    text,
  p_answers integer[]
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid     uuid := auth.uid();
  v_xp      constant integer := 20;
  v_rows    integer;
  v_total   integer;
  v_key     text;
  v_want    integer[];
  v_passed  boolean;
  v_correct integer := 0;
  v_b       jsonb;
  v_badges  jsonb := '[]'::jsonb;
  v_awarded integer := 0;
  v_exists  boolean;
begin
  if v_uid is null then
    raise exception 'not signed in';
  end if;

  if p_unit is null or length(p_unit) = 0 then
    raise exception 'unit is required';
  end if;

  if p_answers is null or array_length(p_answers, 1) <> 5 then
    raise exception 'a quiz has exactly five answers';
  end if;

  if exists (select 1 from unnest(p_answers) a where a < 0 or a > 3) then
    raise exception 'answer out of range';
  end if;

  -- The unit must be a real unit of the course (subject-level-letter).
  select exists (
    select 1 from public.lessons
     where subject || '-' || level || '-' || unit = p_unit
       and status = 'available'
  ) into v_exists;
  if not v_exists then
    raise exception 'not a unit of the course: %', p_unit;
  end if;

  -- The key is the scoring authority. No key, no quiz.
  select answer_key into v_key from public.quiz_keys where unit_id = p_unit;
  if v_key is null then
    raise exception 'no quiz for this unit: %', p_unit;
  end if;

  v_want := string_to_array(v_key, ',')::integer[];

  for i in 1..5 loop
    if p_answers[i] = v_want[i] then
      v_correct := v_correct + 1;
    end if;
  end loop;

  v_passed := (v_correct = 5);

  insert into public.quiz_attempts (user_id, unit_id, correct, total, passed)
  values (v_uid, p_unit, v_correct, 5, v_passed)
  on conflict (user_id, unit_id) do update
    set correct  = greatest(public.quiz_attempts.correct, excluded.correct),
        total    = 5,
        passed   = public.quiz_attempts.passed or excluded.passed,
        taken_at = now();

  if not v_passed then
    select xp into v_total from public.profiles where id = v_uid;
    return jsonb_build_object(
      'passed', false,
      'correct', v_correct,
      'key', v_want,
      'xp_awarded', 0,
      'total_xp', coalesce(v_total, 0),
      'badges', v_badges
    );
  end if;

  -- Paid once: the xp_events unique key (user, slug, reason) is the guard.
  insert into public.xp_events (user_id, topic_slug, amount, reason)
  values (v_uid, p_unit, v_xp, 'quiz_passed')
  on conflict (user_id, topic_slug, reason) do nothing;

  get diagnostics v_rows = row_count;
  if v_rows > 0 then
    v_awarded := v_xp;
    update public.profiles set xp = xp + v_xp where id = v_uid;
  end if;

  v_b := public.award_badge(v_uid, 'quiz-passed');
  if v_b is not null then
    v_badges := v_badges || jsonb_build_array(v_b);
    v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
  end if;

  select xp into v_total from public.profiles where id = v_uid;

  return jsonb_build_object(
    'passed', true,
    'correct', 5,
    'key', v_want,
    'xp_awarded', v_awarded,
    'total_xp', coalesce(v_total, 0),
    'badges', v_badges
  );
end;
$$;

-- ------------------------------------------------------------- report_mistake
-- A signed-in reader flags a lesson. The note is optional; the row is one
-- per learner per lesson. Nothing is paid here: the badge is earned only
-- when the owner confirms the report.
create or replace function public.report_mistake(
  p_slug text,
  p_note text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid  uuid := auth.uid();
  v_rows integer;
  v_ok   boolean;
begin
  if v_uid is null then
    raise exception 'not signed in';
  end if;

  if p_slug is null or length(p_slug) = 0 then
    raise exception 'lesson is required';
  end if;

  select exists (
    select 1 from public.lessons
     where slug = p_slug and status = 'available'
  ) into v_ok;
  if not v_ok then
    raise exception 'not an available lesson: %', p_slug;
  end if;

  insert into public.error_reports (user_id, topic_slug, note)
  values (v_uid, p_slug, left(coalesce(p_note, ''), 500))
  on conflict (user_id, topic_slug) do nothing;

  get diagnostics v_rows = row_count;

  return jsonb_build_object('recorded', v_rows > 0);
end;
$$;

-- ------------------------------------------------------------ confirm_report
-- Owner-only. Marks a report confirmed and pays the Proofreader badge to
-- whoever sent it. NOT granted to authenticated: it is run from the SQL
-- editor (or with the service key) after a report has been checked.
create or replace function public.confirm_report(p_report_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid  uuid;
  v_b    jsonb;
  v_rows integer;
begin
  update public.error_reports
     set status = 'confirmed'
   where id = p_report_id and status = 'new'
  returning user_id into v_uid;

  get diagnostics v_rows = row_count;
  if v_rows = 0 then
    return jsonb_build_object('confirmed', false);
  end if;

  v_b := public.award_badge(v_uid, 'proofreader');
  return jsonb_build_object(
    'confirmed', true,
    'badge_awarded', v_b is not null
  );
end;
$$;

-- ------------------------------------------------------------ complete_lesson
-- Rewritten to carry the freeze: one missed day with a freeze in hand is
-- bridged (the streak carries on), and every seventh day running earns a
-- freeze up to two held. Everything else is exactly as 0003: every check
-- reads the learner's own rows, and a unit or a level means every AVAILABLE
-- lesson in it.
create or replace function public.complete_lesson(p_topic_slug text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid          uuid := auth.uid();
  v_xp           constant integer := 50;
  v_rows         integer;
  v_total        integer;
  v_streak       integer;
  v_last         date;
  v_gap          integer;
  v_freezes      smallint;
  v_freezes_new  smallint;
  v_freeze_used  boolean := false;
  v_freeze_earned boolean := false;
  v_streak_up    boolean := false;
  v_subject      text;
  v_level        smallint;
  v_unit         text;
  v_done         integer;
  v_total_avail  integer;
  v_subjects     integer;
  v_today        integer;
  v_units_done   integer;
  v_levels_done  integer;
  v_subj_total   integer;
  v_subj_done    integer;
  v_b            jsonb;
  v_badges       jsonb := '[]'::jsonb;
  v_awarded      integer := 0;
  v_bid          text;
  v_due          boolean;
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
    select xp, streak_days, freezes_held
      into v_total, v_streak, v_freezes
      from public.profiles where id = v_uid;
    return jsonb_build_object(
      'already_completed', true,
      'xp_awarded', 0,
      'total_xp', coalesce(v_total, 0),
      'streak_days', coalesce(v_streak, 0),
      'freezes_held', coalesce(v_freezes, 0),
      'freeze_used', false,
      'freeze_earned', false,
      'badges', v_badges
    );
  end if;

  insert into public.xp_events (user_id, topic_slug, amount, reason)
  values (v_uid, p_topic_slug, v_xp, 'lesson_complete')
  on conflict (user_id, topic_slug, reason) do nothing;

  v_awarded := v_xp;

  -- ------------------------------------------------------------- streak
  -- One date per learner: the last day a lesson was finished. The day
  -- after continues the streak; one missed day can be bridged by a
  -- freeze; any longer gap starts it again at one.
  select streak_days, last_active, freezes_held
    into v_streak, v_last, v_freezes
    from public.profiles where id = v_uid for update;

  v_freezes_new := coalesce(v_freezes, 0);
  -- Days since the previous lesson, for the "welcome back" badge.
  -- Read BEFORE the update below overwrites last_active.
  if v_last is not null then
    v_gap := current_date - v_last;
  end if;

  if v_last is null or v_last < current_date - 2 then
    -- a long gap: the streak restarts (a freeze bridges ONE day, not a week)
    v_streak := 1;
    v_streak_up := true;
  elsif v_last = current_date - 2 then
    -- exactly one missed day
    if v_freezes_new > 0 then
      v_freezes_new := v_freezes_new - 1;
      v_freeze_used := true;
      v_streak := coalesce(v_streak, 0) + 1;
      v_streak_up := true;
      insert into public.streak_freezes (user_id, spent_on)
      values (v_uid, current_date - 1)
      on conflict (user_id, spent_on) do nothing;
    else
      v_streak := 1;
      v_streak_up := true;
    end if;
  elsif v_last = current_date - 1 then
    v_streak := coalesce(v_streak, 0) + 1;
    v_streak_up := true;
  else
    v_streak := greatest(coalesce(v_streak, 1), 1);   -- already counted today
  end if;

  -- Every seventh day running earns a freeze, two held at most.
  if v_streak_up and v_streak % 7 = 0 and v_freezes_new < 2 then
    v_freezes_new := v_freezes_new + 1;
    v_freeze_earned := true;
  end if;

  update public.profiles
     set xp = xp + v_xp,
         streak_days = v_streak,
         last_active = current_date,
         freezes_held = v_freezes_new
   where id = v_uid
   returning xp into v_total;

  -- ------------------------------------------------------------ counters
  select count(*) into v_total_avail
    from public.lessons where status = 'available';

  select count(*) into v_done
    from public.lesson_progress p
    join public.lessons l on l.slug = p.topic_slug
   where p.user_id = v_uid and l.status = 'available';

  select count(distinct l.subject) into v_subjects
    from public.lesson_progress p
    join public.lessons l on l.slug = p.topic_slug
   where p.user_id = v_uid and l.status = 'available';

  -- lessons finished today (server day, the same day the streak counts)
  select count(*) into v_today
    from public.lesson_progress p
   where p.user_id = v_uid and p.completed_at >= current_date;

  -- completed units and completed subject-levels: per (subject, level,
  -- unit) and per (subject, level), every available lesson done
  with u as (
    select l.subject, l.level, l.unit,
           count(*) as total,
           count(p.topic_slug) as done
      from public.lessons l
      left join public.lesson_progress p
        on p.topic_slug = l.slug and p.user_id = v_uid
     where l.status = 'available'
     group by l.subject, l.level, l.unit
  ), lv as (
    select l.subject, l.level,
           count(*) as total,
           count(p.topic_slug) as done
      from public.lessons l
      left join public.lesson_progress p
        on p.topic_slug = l.slug and p.user_id = v_uid
     where l.status = 'available'
     group by l.subject, l.level
  )
  select (select count(*) from u  where done >= total),
         (select count(*) from lv where done >= total)
    into v_units_done, v_levels_done;

  -- the subject this lesson belongs to
  select count(*) into v_subj_total
    from public.lessons
   where subject = v_subject and status = 'available';

  select count(p.topic_slug) into v_subj_done
    from public.lessons l
    left join public.lesson_progress p
      on p.topic_slug = l.slug and p.user_id = v_uid
   where l.subject = v_subject and l.status = 'available';

  -- ------------------------------------------------------------- badges
  -- One row per badge: the id, and whether it is due after this lesson.
  -- award_badge() returns null for a badge already held, so a condition
  -- that stays true can never pay twice.
  for v_bid, v_due in
    select t.bid, t.due
      from (values
        ('first-step',      v_done = 1),
        ('double-day',      v_today >= 2),

        ('ten-lessons',     v_done >= 10),
        ('fifty-lessons',   v_done >= 50),
        ('first-hundred',   v_done >= 100),
        ('two-hundred',     v_done >= 200),
        ('all-lessons',     v_done >= v_total_avail),

        ('streak-3',        v_streak >= 3),
        ('streak-7',        v_streak >= 7),
        ('streak-14',       v_streak >= 14),
        ('streak-30',       v_streak >= 30),
        ('streak-100',      v_streak >= 100),
        ('comeback',        v_gap is not null and v_gap >= 30),

        ('both-sides',      v_subjects >= 2),
        ('five-fields',     v_subjects >= 5),

        ('unit-done',       v_units_done >= 1),
        ('units-5',         v_units_done >= 5),
        ('units-15',        v_units_done >= 15),
        ('level-done',      v_levels_done >= 1),
        ('levels-3',        v_levels_done >= 3),
        ('levels-10',       v_levels_done >= 10),

        -- the subject just finished (only the one this lesson is in)
        ('subject-' || v_subject, v_subj_total > 0 and v_subj_done >= v_subj_total)
      ) as t(bid, due)
  loop
    if v_due then
      v_b := public.award_badge(v_uid, v_bid);
      if v_b is not null then
        v_badges := v_badges || jsonb_build_array(v_b);
        v_awarded := v_awarded + coalesce((v_b ->> 'xp_bonus')::integer, 0);
      end if;
    end if;
  end loop;

  -- award_badge updated profiles.xp directly; read the final total
  select xp into v_total from public.profiles where id = v_uid;

  return jsonb_build_object(
    'already_completed', false,
    'xp_awarded', v_awarded,
    'total_xp', coalesce(v_total, 0),
    'streak_days', v_streak,
    'freezes_held', v_freezes_new,
    'freeze_used', v_freeze_used,
    'freeze_earned', v_freeze_earned,
    'badges', v_badges
  );
end;
$$;

-- ------------------------------------------------------- Row Level Security
alter table public.streak_freezes enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.quiz_keys enable row level security;
alter table public.error_reports enable row level security;

drop policy if exists streak_freezes_select_own on public.streak_freezes;
create policy streak_freezes_select_own
  on public.streak_freezes for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists quiz_attempts_select_own on public.quiz_attempts;
create policy quiz_attempts_select_own
  on public.quiz_attempts for select
  to authenticated
  using (user_id = auth.uid());

-- The answer key is server-only: no select policy for anyone, and no grant.
-- submit_quiz() runs as its owner, so it reads the key without one.

drop policy if exists error_reports_select_own on public.error_reports;
create policy error_reports_select_own
  on public.error_reports for select
  to authenticated
  using (user_id = auth.uid());

-- ------------------------------------------------------------------ grants
-- Supabase grants ALL on a new public table to anon and authenticated by
-- default, so the REVOKE is what takes the write away; the column-level
-- grant on profiles (display_name only) is untouched by adding a column.
revoke insert, update, delete, truncate, references, trigger, maintain
  on public.streak_freezes from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger, maintain
  on public.quiz_attempts from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger, maintain
  on public.error_reports from anon, authenticated;

revoke select on public.streak_freezes from anon;
revoke select on public.quiz_attempts from anon;
revoke all on public.quiz_keys from public, anon, authenticated;
revoke select on public.error_reports from anon;

grant select on public.streak_freezes to authenticated;
grant select on public.quiz_attempts to authenticated;
grant select on public.error_reports to authenticated;

revoke all on function public.submit_quiz(text, integer[]) from public, anon;
revoke all on function public.report_mistake(text, text) from public, anon;
revoke all on function public.confirm_report(bigint) from public, anon, authenticated;

grant execute on function public.submit_quiz(text, integer[]) to authenticated;
grant execute on function public.report_mistake(text, text) to authenticated;

grant execute on function public.complete_lesson(text) to authenticated;

-- ------------------------------------------------------------- sanity check
-- 28 badges; three new tables with RLS on.
select count(*) as badges from public.badges;
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('streak_freezes', 'quiz_attempts', 'error_reports')
order by tablename;
