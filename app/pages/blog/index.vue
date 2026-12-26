<template>
  <main class="page-main bg-grid">
    <h1 class="page-title">
      {{ $t("blog.title") }}
    </h1>
    <div
      v-if="pending"
      class="loading-container"
    >
      <span class="loading loading-spinner loading-lg text-primary" />
    </div>
    <BlogViewer
      v-else
      :posts="posts ?? []"
    />
  </main>
</template>

<script lang="ts" setup>
const { locale, t } = useI18n()

const { data: posts, pending } = await useAsyncData(
  "blog-posts",
  () => queryCollection("blog")
    .where("path", "LIKE", `/blog/${locale.value}/%`)
    .where("draft", "<>", true)
    .order("date", "DESC")
    .all(),
  { watch: [locale] },
)

useHead(() => ({
  title: t("blog.title"),
}))

useSeoMeta({
  ogTitle: "Alexis Udycz - Blog",
  ogDescription: () => t("blog.description"),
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

  /* Centered page title */
  .page-title {
    @apply text-3xl font-extrabold mb-10 text-center;
  }

  /* Centered loading spinner container */
  .loading-container {
    @apply flex justify-center my-10;
  }
}
</style>
