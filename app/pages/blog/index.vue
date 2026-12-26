<template>
  <main class="min-h-screen w-full flex-col grow flex bg-grid pt-20 p-5 md:p-20">
    <h1 class="text-3xl font-extrabold mb-10 text-center">
      {{ $t("blog.title") }}
    </h1>
    <div
      v-if="pending"
      class="flex justify-center my-10"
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
