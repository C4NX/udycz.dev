import { queryCollection } from "@nuxt/content/server"

const STATIC_PATHS = ["/", "/projects", "/blog"]

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

/**
 * Extracts the public URL of a blog post from its content path.
 * Content paths look like "/blog/<locale>/<slug>", public URLs are
 * "/blog/<slug>" (fr, default locale) and "/en/blog/<slug>" (en).
 */
function getPostPublicPath(path: string): string {
  const segments = path.split("/").filter(Boolean)
  const locale = segments[1] ?? "fr"
  const slug = segments[segments.length - 1]
  return locale === "en" ? `/en/blog/${slug}` : `/blog/${slug}`
}

export default defineEventHandler(async (event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl

  const urls: { loc: string, lastmod?: string }[] = []

  // Static pages, in both locales (fr is the default, without prefix)
  for (const path of STATIC_PATHS) {
    urls.push({ loc: `${siteUrl}${path}` })
    urls.push({ loc: `${siteUrl}/en${path}` })
  }

  // Published blog posts
  const posts = await queryCollection(event, "blog")
    .where("draft", "<>", true)
    .order("date", "DESC")
    .all()
  for (const post of posts) {
    urls.push({ loc: `${siteUrl}${getPostPublicPath(post.path)}`, lastmod: post.date })
  }

  const entries = urls.map((url) => {
    const lastmod = url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : ""
    return `  <url>
    <loc>${escapeXml(url.loc)}</loc>${lastmod}
  </url>`
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`

  setResponseHeader(event, "content-type", "application/xml; charset=utf-8")
  setResponseHeader(event, "cache-control", "public, max-age=3600")
  return xml
})
