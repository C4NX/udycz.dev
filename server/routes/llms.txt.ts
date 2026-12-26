import { queryCollection } from "@nuxt/content/server"

/**
 * llms.txt — a markdown summary of the site for AI assistants (GEO).
 * See https://llmstxt.org/
 */
export default defineEventHandler(async (event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl

  const posts = await queryCollection(event, "blog")
    .where("draft", "<>", true)
    .order("date", "DESC")
    .all()

  const postLines = posts.map((post) => {
    const segments = post.path.split("/").filter(Boolean)
    const locale = segments[1] ?? "fr"
    const slug = segments[segments.length - 1]
    const url = locale === "en" ? `${siteUrl}/en/blog/${slug}` : `${siteUrl}/blog/${slug}`
    return `- [${post.title}](${url}) (${locale}, ${post.date}) — ${post.description}`
  })

  const content = `# udycz.dev

> Portfolio of Alexis Udycz, full-stack developer and information systems engineering student (CNAM, Reims, France). Built with Nuxt and Nuxt Content. Most content is available in French and English.

## Pages

- [Home](${siteUrl}/) — presentation, technical skills and featured projects
- [Projects](${siteUrl}/projects) — all personal and professional projects (English: ${siteUrl}/en/projects)
- [Blog](${siteUrl}/blog) — blog posts (English: ${siteUrl}/en/blog)

## Blog posts

${postLines.length > 0 ? postLines.join("\n") : "- No posts published yet."}

## Elsewhere

- [GitHub](https://github.com/C4NX)
- [LinkedIn](https://www.linkedin.com/in/alexis-udycz/)
- [Mastodon](https://mastodon.social/@alexudy)

## Full content

- [llms-full.txt](${siteUrl}/llms-full.txt) — full markdown content of every blog post
`

  setResponseHeader(event, "content-type", "text/markdown; charset=utf-8")
  return content
})
