-- FEFE Academy: more badges — consistency, breadth and mastery.
--
-- Adds a `category` column so the shelf can be grouped, and extends the
-- badge catalogue from 7 to 26. complete_lesson() is rewritten to check
-- every one of them from the learner's own rows, exactly as before:
-- nothing is awarded from the browser.
--
-- Safe to run twice: the column is added IF NOT EXISTS, the constraint
-- is created only when missing, the catalogue is upserted, and the
-- function is CREATE OR REPLACE. Grants are re-asserted at the end.

-- ------------------------------------------------------------ categories
-- Presentation only: the account page groups the shelf by this.
alter table public.badges
  add column if not exists category text not null default 'progress';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'badges_category_check'
  ) then
    alter table public.badges
      add constraint badges_category_check
      check (category in ('start', 'streak', 'progress', 'explore', 'mastery'));
  end if;
end;
$$;

-- -------------------------------------------------------------- catalogue
-- One upsert for the whole set. Existing ids keep their identity; their
-- sort order and category are set here so the shelf reads in a fixed
-- order: start, streak, progress, explore, mastery.
insert into public.badges (id, name, description, xp_bonus, sort, category) values
  -- getting started
  ('first-step',      'First step',             'Your first finished lesson.',                          10,  1, 'start'),
  ('double-day',      'Two in a day',           'Two lessons finished on the same day.',                15,  2, 'start'),
  -- consistency
  ('streak-3',        'Three in a row',         'A lesson finished on three days in a row.',            20, 10, 'streak'),
  ('streak-7',        'Seven days running',     'A lesson finished on seven days in a row.',            50, 11, 'streak'),
  ('streak-14',       'Two weeks running',      'A lesson finished on fourteen days in a row.',         75, 12, 'streak'),
  ('streak-30',       'Thirty days running',    'A lesson finished on thirty days in a row.',          200, 13, 'streak'),
  ('streak-100',      'A hundred days running', 'A lesson finished on a hundred days in a row.',       600, 14, 'streak'),
  ('comeback',        'Welcome back',           'Back to the lessons after a month away.',              25, 15, 'streak'),
  -- how many lessons
  ('ten-lessons',     'Ten lessons',            'Ten lessons finished.',                                25, 20, 'progress'),
  ('fifty-lessons',   'Fifty lessons',          'Fifty lessons finished.',                             100, 21, 'progress'),
  ('first-hundred',   'The first hundred',      'A hundred lessons finished.',                           0, 22, 'progress'),
  ('two-hundred',     'Two hundred lessons',    'Two hundred lessons finished.',                       300, 23, 'progress'),
  -- breadth
  ('both-sides',      'Both sides',             'Finished lessons in two different subjects.',           0, 30, 'explore'),
  ('five-fields',     'All five subjects',      'A lesson finished in every one of the five subjects.', 100, 31, 'explore'),
  -- mastery: finishing whole units, levels, subjects
  ('unit-done',       'One whole unit',         'Every lesson in a unit is finished.',                  25, 40, 'mastery'),
  ('units-5',         'Five units',             'Every lesson in five units is finished.',              50, 41, 'mastery'),
  ('units-15',        'Fifteen units',          'Every lesson in fifteen units is finished.',          150, 42, 'mastery'),
  ('level-done',      'One whole level',        'Every lesson in one subject at one level is finished.', 150, 43, 'mastery'),
  ('levels-3',        'Three levels',           'Every lesson in three subject-levels is finished.',    250, 44, 'mastery'),
  ('levels-10',       'Ten levels',             'Every lesson in ten subject-levels is finished.',     500, 45, 'mastery'),
  ('subject-biology',   'All of biology',       'Every lesson in biology is finished.',                500, 46, 'mastery'),
  ('subject-chemistry', 'All of chemistry',     'Every lesson in chemistry is finished.',              500, 47, 'mastery'),
  ('subject-geology',   'All of geology',       'Every lesson in geology is finished.',                500, 48, 'mastery'),
  ('subject-maths',     'All of maths',         'Every lesson in maths is finished.',                  500, 49, 'mastery'),
  ('subject-physics',   'All of physics',       'Every lesson in physics is finished.',                500, 50, 'mastery'),
  ('all-lessons',     'The whole course',       'Every lesson in the course is finished.',            1000, 51, 'mastery')
on conflict (id) do update set
  name        = excluded.name,
  description = excluded.description,
  xp_bonus    = excluded.xp_bonus,
  sort        = excluded.sort,
  category    = excluded.category;

-- ------------------------------------------------------------ complete_lesson
-- The only path that grants experience points and badges. Runs as the
-- definer so it can update profiles.xp, which the browser is not
-- allowed to touch. Unchanged contract:
--
--   already_completed  true if the lesson was finished before
--   xp_awarded         what this call just paid (lesson + any badge bonuses)
--   total_xp           the learner's total after the call
--   streak_days        the streak after the call
--   badges             array of badges newly earned by this call
--
-- Every check reads the learner's own rows. A unit or a level means
-- every AVAILABLE lesson in it: the four planned lessons have no page
-- to finish, so counting them would make those units unreachable.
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

  -- Days since the previous lesson, for the "welcome back" badge.
  -- Read BEFORE the update below overwrites last_active.
  if v_last is not null then
    v_gap := current_date - v_last;
  end if;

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
    'badges', v_badges
  );
end;
$$;

-- ---------------------------------------------------------------- grants
-- Same model as 0002: complete_lesson is the only callable function, and
-- award_badge stays unreachable from the browser.
revoke all on function public.award_badge(uuid, text) from public, anon, authenticated;
revoke execute on function public.complete_lesson(text) from public, anon;
grant execute on function public.complete_lesson(text) to authenticated;

-- ------------------------------------------------------------- sanity check
-- Should list 26 badges, each in one of the five categories.
select category, count(*) as badges
from public.badges
group by category
order by min(sort);
