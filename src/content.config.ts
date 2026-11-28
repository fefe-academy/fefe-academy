import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * One collection, one file per topic.
 *
 * The front matter is the contract. The build fails if a topic does
 * not satisfy it, which is what keeps 400+ pages from drifting apart
 * as they are added over the years.
 */
const topics = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/topics" }),
  schema: z.object({
    title: z.string(),
    level: z.number().int().min(1).max(5),
    subject: z.string(),
    unit: z.string(),
    order: z.number().int(),
    status: z.enum(["available", "in-production", "scripted", "planned"]),
    video: z.string().nullable().default(null),
    duration: z.string().nullable().default(null),
    cover: z.string().optional(),
    prerequisites: z.array(z.string()).default([]),
  }),
});

export const collections = { topics };
