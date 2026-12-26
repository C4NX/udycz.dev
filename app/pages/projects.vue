<template>
  <main class="min-h-screen w-full flex-col grow flex bg-grid pt-20 p-5 md:p-20">
    <h1 class="text-3xl font-extrabold mb-10 text-center">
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

<style></style>
