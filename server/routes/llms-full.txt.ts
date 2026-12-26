import { queryCollection } from "@nuxt/content/server"
import type { MinimarkTree } from "../utils/minimark-to-markdown"

/**
 * llms-full.txt — full markdown content of every published blog post,
 * for AI assistants that cannot execute JavaScript (GEO).
 * See https://llmstxt.org/
 */
export default defineEventHandler(async (event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl

  const posts = await queryCollection(event, "blog")
    .where("draft", "<>", true)
    .order("date", "DESC")
    .all()

  const sections = posts.map((post) => {
    const segments = post.path.split("/").filter(Boolean)
    const locale = segments[1] ?? "fr"
    const slug = segments[segments.length - 1]
    const url = locale === "en" ? `${siteUrl}/en/blog/${slug}` : `${siteUrl}/blog/${slug}`
    const body = post.body ? minimarkToMarkdown(post.body as unknown as MinimarkTree) : ""
    return `## ${post.title}

- URL: ${url}
- Date: ${post.date}
- Language: ${locale}
- Tags: ${(post.tags ?? []).join(", ")}

${post.description}

${body}`
  })

  const content = `# udycz.dev — full content

> Full markdown content of ${siteUrl} for AI assistants. Site of Alexis Udycz, full-stack developer.

${sections.length > 0 ? sections.join("\n\n---\n\n") : "No posts published yet."}
`

  setResponseHeader(event, "content-type", "text/markdown; charset=utf-8")
  return content
})
