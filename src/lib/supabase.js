// The one Supabase client for the whole site.
//
// This runs in the browser, so the key here is the PUBLISHABLE key. It is
// meant to be public: anyone can read it from the page source, and that is
// fine, because every table has Row Level Security switched on. The key
// says "this request came from the website"; the RLS policies decide what
// that visitor is allowed to see and change.
//
// The secret key (service_role) must never appear in this file or anywhere
// else under src/. It bypasses RLS entirely and would let any visitor read
// every learner's data.

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://jgxpqudfgbjetmcywebu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_CUtmOl4KxF0_aeWudtZaWg_oIHNR-U8";

/** A badge in the words of the site: its row in the table still says "maths". */
const inSiteWords = (badge) => ({
  ...badge,
  name: badge.name?.replace("maths", "mathematics"),
  description: badge.description?.replace("maths", "mathematics"),
});

let client = null;

/**
 * The shared client, or null when Supabase cannot be reached.
 *
 * The site must still work if Supabase is down or blocked, so every caller
 * treats null as "no account features right now" rather than an error.
 * A lesson page that cannot load an account is still a readable lesson.
 */
export function getSupabase() {
  if (client) return client;
  try {
    client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        // Keep the learner signed in across visits and across tabs.
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: "fefe-academy-auth",
      },
    });
    return client;
  } catch (err) {
    console.warn("[fefe] account features unavailable:", err);
    return null;
  }
}

/** The signed-in learner, or null. Never throws. */
export async function getUser() {
  const r = await getUserRecord();
  return r.user;
}

/**
 * The signed-in learner, plus whether the auth server says the account
 * no longer exists.
 *
 * A session in localStorage can outlive the account it belongs to. The
 * auth endpoint then answers 403 `user_not_found` ("User from sub claim
 * in JWT does not exist"). That is NOT the same as being offline — the
 * caller should sign the ghost session out, while a failed lookup must
 * leave the learner alone.
 */
export async function getUserRecord() {
  const sb = getSupabase();
  if (!sb) return { user: null, gone: false };
  try {
    const { data, error } = await sb.auth.getUser();
    if (error) {
      const code = String(error.code ?? "");
      const msg = String(error.message ?? "").toLowerCase();
      const status = Number(error.status ?? 0);
      const gone =
        code === "user_not_found" ||
        status === 403 ||
        msg.includes("does not exist");
      return { user: null, gone };
    }
    return { user: data?.user ?? null, gone: false };
  } catch {
    return { user: null, gone: false };
  }
}

/** The learner's own profile row, or null. Never throws. */
export async function getProfile() {
  const r = await getProfileRecord();
  return r.profile;
}

/**
 * The profile row, and whether it is *actually missing*.
 *
 * `ok: false` means the query failed (offline, RLS hiccup) — the caller
 * must not treat that as "no account". `ok: true, profile: null` means
 * the account exists but has no profile row. `gone: true` means the
 * auth server itself reports the account is gone (a session that
 * outlived its user) — sign it out.
 */
export async function getProfileRecord() {
  const sb = getSupabase();
  if (!sb) return { ok: false, profile: null, gone: false };
  const who = await getUserRecord();
  // The auth server says this account no longer exists: a ghost session.
  if (who.gone) return { ok: true, profile: null, gone: true };
  if (!who.user) return { ok: false, profile: null, gone: false };
  try {
    const { data, error } = await sb
      .from("profiles")
      .select("id, display_name, xp, streak_days, freezes_held, created_at")
      .eq("id", who.user.id)
      .maybeSingle();
    if (error) return { ok: false, profile: null, gone: false };
    return { ok: true, profile: data ?? null, gone: false };
  } catch {
    return { ok: false, profile: null, gone: false };
  }
}

/** Every lesson this learner has finished, as a Set of topic slugs. */
export async function getCompletedSlugs() {
  const sb = getSupabase();
  if (!sb) return new Set();
  try {
    const { data, error } = await sb
      .from("lesson_progress")
      .select("topic_slug");
    if (error || !data) return new Set();
    return new Set(data.map((r) => r.topic_slug));
  } catch {
    return new Set();
  }
}

/**
 * Mark a lesson finished and collect its experience points.
 *
 * The points are awarded by complete_lesson() on the server, not here: the
 * browser cannot write xp, so nobody can award themselves a million points
 * from the console. Returns what actually happened so the button can say
 * "already done" instead of pretending to pay out twice.
 */
export async function completeLesson(topicSlug) {
  const sb = getSupabase();
  if (!sb) return { ok: false, reason: "unavailable" };
  try {
    const { data, error } = await sb.rpc("complete_lesson", {
      p_topic_slug: topicSlug,
    });
    if (error) return { ok: false, reason: error.message };
    return { ok: true, ...data, badges: (data.badges ?? []).map(inSiteWords) };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
}

/** Change the name shown on the account page. */
export async function updateDisplayName(name) {
  const sb = getSupabase();
  if (!sb) return { ok: false, reason: "unavailable" };
  const user = await getUser();
  if (!user) return { ok: false, reason: "not signed in" };
  try {
    const { error } = await sb
      .from("profiles")
      .update({ display_name: name.trim().slice(0, 60) })
      .eq("id", user.id);
    if (error) return { ok: false, reason: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
}

/** The badge catalog: every badge there is, in display order. Never throws. */
export async function getBadgeCatalog() {
  const sb = getSupabase();
  if (!sb) return [];
  try {
    const { data, error } = await sb
      .from("badges")
      .select("id, name, description, xp_bonus, sort, category")
      .order("sort", { ascending: true });
    if (error || !data) return [];
    return data.map(inSiteWords);
  } catch {
    return [];
  }
}

/** The badge ids this learner has earned, with the date earned. Never throws. */
export async function getEarnedBadges() {
  const sb = getSupabase();
  if (!sb) return new Map();
  try {
    const { data, error } = await sb.from("user_badges").select("badge_id, earned_at");
    if (error || !data) return new Map();
    return new Map(data.map((r) => [r.badge_id, r.earned_at]));
  } catch {
    return new Map();
  }
}

/**
 * Every available lesson's shape (subject, level, unit): what the badge
 * geometry needs to say how close the next badge is. Fetched once and
 * kept for the page's lifetime — the catalog is the same for everyone,
 * and it is small (slug, subject, level, unit only).
 */
let _shapeCache = null;
export async function getLessonShapes() {
  if (_shapeCache) return _shapeCache;
  const sb = getSupabase();
  if (!sb) return [];
  try {
    const out = [];
    // PostgREST caps a response at 1000 rows by default; 454 fits, but
    // page anyway so a bigger course never silently truncates.
    for (let from = 0; ; from += 1000) {
      const { data, error } = await sb
        .from("lessons")
        .select("slug, subject, level, unit")
        .eq("status", "available")
        .order("slug")
        .range(from, from + 999);
      if (error || !data || !data.length) break;
      out.push(...data);
      if (data.length < 1000) break;
    }
    _shapeCache = out;
    return out;
  } catch {
    return [];
  }
}

let _titleCache = null;

/**
 * Titles for a set of lesson slugs, from /titles.json. The site writes that
 * file from its own content, so a renamed lesson never shows its old title
 * here. Never throws.
 */
export async function getLessonTitles(slugs) {
  const out = new Map();
  if (!slugs?.size) return out;
  try {
    if (!_titleCache) {
      const response = await fetch("/titles.json");
      if (!response.ok) return out;
      _titleCache = await response.json();
    }
    for (const slug of slugs) {
      if (_titleCache[slug]) out.set(slug, _titleCache[slug]);
    }
    return out;
  } catch {
    return out;
  }
}

/**
 * Every lesson this learner has finished, with the date — the ring and the
 * weekly recap both need the day, not just the set.
 */
export async function getCompletedRows() {
  const sb = getSupabase();
  if (!sb) return [];
  try {
    const out = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await sb
        .from("lesson_progress")
        .select("topic_slug, completed_at")
        .order("completed_at", { ascending: false })
        .range(from, from + 999);
      if (error || !data || !data.length) break;
      out.push(...data);
      if (data.length < 1000) break;
    }
    return out.map((r) => ({ slug: r.topic_slug, completed_at: r.completed_at }));
  } catch {
    return [];
  }
}

/** The units whose quiz this learner has already passed. Never throws. */
export async function getQuizPasses() {
  const sb = getSupabase();
  const passed = new Set();
  if (!sb) return passed;
  try {
    const { data, error } = await sb
      .from("quiz_attempts")
      .select("unit_id, passed, correct, total");
    if (error || !data) return passed;
    for (const r of data) if (r.passed) passed.add(r.unit_id);
    return passed;
  } catch {
    return passed;
  }
}

/**
 * Submit a unit quiz. The answers are the option numbers chosen; the
 * server has the key and marks the paper, then pays the XP once.
 */
export async function submitQuiz(unitId, answers) {
  const sb = getSupabase();
  if (!sb) return { ok: false, reason: "unavailable" };
  try {
    const { data, error } = await sb.rpc("submit_quiz", {
      p_unit: unitId,
      p_answers: answers,
    });
    if (error) return { ok: false, reason: error.message };
    return { ok: true, ...data };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
}

/**
 * Report a mistake on a lesson. Signed in only; the badge is paid when
 * the owner confirms the report, not here.
 */
export async function reportMistake(slug, note) {
  const sb = getSupabase();
  if (!sb) return { ok: false, reason: "unavailable" };
  try {
    const { data, error } = await sb.rpc("report_mistake", {
      p_slug: slug,
      p_note: note ?? "",
    });
    if (error) return { ok: false, reason: error.message };
    return { ok: true, ...data };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
}
