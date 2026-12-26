<template>
  <div v-if="props.showTags ?? true">
    <div class="filter-bar">
      <h2 class="font-bold">
        {{ $t('project.tags') }} :
      </h2>
      <button
        v-for="tag in allTags"
        :key="tag.name"
        :class="[
          'badge badge-outline badge-lg badge-filter',
          selectedTags.includes(tag.name) ? 'badge-primary' : 'badge-secondary',
        ]"
        @click="toggleTag(tag.name)"
      >
        <Icon :name="tag.icon" />
        {{ tag.name }}
      </button>
    </div>
  </div>
  <p
    v-if="displayedItems.length === 0"
    class="text-center font-thin my-10 italic"
  >
    {{ $t('project.empty') }}
  </p>
  <div
    v-else
    class="grid-cards"
  >
    <ProjectCard
      v-for="item in displayedItems"
      :key="item.id"
      :item="item"
    />
  </div>
  <h2
    v-if="showLimit && undisplayedCount > 0"
    class="my-10"
  >
    <NuxtLink
      to="/projects"
      class="link group relative flex items-center justify-center font-bold no-underline text-xl"
    >
      {{ $t('base.seemoreCount', { count: undisplayedCount }) }}
      <Icon
        name="mdi:arrow-right"
        size="24"
        class="arrow-slide"
      />
    </NuxtLink>
  </h2>
</template>

<script lang="ts" setup>
import type { Project, Tag } from "~/types/portfolio"

const allTags = ref<Tag[]>([])
const selectedTags = ref<string[]>([])
const displayedItems = ref<Project[]>([])

const props = defineProps<{
  /**
   * List of projects to display
   */
  items: Project[]
  /**
   * Maximum number of items to display
   */
  showLimit?: number
  /**
   * If true, tags will be displayed
   */
  showTags?: boolean
}>()

// Count of items that are not displayed
const undisplayedCount = computed(() => props.items.length - displayedItems.value.length)

/**
 * Refreshes the displayed items based on the selected tags and other props
 */
const refreshDisplayedItems = () => {
  let filteredItems = props.items.filter(
    item => selectedTags.value.length === 0
      || item.tags.some(tag => selectedTags.value.includes(tag.name)),
  )
  if (props.showLimit && props.showLimit > 0) {
    filteredItems = filteredItems.slice(0, props.showLimit)
  }
  displayedItems.value = filteredItems
}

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
  refreshDisplayedItems()
}

// Watch for changes in the items prop and refresh displayed items
// (getter form: watching props.items directly is an invalid watch source)
watch(() => props.items, () => {
  const uniqueTagNames = Array.from(
    new Set(props.items.flatMap(item => item.tags.map(tag => tag.name))),
  )
  allTags.value = uniqueTagNames
    .map(name => props.items.flatMap(item => item.tags).find(tag => tag.name === name))
    .filter((tag): tag is Tag => tag !== undefined)
  refreshDisplayedItems()
}, { immediate: true })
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

  /* Arrow icon that slides right on group hover */
  .arrow-slide {
    @apply translate-x-[5px] duration-200 motion-reduce:transition-none;
  }
  .group:hover .arrow-slide {
    @apply translate-x-[10px];
  }
}
</style>
