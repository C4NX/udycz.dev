<template>
  <NuxtLinkLocale
    :to="`/blog/${slug}`"
    class="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden group"
  >
    <figure class="h-32 sm:h-40 md:h-48 overflow-hidden bg-base-200">
      <img
        v-if="post.image"
        :src="post.image"
        :alt="post.title"
        class="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 select-none"
        loading="lazy"
      >
      <!-- Placeholder when no image is provided: same size, plain background,
           centered title (daisyUI centers .card figure content) -->
      <span
        v-else
        class="text-base-content/60 font-bold text-lg text-center px-4 line-clamp-2 select-none"
      >
        {{ post.title }}
      </span>
    </figure>
    <div class="card-body p-5">
      <h2 class="card-title text-lg sm:text-xl font-bold">
        {{ post.title }}
      </h2>

      <!-- Not a <p>: daisyUI makes .card-body p grow (flex-grow: 1), which would
           stretch this element and create large gaps when the card has no image -->
      <div class="text-sm text-base-content/60 flex items-center gap-1">
        <Icon
          name="mdi:calendar"
          size="14"
        />
        <time :datetime="post.date">{{ formattedDate }}</time>
      </div>

      <p class="text-base-content/80 mt-2 text-sm sm:text-base line-clamp-3">
        {{ post.description }}
      </p>

      <div
        v-if="post.tags?.length"
        class="flex flex-wrap gap-2 mt-3"
      >
        <div
          v-for="tag in post.tags"
          :key="tag"
          class="badge badge-outline badge-sm px-3 py-1 rounded-full text-xs font-medium capitalize"
        >
          {{ tag }}
        </div>
      </div>

      <div class="card-actions justify-end mt-4">
        <span class="relative flex items-center font-bold text-sm text-primary">
          {{ $t("blog.readmore") }}
          <Icon
            name="mdi:arrow-right"
            size="18"
            class="translate-x-[5px] duration-200 group-hover:translate-x-[10px] motion-reduce:transition-none"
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
