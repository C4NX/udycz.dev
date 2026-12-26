<template>
  <main class="min-h-screen w-full flex-col grow flex bg-grid pt-20 p-5 md:p-20">
    <div
      v-if="pending"
      class="flex justify-center my-10"
    >
      <span class="loading loading-spinner loading-lg text-primary" />
    </div>
    <article
      v-else-if="post"
      class="max-w-5xl w-full mx-auto bg-base-100 rounded-lg shadow-lg border border-base-200 p-5 md:p-10"
    >
      <NuxtLinkLocale
        to="/blog"
        class="group relative inline-flex items-center font-bold no-underline mb-5"
      >
        <Icon
          name="mdi:arrow-left"
          size="20"
          class="-translate-x-[5px] duration-200 group-hover:-translate-x-[10px] motion-reduce:transition-none"
        />
        {{ $t("blog.back") }}
      </NuxtLinkLocale>

      <h1 class="text-3xl md:text-4xl font-extrabold mb-2">
        {{ post.title }}
      </h1>

      <p class="text-base-content/60 flex items-center gap-2 mb-4">
        <Icon
          name="mdi:calendar"
          size="16"
        />
        <time :datetime="post.date">{{ formattedDate }}</time>
      </p>

      <div
        v-if="post.tags?.length"
        class="flex flex-wrap gap-2 mb-6"
      >
        <div
          v-for="tag in post.tags"
          :key="tag"
          class="badge badge-outline badge-sm px-3 py-1 rounded-full text-xs font-medium capitalize"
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

      <div class="prose max-w-none prose-img:rounded-xl">
        <ContentRenderer :value="post" />
      </div>
    </article>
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

const formattedDate = computed(() => post.value ? formatBlogPostDate(post.value.date, locale.value) : "")

const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: () => post.value?.title ?? "Blog",
  description: () => post.value?.description,
  ogType: () => (post.value ? "article" : "website"),
  ogTitle: () => post.value?.title ?? "Alexis Udycz - Blog",
  ogDescription: () => post.value?.description,
  ogImage: () => (post.value?.image ? `${siteUrl}${post.value.image}` : `${siteUrl}/images/avatar.png`),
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
          "image": current.image ? `${siteUrl}${current.image}` : `${siteUrl}/images/avatar.png`,
          "author": {
            "@type": "Person",
            "name": "Alexis Udycz",
            "url": siteUrl,
          },
          "mainEntityOfPage": `${siteUrl}${route.path}`,
        }),
      },
    ],
  }
})
</script>
