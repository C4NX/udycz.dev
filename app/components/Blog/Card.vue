<template>
  <NuxtLinkLocale
    :to="`/blog/${slug}`"
    class="card card-interactive group"
  >
    <figure class="card-figure">
      <img
        v-if="post.image"
        :src="post.image"
        :alt="post.title"
        class="card-image group-hover:scale-105"
        loading="lazy"
      >
      <!-- Placeholder when no image is provided: same size, plain background,
           centered title (daisyUI centers .card figure content) -->
      <span
        v-else
        class="card-image-placeholder"
      >
        {{ post.title }}
      </span>
    </figure>
    <div class="card-body card-body-sm">
      <h2 class="card-title card-title-lg">
        {{ post.title }}
      </h2>

      <!-- Not a <p>: daisyUI makes .card-body p grow (flex-grow: 1), which would
           stretch this element and create large gaps when the card has no image -->
      <div class="text-meta">
        <Icon
          name="mdi:calendar"
          size="14"
        />
        <time :datetime="post.date">{{ formattedDate }}</time>
      </div>

      <p class="text-description line-clamp-3">
        {{ post.description }}
      </p>

      <div
        v-if="post.tags?.length"
        class="tags-container"
      >
        <div
          v-for="tag in post.tags"
          :key="tag"
          class="badge badge-outline badge-sm badge-tag"
        >
          {{ tag }}
        </div>
      </div>

      <div class="card-actions card-actions-end">
        <span class="relative flex items-center font-bold text-sm text-primary">
          {{ $t("blog.readmore") }}
          <Icon
            name="mdi:arrow-right"
            size="18"
            class="arrow-slide"
          />
        </span>
      </div>
    </div>
  </NuxtLinkLocale>
</template>

<script lang="ts" setup>
import { formatBlogPostDate, getBlogPostSlug, type BlogPost } from "~/utils/blog"

const props = defineProps<{
  post: BlogPost
}>()

const { locale } = useI18n()

const slug = computed(() => getBlogPostSlug(props.post))
const formattedDate = computed(() => formatBlogPostDate(props.post.date, locale.value))
</script>

<style scoped>
@reference "~/assets/css/main.css";

/* Establish cascade layer order explicitly: in dev, SFC styles are injected
   independently of main.css, and whichever loads first fixes the layer order.
   Without this, `components` can be ordered before `base`, letting the preflight
   reset (* { padding: 0 }) override component classes. */
@layer properties, theme, base, components, utilities;

@layer components {
  /* Card styles only extract Tailwind utilities: daisyUI component classes
     (card, card-body, card-title, card-actions, badge...) stay in the template. */

  /* Interactive card utilities (used with daisyUI `card`) */
  .card-interactive {
    @apply bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden;
  }

  /* Card figure with responsive height */
  .card-figure {
    @apply h-32 sm:h-40 md:h-48 overflow-hidden bg-base-200;
  }

  /* Card image with hover zoom effect */
  .card-image {
    @apply object-cover w-full h-full transform transition-transform duration-500 select-none;
  }

  /* Card image placeholder when no image is provided */
  .card-image-placeholder {
    @apply text-base-content/60 font-bold text-lg text-center px-4 line-clamp-2 select-none;
  }

  /* Card body padding (used with daisyUI `card-body`) */
  .card-body-sm {
    @apply p-5;
  }

  /* Card title sizing (used with daisyUI `card-title`) */
  .card-title-lg {
    @apply text-lg sm:text-xl font-bold;
  }

  /* Card actions alignment (used with daisyUI `card-actions`) */
  .card-actions-end {
    @apply justify-end mt-4;
  }

  /* Container for a row of tags */
  .tags-container {
    @apply flex flex-wrap gap-2 mt-3;
  }

  /* Description text with muted color */
  .text-description {
    @apply text-base-content/80 mt-2 text-sm sm:text-base;
  }

  /* Muted meta text (dates, etc.) */
  .text-meta {
    @apply text-sm text-base-content/60 flex items-center gap-1;
  }

  /* Small outline badge utilities (used with daisyUI `badge badge-outline badge-sm`) */
  .badge-tag {
    @apply px-3 py-1 rounded-full text-xs font-medium capitalize;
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
