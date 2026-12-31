import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { readingOrder } from "../lib/course";

/**
 * /course.json — every published lesson, in reading order.
 *
 * The account page reads it to work out the next lesson. It comes from
 * the content files, so the order there is always the order of the pages:
 * an address does not say where a lesson sits, because a lesson keeps its
 * address when it moves to another unit or level.
 */
export const GET: APIRoute = async () => {
  const topics = await getCollection("topics");
  const rows = readingOrder(topics)
    .filter((t) => t.data.status === "available")
    .map((t) => ({
      slug: t.id,
      subject: t.data.subject,
      level: t.data.level,
      unit: t.data.unit,
      order: t.data.order,
    }));
  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
