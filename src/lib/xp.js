// Experience → level, in one place.
//
// Level 1 starts at 0 XP and each level costs 50 more than the one
// before: level 2 at 100, level 3 at 250, level 4 at 450, level 5 at
// 700. The threshold for level L is 25 * L * (L+1) - 50, which comes
// from summing 100 + 150 + 200 + ... — and inverts to the closed form
// below.
//
// Small on purpose: the dashboard and the header both show the level,
// and they must never disagree.

/** The total XP at which `level` begins. */
export function xpForLevel(level) {
  return 25 * level * (level + 1) - 50;
}

/** The level a learner has reached with `xp` experience points. */
export function levelFor(xp) {
  const x = Math.max(0, Number(xp) || 0);
  const n = Math.floor((Math.sqrt(625 + 100 * (x + 50)) - 25) / 50);
  return Math.max(1, n);
}

/** How much XP is still needed for the next level. */
export function xpToNextLevel(xp) {
  return Math.max(0, xpForLevel(levelFor(xp) + 1) - (Number(xp) || 0));
}
