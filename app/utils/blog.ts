import type { Collections } from "@nuxt/content"

export type BlogPost = Collections["blog"]

/**
 * Extracts the slug of a blog post from its content path.
 * @param post Blog post document
 * @returns The post slug, e.g. "homelab" for the path "/blog/fr/homelab"
 */
export function getBlogPostSlug(post: Pick<BlogPost, "path">): string {
  const segments = post.path.split("/").filter(Boolean)
  return segments[segments.length - 1] ?? ""
}

/**
 * Formats a blog post date according to the given locale.
 * @param date ISO date string from the post frontmatter
 * @param locale Locale code, e.g. "fr" or "en"
 * @returns The localized date, e.g. "1 décembre 2026"
 */
export function formatBlogPostDate(date: string, locale: string): string {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
