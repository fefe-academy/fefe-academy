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
  const sb = getSupabase();
  if (!sb) return null;
  try {
    const { data, error } = await sb.auth.getUser();
    if (error) return null;
    return data?.user ?? null;
  } catch {
    return null;
  }
}

/** The learner's own profile row, or null. Never throws. */
export async function getProfile() {
  const sb = getSupabase();
  if (!sb) return null;
  const user = await getUser();
  if (!user) return null;
  try {
    const { data, error } = await sb
      .from("profiles")
      .select("id, display_name, xp, streak_days, created_at")
      .eq("id", user.id)
      .maybeSingle();
    if (error) return null;
    return data ?? null;
  } catch {
    return null;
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
    return { ok: true, ...data };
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
