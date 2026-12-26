<template>
  <label
    class="swap swap-rotate btn btn-ghost btn-circle"
    aria-label="Toggle theme"
  >
    <input
      type="checkbox"
      class="theme-controller"
      value="business"
      :checked="isDarkTheme"
      @change="toggleTheme"
    >
    <Icon
      name="mdi:white-balance-sunny"
      size="24"
      class="swap-off"
    />
    <Icon
      name="mdi:weather-night"
      size="24"
      class="swap-on"
    />
  </label>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue"

const DARK_THEME = "business"
const LIGHT_THEME = "corporate"

const isDarkTheme = ref(false)

const toggleTheme = () => {
  isDarkTheme.value = !isDarkTheme.value
}

const updateTheme = () => {
  document.documentElement.setAttribute(
    "data-theme",
    isDarkTheme.value ? DARK_THEME : LIGHT_THEME,
  )
}

onMounted(() => {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  if (currentTheme) {
    isDarkTheme.value = currentTheme === DARK_THEME
  }
  else {
    isDarkTheme.value = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false
  }
  updateTheme()
})

watch(isDarkTheme, updateTheme)
</script>
