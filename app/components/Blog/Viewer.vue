<template>
  <div
    v-if="allTags.length > 0"
    class="flex gap-4 items-center flex-wrap p-4 mb-4 bg-base-200 rounded-lg"
  >
    <h2 class="font-bold">
      {{ $t("blog.tags") }} :
    </h2>
    <button
      v-for="tag in allTags"
      :key="tag"
      :class="{ 'badge badge-outline badge-lg flex gap-2 items-center justify-center transition duration-200 cursor-pointer capitalize': true, 'badge-primary': selectedTags.includes(tag), 'badge-secondary': !selectedTags.includes(tag) }"
      @click="toggleTag(tag)"
    >
      {{ tag }}
    </button>
  </div>
  <div
    v-if="displayedPosts.length === 0"
    class="w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center my-10 px-6 py-16 bg-base-100 rounded-lg border border-base-200 shadow-sm"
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
    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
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
