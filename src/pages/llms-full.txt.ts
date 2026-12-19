import type { APIRoute } from "astro";
import { llmsFull, PLAIN } from "../lib/llms";

/** /llms-full.txt — the index plus every lesson, grouped by subject and level. */
export const GET: APIRoute = async () =>
  new Response(await llmsFull(), { headers: PLAIN });
