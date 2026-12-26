import { defineCollection, defineContentConfig } from "@nuxt/content"
import { z } from "zod"

export default defineContentConfig({
  collections: {
    // Blog posts, organized by locale: content/blog/<locale>/<slug>.md
    // The generated path looks like "/blog/<locale>/<slug>".
    blog: defineCollection({
      type: "page",
      source: "blog/**/*.md",
      schema: z.object({
        title: z.string(),
        description: z.string(),
        // ISO date string, e.g. "2026-12-01"
        date: z.string(),
        tags: z.array(z.string()).default([]),
        image: z.string().optional(),
        author: z.string().optional(),
        project: z.string().optional(),
        draft: z.boolean().default(false),
      }),
    }),
  },
})
