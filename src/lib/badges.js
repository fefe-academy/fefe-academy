/**
 * Badge geometry: how close is the learner to the next one?
 *
 * The badge itself is awarded on the server (award_badge inside
 * complete_lesson) and never here. This file only works out, from the
 * learner's own finished lessons, which unearned badge is nearest and
 * what it would take. It is pure: it takes the lesson catalog, the
 * set of finished slugs, the streak, the earned badge ids and the
 * number of lessons finished today, and returns one line.
 *
 * Two kinds of candidate:
 *
 *   "now"   — a lesson away, or a few. Doable in this sitting.
 *   "wait"  — the streak ladder. A lesson finished today cannot move
 *             it until tomorrow, so it is only ever reported in days,
 *             and only when nothing is closer in lessons.
 *
 * Already-earned badges are never suggested. "Double day" and
 * "Welcome back" are not here: they depend on things this function
 * cannot see (how many lessons today, the gap since the last one).
 */

/**
 * @param {Array<{slug:string,subject:string,level:number,unit:string}>} catalog
 *        every available lesson (nothing with status 'planned')
 * @param {Set<string>} done finished slugs
 * @param {number} streak current streak_days
 * @param {Map<string, string>} earned badge id -> earned_at
 */
export function nextBadge(catalog, done, streak, earned) {
  const held = new Set(earned.keys());
  const cands = [];

  /** Only an unearned badge, only a distance of at least one step. */
  const add = (kind, id, dist, note) => {
    if (!held.has(id) && dist > 0) cands.push({ kind, id, dist, note });
  };

  const total = catalog.length;
  const finished = catalog.filter((l) => done.has(l.slug));
  const n = finished.length;

  // ---- how many lessons
  const counts = [
    ["first-step", 1],
    ["ten-lessons", 10],
    ["fifty-lessons", 50],
    ["first-hundred", 100],
    ["two-hundred", 200],
    ["all-lessons", total],
  ];
  for (const [id, target] of counts) {
    const left = target - n;
    add("now", id, left, plural(left, "more lesson"));
  }

  // ---- breadth
  const subjectsDone = new Set(finished.map((l) => l.subject));
  const allSubjects = new Set(catalog.map((l) => l.subject));
  add("now", "both-sides", 2 - subjectsDone.size, "a lesson in one more subject");
  add("now", "five-fields", allSubjects.size - subjectsDone.size, "a lesson in each remaining subject");

  // ---- units: the nearest unfinished one, and the ladder above it
  const unitKey = (l) => l.subject + "|" + l.level + "|" + l.unit;
  const units = new Map();
  for (const l of catalog) {
    const k = unitKey(l);
    if (!units.has(k)) units.set(k, { total: 0, done: 0, letter: l.unit });
    const u = units.get(k);
    u.total++;
    if (done.has(l.slug)) u.done++;
  }
  const unitsDone = [...units.values()].filter((u) => u.done >= u.total).length;
  const openUnits = [...units.values()]
    .filter((u) => u.done < u.total)
    .map((u) => ({ left: u.total - u.done, letter: u.letter }))
    .sort((a, b) => a.left - b.left);

  if (openUnits.length) {
    add("now", "unit-done", openUnits[0].left, plural(openUnits[0].left, "more lesson") + " to finish a unit");
  }
  for (const [id, target] of [["units-5", 5], ["units-15", 15]]) {
    const missing = target - unitsDone;
    if (missing > 0) {
      const sum = openUnits.slice(0, missing).reduce((a, u) => a + u.left, 0);
      if (sum > 0) add("now", id, sum, plural(sum, "more lesson") + " across " + missing + " units");
    }
  }

  // ---- levels
  const levelKey = (l) => l.subject + "|" + l.level;
  const levels = new Map();
  for (const l of catalog) {
    const k = levelKey(l);
    if (!levels.has(k)) levels.set(k, { total: 0, done: 0 });
    const v = levels.get(k);
    v.total++;
    if (done.has(l.slug)) v.done++;
  }
  const levelsDone = [...levels.values()].filter((v) => v.done >= v.total).length;
  const openLevels = [...levels.values()]
    .filter((v) => v.done < v.total)
    .map((v) => v.total - v.done)
    .sort((a, b) => a - b);

  if (openLevels.length) {
    add("now", "level-done", openLevels[0], plural(openLevels[0], "more lesson") + " to finish a level");
  }
  for (const [id, target] of [["levels-3", 3], ["levels-10", 10]]) {
    const missing = target - levelsDone;
    if (missing > 0) {
      const sum = openLevels.slice(0, missing).reduce((a, b) => a + b, 0);
      if (sum > 0) add("now", id, sum, plural(sum, "more lesson") + " across " + missing + " levels");
    }
  }

  // ---- whole-subject badges: the subject with the least left
  const bySubject = new Map();
  for (const l of catalog) {
    if (!bySubject.has(l.subject)) bySubject.set(l.subject, { total: 0, done: 0 });
    const v = bySubject.get(l.subject);
    v.total++;
    if (done.has(l.slug)) v.done++;
  }
  const nearestSubject = [...bySubject.entries()]
    .map(([s, v]) => ({ s, left: v.total - v.done }))
    .filter((x) => x.left > 0)
    .sort((a, b) => a.left - b.left)[0];
  if (nearestSubject) {
    const name = nearestSubject.s === "maths" ? "mathematics" : nearestSubject.s;
    add(
      "now",
      "subject-" + nearestSubject.s,
      nearestSubject.left,
      plural(nearestSubject.left, "more lesson") + " to finish " + name,
    );
  }

  // ---- consistency: days, not lessons
  for (const [id, target] of [
    ["streak-3", 3],
    ["streak-7", 7],
    ["streak-14", 14],
    ["streak-30", 30],
    ["streak-100", 100],
  ]) {
    const left = target - (streak ?? 0);
    add("wait", id, left, plural(left, "more day", "more days") + " in a row");
  }

  if (!cands.length) return null;

  // Something a lesson can earn today beats something that needs days.
  // Inside each kind, the smallest distance wins; a stable tie keeps
  // the earlier (lower sort) badge.
  const rank = { now: 0, wait: 1 };
  cands.sort((a, b) => rank[a.kind] - rank[b.kind] || a.dist - b.dist);
  return cands[0];
}

function plural(k, one, many) {
  if (k === 1) return "1 " + one;
  return k + " " + (many ?? one + "s");
}
