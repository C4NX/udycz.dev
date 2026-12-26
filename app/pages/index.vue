<template>
  <main class="bg-grid">
    <SectionHero />
    <div
      id="about"
      class="section-container"
    >
      <SectionTitle titlei18n="about.title">
        <SectionAbout />
      </SectionTitle>
      <SectionTitle
        id="tech"
        titlei18n="tech.title"
      >
        <SectionTech />
      </SectionTitle>
      <SectionTitle
        id="projects"
        titlei18n="project.title"
      >
        <SectionProject />
      </SectionTitle>
    </div>
  </main>
</template>

<script lang="ts" setup>
const { t } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl
const { $portfolio } = useNuxtApp()

useSeoMeta({
  ogTitle: "Alexis Udycz - udycz.dev",
  ogDescription: () => t("base.siteDescription"),
})

// Structured data: helps search engines and AI assistants understand this site
useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "name": `${$portfolio.firstName} ${$portfolio.lastName}`,
        "url": siteUrl,
        "image": `${siteUrl}/images/avatar.png`,
        "jobTitle": "Full-stack developer",
        "sameAs": ($portfolio.links ?? []).map(link => link.href),
      }),
    },
  ],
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
  /* Content section container (home page about/tech/projects wrapper) */
  .section-container {
    @apply bg-base-100 rounded-lg mx-0 mb-0 md:mx-10 shadow-none md:shadow-lg md:mb-10 p-5 border border-base-200 space-y-10;
  }
}
</style>
