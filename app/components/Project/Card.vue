<template>
  <div
    :id="`project-${item.id}`"
    class="card card-interactive scroll-mt-24"
  >
    <figure class="card-figure-lg">
      <img
        v-if="item.imageSrc"
        :src="item.imageSrc"
        :alt="$t(`project.${item.id}.name`)"
        class="card-image hover:scale-105"
        loading="lazy"
      >
      <!-- Placeholder when no image is provided: same size, plain background,
           centered title (daisyUI centers .card figure content) -->
      <span
        v-else
        class="card-image-placeholder"
      >
        {{ $t(`project.${item.id}.name`) }}
      </span>
    </figure>
    <div class="card-body card-body-sm">
      <h2 class="card-title card-title-lg flex-wrap gap-y-2 justify-between">
        {{ $t(`project.${item.id}.name`) }}
        <span
          v-if="item.status"
          :class="[
            'badge badge-sm font-normal capitalize',
            getBadgeColorFromProjectStatus(item.status),
          ]"
        >
          <Icon
            :name="getIconFromProjectStatus(item.status)"
            size="14"
            class="align-middle mr-1"
          />
          {{ $t(`project.status.${item.status}`) }}
        </span>
      </h2>

      <p class="text-description">
        {{ $t(`project.${item.id}.description`) }}
      </p>

      <div class="tags-container">
        <div
          v-for="tech in item.tags"
          :key="tech.name"
          class="badge badge-outline badge-sm badge-tag hover:bg-primary hover:text-white transition-colors"
        >
          {{ tech.name }}
        </div>
      </div>

      <div class="card-actions card-actions-end">
        <a
          v-if="item.demoHref"
          :href="item.demoHref"
          class="btn btn-square btn-sm btn-primary tooltip tooltip-left"
          :data-tip="$t('project.demo')"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon
            name="line-md:link"
            size="18"
          />
        </a>
        <a
          v-if="item.sourceHref"
          :href="item.sourceHref"
          class="btn btn-square btn-sm btn-secondary tooltip tooltip-left"
          :data-tip="$t('project.source')"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon
            name="mdi:github"
            size="18"
          />
        </a>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ProjectStatus, type Project } from "~/types/portfolio"

const getIconFromProjectStatus = (status: ProjectStatus) => {
  switch (status) {
    case ProjectStatus.InProgress:
      return "mdi:progress-pencil"
    case ProjectStatus.Completed:
      return "mdi:thumb-up"
    case ProjectStatus.Deprecated:
      return "mdi:alert"
    default:
      return "mdi:help"
  }
}

const getBadgeColorFromProjectStatus = (status: ProjectStatus) => {
  switch (status) {
    case ProjectStatus.InProgress:
      return "badge-warning"
    case ProjectStatus.Completed:
      return "badge-success"
    case ProjectStatus.Deprecated:
      return "badge-error"
    default:
      return "badge-ghost"
  }
}

defineProps<{
  item: Project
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
  /* Card styles only extract Tailwind utilities: daisyUI component classes
     (card, card-body, card-title, card-actions, badge...) stay in the template. */

  /* Interactive card utilities (used with daisyUI `card`) */
  .card-interactive {
    @apply bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden;
  }

  /* Card figure with responsive height (taller on lg than blog cards) */
  .card-figure-lg {
    @apply h-32 sm:h-40 md:h-48 lg:h-60 overflow-hidden bg-base-200;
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

  /* Small outline badge utilities (used with daisyUI `badge badge-outline badge-sm`) */
  .badge-tag {
    @apply px-3 py-1 rounded-full text-xs font-medium capitalize;
  }
}
</style>
