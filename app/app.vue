<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
const route = useRoute()
const { locale, t } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl

// Localized <html> attributes (lang, dir) + canonical URL + hreflang alternates
const i18nHead = useLocaleHead()
useHead(() => i18nHead.value)

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `Alexis Udycz - ${titleChunk}` : "Alexis Udycz - udycz.dev"
  },
  meta: [
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1.0",
    },
    {
      name: "theme-color",
      content: "#ffffff",
    },
  ],
  link: [
    {
      rel: "icon",
      type: "image/x-icon",
      href: "/favicon.ico",
    },
  ],
})

// Default SEO / social cards meta, overridable per page
useSeoMeta({
  description: () => t("base.siteDescription"),
  ogSiteName: "udycz.dev",
  ogType: "website",
  ogUrl: () => `${siteUrl}${route.path}`,
  ogImage: `${siteUrl}/images/avatar.png`,
  ogLocale: () => (locale.value === "fr" ? "fr_FR" : "en_US"),
  ogLocaleAlternate: () => (locale.value === "fr" ? "en_US" : "fr_FR"),
  twitterCard: "summary",
})
</script>
