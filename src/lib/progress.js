/**
 * Where the learner is, in the one order the course has.
 *
 * Everything in this file is pure: it takes the lesson catalogue (the
 * shapes the site already loads), the set of finished slugs, and today's
 * date, and returns a value. No fetching, no Supabase, no DOM. That is
 * what lets the same rule be tested in node and used on three pages.
 *
 * THE ORDER. The course is read subject, then level, then unit, then
 * lesson inside the unit. `readingOrder()` in course.ts is the one
 * definition of that order and every page uses it; this file must not
 * invent a second one. The server's `lessons` table carries the same
 * four fields (subject, level, unit) and the slugs contain the lesson
 * number, so the order below matches it exactly.
 */

/** The subject order the site uses (subjects.json order field). */
export const SUBJECT_RANK = ["physics", "chemistry", "biology", "geology", "maths"];

/**
 * Sort the shapes into reading order.
 * @param shapes rows of {slug, subject, level, unit}
 */
export function orderShapes(shapes) {
  const sRank = (s) => {
    const i = SUBJECT_RANK.indexOf(s);
    return i < 0 ? 99 : i;
  };
  // the lesson number is the tail of the slug: ...-A-003-title
  const lessonNo = (slug) => {
    const m = /-(\d{3})-/.exec(slug);
    return m ? Number(m[1]) : 0;
  };
  const unitRank = (u) => (u || "A").charCodeAt(0) - 64;
  return [...shapes].sort(
    (a, b) =>
      sRank(a.subject) - sRank(b.subject) ||
      a.level - b.level ||
      unitRank(a.unit) - unitRank(b.unit) ||
      lessonNo(a.slug) - lessonNo(b.slug),
  );
}

/**
 * The next lesson in reading order.
 *
 * The only rule: the recommendation is ALWAYS the next unread lesson in
 * that order. It is not a curated pick and not "whatever looks related".
 * Finished nothing -> the first lesson of the course. Finished a lesson
 * whose successor is unread -> the successor. Finished the last lesson
 * of a subject -> the first lesson of the next subject.
 *
 * @returns {{ lesson: object|null, position: number, total: number, subjectFinished: boolean }}
 *   lesson is null when the whole course is finished.
 */
export function nextLesson(shapes, done) {
  const ordered = orderShapes(shapes);
  const total = ordered.length;
  for (let i = 0; i < ordered.length; i++) {
    if (!done.has(ordered[i].slug)) {
      return { lesson: ordered[i], position: i + 1, total };
    }
  }
  return { lesson: null, position: total, total };
}

/**
 * The next lesson inside one subject (for that subject's page).
 * Falls back to the whole-course next when the subject is finished, with
 * `movedOn: true`, so the link is still the next thing to read.
 */
export function nextLessonInSubject(shapes, done, subject) {
  const all = orderShapes(shapes);
  const mine = all.filter((l) => l.subject === subject);
  for (let i = 0; i < mine.length; i++) {
    if (!done.has(mine[i].slug)) {
      return { lesson: mine[i], position: i + 1, total: mine.length, movedOn: false };
    }
  }
  const next = nextLesson(all, done);
  return next.lesson
    ? { lesson: next.lesson, position: null, total: mine.length, movedOn: true }
    : { lesson: null, position: mine.length, total: mine.length, movedOn: false };
}

/**
 * How many lessons were finished on one local day.
 *
 * The streak counts in the SERVER's day (current_date). This counts in
 * the learner's local day, which is the one that feels like "today" on
 * their clock. The difference only matters for a few hours around
 * midnight; the ring is a nudge, the streak is the record.
 *
 * @param {Array<{completed_at: string}>} rows
 * @param {Date} now
 */
export function lessonsToday(rows, now = new Date()) {
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  return rows.filter((r) => {
    if (!r.completed_at) return false;
    const t = new Date(r.completed_at);
    return t.getFullYear() === y && t.getMonth() === m && t.getDate() === d;
  }).length;
}

/** The Monday of `now`'s week, at local midnight. */
export function weekStart(now = new Date()) {
  const x = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dow = (x.getDay() + 6) % 7; // Monday = 0
  x.setDate(x.getDate() - dow);
  return x;
}

/**
 * The weekly recap line: what happened since Monday.
 *
 * @param {Array<{completed_at: string, slug: string}>} rows
 * @param {Array<{slug, subject, level, unit}>} shapes
 * @param {number} streak
 * @param {Date} now
 * @returns {{ lessons: number, units: number, streak: number, text: string|null }}
 */
export function weeklyRecap(rows, shapes, streak, now = new Date()) {
  const from = weekStart(now).getTime();
  const thisWeek = rows.filter((r) => r.completed_at && new Date(r.completed_at).getTime() >= from);
  const lessons = thisWeek.length;

  // a unit counts as finished this week when its last unread lesson
  // became read this week: every lesson of the unit is done now, at
  // least one of them this week
  const done = new Set(rows.map((r) => r.slug));
  const freshSlugs = new Set(thisWeek.map((r) => r.slug));
  const units = new Map();
  for (const l of shapes) {
    const k = `${l.subject}|${l.level}|${l.unit}`;
    if (!units.has(k)) units.set(k, { total: 0, done: 0, fresh: 0 });
    const u = units.get(k);
    u.total++;
    if (done.has(l.slug)) u.done++;
    if (freshSlugs.has(l.slug)) u.fresh++;
  }
  let finishedThisWeek = 0;
  for (const u of units.values()) {
    if (u.total > 0 && u.done >= u.total && u.fresh > 0) finishedThisWeek++;
  }

  let text = null;
  if (lessons > 0) {
    const bits = [`${lessons} ${lessons === 1 ? "lesson" : "lessons"}`];
    if (finishedThisWeek > 0)
      bits.push(`${finishedThisWeek} ${finishedThisWeek === 1 ? "unit" : "units"} finished`);
    if (streak > 1) bits.push(`a ${streak}-day streak`);
    text = "This week: " + bits.join(" · ") + ".";
  }
  return { lessons, units: finishedThisWeek, streak, text };
}

/**
 * The learner's progress inside one subject, level by level — the
 * mastery spine on the subject page.
 */
export function subjectTrack(shapes, done, subject) {
  const mine = shapes.filter((l) => l.subject === subject);
  const levels = [1, 2, 3, 4, 5].map((level) => {
    const ls = mine.filter((l) => l.level === level);
    const d = ls.filter((l) => done.has(l.slug)).length;
    return { level, total: ls.length, done: d, complete: ls.length > 0 && d >= ls.length };
  });
  return { levels, total: mine.length, done: mine.filter((l) => done.has(l.slug)).length };
}

/** "3 of 12" or "Done". */
export function progressLabel(done, total) {
  if (total <= 0) return "";
  if (done >= total) return "Done";
  return `${done} of ${total}`;
}
