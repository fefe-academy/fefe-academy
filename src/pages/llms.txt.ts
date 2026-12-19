import type { APIRoute } from "astro";
import { llmsIndex, PLAIN } from "../lib/llms";

/** /llms.txt — the index of the site for a language model. */
export const GET: APIRoute = async () =>
  new Response(await llmsIndex(), { headers: PLAIN });
