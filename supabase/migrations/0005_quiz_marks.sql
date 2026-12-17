-- 0005_quiz_marks.sql
--
-- A failed quiz attempt must not hand back the answer key.
--
-- `submit_quiz` (0004) returned 'key' on every call, so a wrong submission
-- was a free look at the answers: submit anything, read the key, submit it
-- back, collect the 35 XP. The seal only paid off while nobody looked.
--
-- The fix is small: a failed attempt returns 'marks', a boolean per
-- question (was the chosen option right?), and no 'key'. That is enough
-- for the page to mark each question right or wrong, and not enough to
-- read off which option was the right one. A PASSED attempt still returns
-- the key, because at that point every chosen option already is the key.
--
-- Note what this does not claim: a determined learner can still infer the
-- key in at most four submissions (try all-0, all-1, all-2, all-3 and
-- read the marks). The XP is a private number with no leaderboard and no
-- value outside the account, and every answer is printed in the lessons
-- themselves, so the marks are the honest place to stop.
--
-- Signature and grants are unchanged: same name, same arguments, still
-- SECURITY DEFINER with search_path pinned, still authenticated-only.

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
  v_marks   boolean[] := '{}';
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

  select exists (
    select 1 from public.lessons
     where subject || '-' || level || '-' || unit = p_unit
       and status = 'available'
  ) into v_exists;
  if not v_exists then
    raise exception 'not a unit of the course: %', p_unit;
  end if;

  select answer_key into v_key from public.quiz_keys where unit_id = p_unit;
  if v_key is null then
    raise exception 'no quiz for this unit: %', p_unit;
  end if;

  v_want := string_to_array(v_key, ',')::integer[];

  for i in 1..5 loop
    v_marks[i] := (p_answers[i] = v_want[i]);
    if v_marks[i] then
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
    -- marks, not key: the learner is told WHICH questions they missed,
    -- never which option would have been right.
    return jsonb_build_object(
      'passed', false,
      'correct', v_correct,
      'marks', to_jsonb(v_marks),
      'xp_awarded', 0,
      'total_xp', coalesce(v_total, 0),
      'badges', v_badges
    );
  end if;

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

revoke all on function public.submit_quiz(text, integer[]) from public, anon;
grant execute on function public.submit_quiz(text, integer[]) to authenticated;
