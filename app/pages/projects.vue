<template>
  <main class="page-main bg-grid">
    <h1 class="page-title">
      {{ $t("project.title") }}
    </h1>
    <ProjectViewer
      :items="$portfolio.projects ?? []"
      :show-tags="true"
    />
  </main>
</template>

<script lang="ts" setup>
const { t } = useI18n()

useHead(() => ({
  title: t("project.title"),
}))

useSeoMeta({
  ogTitle: () => `Alexis Udycz - ${t("project.title")}`,
  ogDescription: () => t("project.description"),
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
}
</style>
