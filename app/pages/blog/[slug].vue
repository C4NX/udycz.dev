<template>
  <main class="page-main bg-grid">
    <div
      v-if="pending"
      class="loading-container"
    >
      <span class="loading loading-spinner loading-lg text-primary" />
    </div>

    <div
      v-else-if="post"
      class="article-layout"
      :class="{ 'toc-hidden': !tocVisible }"
    >
      <article class="article-content">
        <div class="flex items-start justify-between gap-4 mb-5">
          <NuxtLinkLocale
            to="/blog"
            class="back-link group !mb-0"
          >
            <Icon
              name="mdi:arrow-left"
              size="20"
              class="arrow-slide-left"
            />
            {{ $t("blog.back") }}
          </NuxtLinkLocale>
          <button
            v-if="hasToc"
            type="button"
            class="btn btn-ghost btn-sm btn-circle shrink-0"
            :class="{ 'text-primary bg-base-200': showToc }"
            :aria-label="showToc ? $t('blog.hideToc') : $t('blog.showToc')"
            :title="showToc ? $t('blog.hideToc') : $t('blog.showToc')"
            :aria-pressed="showToc"
            @click="showToc = !showToc"
          >
            <Icon
              name="mdi:format-list-bulleted"
              size="20"
            />
          </button>
        </div>

        <h1 class="text-3xl md:text-4xl font-extrabold mb-2">
          {{ post.title }}
        </h1>

        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-base-content/60 mb-4">
          <p class="flex items-center gap-2">
            <Icon
              name="mdi:calendar"
              size="16"
            />
            <time :datetime="post.date">{{ formattedDate }}</time>
          </p>
          <p
            v-if="post.author"
            class="flex items-center gap-2"
          >
            <Icon
              name="mdi:account"
              size="16"
            />
            <span>{{ post.author }}</span>
          </p>
        </div>

        <div
          v-if="post.tags?.length"
          class="flex flex-wrap gap-2 mb-6"
        >
          <div
            v-for="tag in post.tags"
            :key="tag"
            class="badge badge-outline badge-sm badge-tag"
          >
            {{ tag }}
          </div>
        </div>

        <img
          v-if="post.image"
          :src="post.image"
          :alt="post.title"
          class="w-full max-h-96 object-cover rounded-xl mb-6"
        >

        <!-- Inline TOC for mobile/tablet (hidden on lg+ where sidebar is used) -->
        <div
          v-if="hasToc"
          class="toc-inline"
          :class="{ 'toc-collapsed': !tocVisible }"
        >
          <div class="toc-inline-inner">
            <BlogToc :links="tocLinks" />
          </div>
        </div>

        <div class="prose max-w-none prose-img:rounded-xl">
          <ContentRenderer :value="post" />
        </div>

        <div
          v-if="linkedProject"
          class="article-footer-section"
        >
          <h2 class="section-label">
            {{ $t("blog.relatedProject") }}
          </h2>
          <NuxtLinkLocale
            :to="`/projects#project-${linkedProject.id}`"
            class="related-project-link group"
          >
            <img
              v-if="linkedProject.imageSrc"
              :src="linkedProject.imageSrc"
              :alt="$t(`project.${linkedProject.id}.name`)"
              class="w-20 h-20 rounded-lg object-cover shrink-0"
              loading="lazy"
            >
            <div class="flex-1 min-w-0">
              <p class="font-bold text-base-content">
                {{ $t(`project.${linkedProject.id}.name`) }}
              </p>
              <p class="text-sm text-base-content/70 line-clamp-2">
                {{ $t(`project.${linkedProject.id}.description`) }}
              </p>
              <span class="inline-flex items-center gap-1 text-sm font-bold text-primary mt-1">
                {{ $t("blog.viewProject") }}
                <Icon
                  name="mdi:arrow-right"
                  size="16"
                  class="arrow-slide-sm"
                />
              </span>
            </div>
          </NuxtLinkLocale>
        </div>

        <div class="article-footer-section">
          <h2 class="section-label">
            {{ $t("blog.share") }}
          </h2>
          <div class="flex flex-wrap items-center gap-2">
            <a
              v-for="share in shareLinks"
              :key="share.name"
              :href="share.href"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-circle btn-ghost btn-sm"
              :aria-label="$t('blog.shareOn', { network: share.name })"
              :title="$t('blog.shareOn', { network: share.name })"
            >
              <Icon
                :name="share.icon"
                size="20"
              />
            </a>
            <button
              type="button"
              class="btn btn-circle btn-ghost btn-sm"
              :aria-label="$t('blog.copyLink')"
              :title="$t('blog.copyLink')"
              @click="copyLink"
            >
              <Icon
                :name="copied ? 'mdi:check' : 'mdi:link-variant'"
                size="20"
                :class="{ 'text-success': copied }"
              />
            </button>
            <span
              v-if="copied"
              class="text-sm text-success"
              role="status"
            >
              {{ $t("blog.linkCopied") }}
            </span>
          </div>
        </div>
      </article>

      <!-- Sticky TOC sidebar (desktop only). Always rendered when the article
           has headings: the layout column animates its collapse. -->
      <aside
        v-if="hasToc"
        class="toc-sidebar"
        :aria-hidden="!tocVisible"
      >
        <div class="toc-sidebar-sticky">
          <BlogToc :links="tocLinks" />
        </div>
      </aside>
    </div>

    <div
      v-else
      class="text-center my-10 flex flex-col items-center gap-4"
    >
      <Icon
        name="mdi:file-question-outline"
        size="48"
        class="text-base-content/40"
      />
      <h1 class="text-2xl font-bold">
        {{ $t("blog.notFound") }}
      </h1>
      <p class="text-base-content/70">
        {{ $t("blog.notFoundText") }}
      </p>
      <NuxtLinkLocale
        to="/blog"
        class="btn btn-primary btn-sm"
      >
        {{ $t("blog.back") }}
      </NuxtLinkLocale>
    </div>
  </main>
</template>

<script lang="ts" setup>
import { formatBlogPostDate } from "~/utils/blog"

const route = useRoute()
const { locale } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl

const slug = computed(() => String(route.params.slug))

const { data: post, pending } = await useAsyncData(
  `blog-post-${slug.value}`,
  async () => {
    const result = await queryCollection("blog")
      .path(`/blog/${locale.value}/${slug.value}`)
      .first()
    // Draft posts are never exposed
    return result && !result.draft ? result : null
  },
  { watch: [locale, slug] },
)

const formattedDate = computed(() =>
  post.value ? formatBlogPostDate(post.value.date, locale.value) : "",
)

// TOC data extracted from the article body
const tocLinks = computed(() => post.value?.body?.toc?.links ?? [])
const hasToc = computed(() => tocLinks.value.length > 0)

// TOC visibility toggle (controls both mobile inline TOC and desktop sidebar)
const showToc = ref(true)
const tocVisible = computed(() => hasToc.value && showToc.value)

const { $portfolio } = useNuxtApp()

// Project linked from the article frontmatter (project: <id>), if it exists
const linkedProject = computed(() => {
  const projectId = post.value?.project
  if (!projectId) {
    return null
  }
  return $portfolio.projects?.find(project => project.id === projectId) ?? null
})

// Share links for the current article
const shareUrl = computed(() => `${siteUrl}${route.path}`)
const shareLinks = computed(() => {
  const url = encodeURIComponent(shareUrl.value)
  const title = encodeURIComponent(post.value?.title ?? "")
  return [
    {
      name: "X",
      icon: "mdi:twitter",
      href: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
    },
    {
      name: "Facebook",
      icon: "mdi:facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    },
    {
      name: "LinkedIn",
      icon: "mdi:linkedin",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    },
  ]
})

// Copy link to clipboard with transient success feedback
const copied = ref(false)
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
  catch {
    // Clipboard API unavailable (non-secure context, permission denied)
  }
}

useSeoMeta({
  title: () => post.value?.title ?? "Blog",
  description: () => post.value?.description,
  ogType: () => (post.value ? "article" : "website"),
  ogTitle: () => post.value?.title ?? "Alexis Udycz - Blog",
  ogDescription: () => post.value?.description,
  ogImage: () =>
    post.value?.image ? `${siteUrl}${post.value.image}` : `${siteUrl}/images/avatar.png`,
  articlePublishedTime: () => post.value?.date,
})

// Structured data for the article (BlogPosting)
useHead(() => {
  const current = post.value
  if (!current) {
    return { script: [] }
  }
  return {
    script: [
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": current.title,
          "description": current.description,
          "datePublished": current.date,
          "inLanguage": locale.value,
          "image": current.image
            ? `${siteUrl}${current.image}`
            : `${siteUrl}/images/avatar.png`,
          "author": {
            "@type": "Person",
            "name": current.author ?? "Alexis Udycz",
            "url": siteUrl,
          },
          "mainEntityOfPage": `${siteUrl}${route.path}`,
        }),
      },
    ],
  }
})
</script>

<style scoped>
@reference "~/assets/css/main.css";

/* Establish cascade layer order explicitly: in dev, SFC styles are injected
   independently of main.css, and whichever loads first fixes the layer order.
   Without this, `components` can be ordered before `base`, letting the preflight
   reset (* { padding: 0 }) override component classes. */
@layer properties, theme, base, components, utilities;

@layer components {
  /* Main page container with responsive padding (add bg-grid separately) */
  .page-main {
    @apply min-h-screen w-full flex-col grow flex pt-20 p-5 md:p-20;
  }

  /* Centered loading spinner container */
  .loading-container {
    @apply flex justify-center my-10;
  }

  /* Article page layout: content column + optional TOC sidebar.
     On desktop the sidebar is a grid column animated between 20rem and 0rem,
     so hiding the TOC collapses smoothly instead of snapping. */
  .article-layout {
    @apply w-full max-w-7xl mx-auto grid;
    grid-template-columns: minmax(0, 1fr);
  }

  /* Main article content card.
     Always capped at a readable width and centered inside its column: when
     the TOC column collapses, this column grows and the article recenters
     continuously as a result (no conditional class needed). */
  .article-content {
    @apply w-full min-w-0 max-w-5xl mx-auto bg-base-100 rounded-lg shadow-lg border border-base-200 p-5 md:p-10;
  }

  /* Divider section at the bottom of an article (share, related project...) */
  .article-footer-section {
    @apply mt-10 pt-6 border-t border-base-200;
  }

  /* Uppercase label used as section heading inside articles */
  .section-label {
    @apply text-sm font-bold uppercase tracking-wider text-base-content/60 mb-4;
  }

  /* TOC sidebar (desktop only). `overflow: clip` unlike `hidden` does not
     create a scroll container, so the sticky child keeps working while the
     column collapses and the content is clipped. */
  .toc-sidebar {
    @apply hidden lg:block min-w-0;
    overflow: clip;
  }

  /* Sticky wrapper inside the TOC sidebar. Its left padding acts as the gap
     between the article and the TOC. Fades and slides when the TOC hides. */
  .toc-sidebar-sticky {
    @apply sticky top-24 w-80 pl-8;
    transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s;
  }

  .toc-hidden .toc-sidebar-sticky {
    @apply opacity-0 invisible;
    transform: translateX(1rem);
  }

  /* Inline TOC for mobile/tablet. Collapses with the grid-rows trick so the
     content below slides up smoothly instead of jumping. */
  .toc-inline {
    @apply lg:hidden grid mb-8;
    grid-template-rows: 1fr;
    transition: grid-template-rows 0.3s ease-in-out, opacity 0.25s ease, margin-bottom 0.3s ease-in-out, visibility 0.3s;
  }

  .toc-inline.toc-collapsed {
    @apply opacity-0 invisible mb-0;
    grid-template-rows: 0fr;
  }

  .toc-inline-inner {
    @apply min-h-0 overflow-hidden;
  }

  /* Back link with arrow */
  .back-link {
    @apply relative inline-flex items-center font-bold no-underline mb-5;
  }

  /* Related project link card on blog posts */
  .related-project-link {
    @apply flex items-center gap-4 p-4 rounded-xl border border-base-200 bg-base-200/50 hover:bg-base-200 transition-colors no-underline;
  }

  /* Small outline badge utilities (used with daisyUI `badge badge-outline badge-sm`) */
  .badge-tag {
    @apply px-3 py-1 rounded-full text-xs font-medium capitalize;
  }

  /* Arrow icon that slides right on group hover (small variant) */
  .arrow-slide-sm {
    @apply translate-x-[3px] duration-200 motion-reduce:transition-none;
  }
  .group:hover .arrow-slide-sm {
    @apply translate-x-[6px];
  }

  /* Arrow icon that slides left on group hover */
  .arrow-slide-left {
    @apply -translate-x-[5px] duration-200 motion-reduce:transition-none;
  }
  .group:hover .arrow-slide-left {
    @apply -translate-x-[10px];
  }

  @media (min-width: 1024px) {
    .article-layout {
      grid-template-columns: minmax(0, 1fr) 20rem;
      transition: grid-template-columns 0.35s ease-in-out;
    }

    .article-layout.toc-hidden {
      grid-template-columns: minmax(0, 1fr) 0rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .article-layout,
    .toc-sidebar-sticky,
    .toc-inline {
      transition: none;
    }
  }
}
</style>

<!-- Unlayered on purpose: these rules must take precedence over the layered
     daisyUI/typography ones. Scoped would not reach ContentRenderer children. -->
<style>
/* Heading anchors generated by Nuxt MDC should not look like links */
.prose :is(h1, h2, h3, h4, h5, h6) a {
  color: inherit;
  font-weight: inherit;
  text-decoration: none;
}

/* Code blocks follow the active daisyUI theme.
   Shiki emits both themes as CSS variables (--shiki-default / --shiki-dark), but
   Nuxt MDC only switches to the dark ones through an `html.dark` class, which this
   site does not use (dark mode is driven by data-theme="business" on <html>).
   These unlayered rules take precedence over the layered daisyUI/typography ones. */
.prose {
  --tw-prose-pre-bg: var(--color-base-200);
  --tw-prose-pre-code: var(--color-base-content);
}

[data-theme="business"] .prose {
  --tw-prose-pre-bg: var(--color-neutral);
  --tw-prose-pre-code: var(--color-neutral-content);
}

[data-theme="business"] .prose .shiki span {
  color: var(--shiki-dark);
  font-style: var(--shiki-dark-font-style);
  font-weight: var(--shiki-dark-font-weight);
  text-decoration: var(--shiki-dark-text-decoration);
}
</style>
