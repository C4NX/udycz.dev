<template>
  <div
    class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full"
  >
    <NuxtLink
      v-for="item in $portfolio.technologies"
      :key="item.name"
      :to="item.href"
      class="tech-item"
      rel="noopener noreferrer"
      target="_blank"
    >
      <Icon
        :name="item.icon"
        size="42"
      />
      {{ item.name }}
    </NuxtLink>
  </div>
</template>

<style scoped>
@reference "~/assets/css/main.css";

/* Establish cascade layer order explicitly: in dev, SFC styles are injected
   independently of main.css, and whichever loads first fixes the layer order.
   Without this, `components` can be ordered before `base`, letting the preflight
   reset (* { padding: 0 }) override component classes. */
@layer properties, theme, base, components, utilities;

@layer components {
  /* Tech stack grid item */
  .tech-item {
    @apply flex border gap-2 p-4 justify-between items-center cursor-pointer hover:bg-base-200 rounded-md font-bold select-none;
  }
}
</style>
