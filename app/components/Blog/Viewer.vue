<template>
  <div
    v-if="allTags.length > 0"
    class="filter-bar"
  >
    <h2 class="font-bold">
      {{ $t("blog.tags") }} :
    </h2>
    <button
      v-for="tag in allTags"
      :key="tag"
      :class="[
        'badge badge-outline badge-lg badge-filter',
        selectedTags.includes(tag) ? 'badge-primary' : 'badge-secondary',
      ]"
      @click="toggleTag(tag)"
    >
      {{ tag }}
    </button>
  </div>
  <div
    v-if="displayedPosts.length === 0"
    class="empty-state"
  >
    <Icon
      :name="posts.length === 0 ? 'mdi:newspaper-variant-outline' : 'mdi:filter-remove-outline'"
      size="64"
      class="text-base-content/25 mb-4"
    />
    <h2 class="text-xl font-bold mb-2">
      {{ posts.length === 0 ? $t("blog.emptyTitle") : $t("blog.noResultTitle") }}
    </h2>
    <p class="text-base-content/60">
      {{ posts.length === 0 ? $t("blog.empty") : $t("blog.noResult") }}
    </p>
  </div>
  <div
    v-else
    class="grid-cards"
  >
    <BlogCard
      v-for="post in displayedPosts"
      :key="post.path"
      :post="post"
    />
  </div>
</template>

<script lang="ts" setup>
import type { BlogPost } from "~/utils/blog"

const props = defineProps<{
  /**
   * List of blog posts to display
   */
  posts: BlogPost[]
}>()

const selectedTags = ref<string[]>([])

const allTags = computed(() => [...new Set(props.posts.flatMap(post => post.tags ?? []))].sort())

const displayedPosts = computed(() => {
  if (selectedTags.value.length === 0) {
    return props.posts
  }
  return props.posts.filter(post => post.tags?.some(tag => selectedTags.value.includes(tag)))
})

/**
 * Toggles a tag in the selected tags list
 * @param tag Tag to toggle
 */
const toggleTag = (tag: string) => {
  if (selectedTags.value.includes(tag)) {
    selectedTags.value = selectedTags.value.filter(t => t !== tag)
  }
  else {
    selectedTags.value = [...selectedTags.value, tag]
  }
}
</script>

<style scoped>
@reference "~/assets/css/main.css";

/* Establish cascade layer order explicitly: in dev, SFC styles are injected
   independently of main.css, and whichever loads first fixes the layer order.
   Without this, `components` can be ordered before `base`, letting the preflight
   reset (* { padding: 0 }) override component classes. */
@layer properties, theme, base, components, utilities;

@layer components {
  /* Filter bar with tag buttons */
  .filter-bar {
    @apply flex gap-4 items-center flex-wrap p-4 mb-4 bg-base-200 rounded-lg;
  }

  /* Clickable filter badge utilities (used with daisyUI `badge badge-outline badge-lg`) */
  .badge-filter {
    @apply flex gap-2 items-center justify-center transition duration-200 cursor-pointer capitalize;
  }

  /* Responsive grid for card listings */
  .grid-cards {
    @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5;
  }

  /* Empty state placeholder */
  .empty-state {
    @apply w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center my-10 px-6 py-16 bg-base-100 rounded-lg border border-base-200 shadow-sm;
  }
}
</style>
