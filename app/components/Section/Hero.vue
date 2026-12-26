<template>
  <div
    class="min-h-screen w-full flex-1 flex-col duration-300 motion-reduce:transition-none flex items-center justify-center animate-fade-in"
  >
    <div class="hero">
      <div class="hero-content text-center flex flex-col gap-5">
        <div class="max-w-md flex flex-col gap-4">
          <div class="avatar mx-auto">
            <div class="w-40 mask mask-squircle">
              <img
                src="/images/avatar.png"
                alt="Alexis Udycz"
                class="animate-scale-in select-none"
              >
            </div>
          </div>
          <h1
            class="text-6xl font-extrabold hover:scale-110 transform duration-200 cursor-default select-none"
          >
            {{ $portfolio.firstName }} {{ $portfolio.lastName }}
          </h1>
          <p>
            {{ $t('hero.title', { age: getAgeFromBirthDate($portfolio.birthDate) }) }}
          </p>
          <div
            v-if="$portfolio.links"
            class="flex gap-2 justify-center"
          >
            <a
              v-for="link in $portfolio.links"
              :key="link.name"
              :href="link.href"
              :aria-label="link.name"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:scale-105 transform duration-200 text-base-content"
            >
              <Icon
                v-if="link.icon"
                :name="link.icon"
                size="32"
              />
            </a>
          </div>
          <div class="flex justify-center">
            <NuxtLink
              to="#about"
              class="link group relative flex items-center justify-center font-bold no-underline text-base-content"
            >
              {{ $t('base.seemore') }}
              <Icon
                name="mdi:arrow-right"
                size="24"
                class="arrow-slide"
              />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Returns the age from a birth date
 * @param birthDate Birth date
 */
const getAgeFromBirthDate = (birthDate: Date) => {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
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
  /* Arrow icon that slides right on group hover */
  .arrow-slide {
    @apply translate-x-[5px] duration-200 motion-reduce:transition-none;
  }
  .group:hover .arrow-slide {
    @apply translate-x-[10px];
  }
}
</style>
