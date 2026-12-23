import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

/**
 * /titles.json — the title of every lesson, by slug.
 *
 * The account page reads it, so the titles there come from the same
 * content files as the lesson pages. The database keeps its own copy of
 * the titles, which stays behind whenever a lesson is renamed.
 */
export const GET: APIRoute = async () => {
  const topics = await getCollection("topics");
  return new Response(JSON.stringify(Object.fromEntries(topics.map((t) => [t.id, t.data.title]))), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
