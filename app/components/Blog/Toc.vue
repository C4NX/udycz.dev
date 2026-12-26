<template>
  <nav
    v-if="links.length > 0"
    class="toc-container"
    :aria-label="$t('blog.toc')"
  >
    <h2 class="text-sm font-bold uppercase tracking-wider text-base-content/60 mb-3">
      {{ $t("blog.toc") }}
    </h2>
    <ul class="menu menu-sm p-0">
      <BlogTocLink
        v-for="link in links"
        :key="link.id"
        :link="link"
      />
    </ul>
  </nav>
</template>

<script lang="ts" setup>
interface TocLinkItem {
  id: string
  depth: number
  text: string
  children?: TocLinkItem[]
}

defineProps<{
  links: TocLinkItem[]
}>()
</script>

<style scoped>
@reference "~/assets/css/main.css";

/* Establish cascade layer order explicitly: in dev, SFC styles are injected
   independently of main.css, and whichever loads first fixes the layer order.
   Without this, `components` can be ordered before `base`, letting the preflight
   reset (* { padding: 0 }) override component classes. */
@layer properties, theme, base, components, utilities;

@layer components {
  /* Table of contents container on blog posts */
  .toc-container {
    @apply bg-base-200 rounded-lg p-5;
  }
}
</style>
