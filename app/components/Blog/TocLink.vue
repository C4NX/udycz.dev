<template>
  <li>
    <a
      :href="`#${link.id}`"
      class="py-1 text-base-content/80 hover:text-primary transition-colors"
      :class="{ 'pl-4': link.depth === 3, 'font-medium': link.depth === 2 }"
    >
      {{ link.text }}
    </a>
    <ul
      v-if="link.children?.length"
      class="menu menu-sm p-0"
    >
      <BlogTocLink
        v-for="child in link.children"
        :key="child.id"
        :link="child"
      />
    </ul>
  </li>
</template>

<script lang="ts" setup>
interface TocLinkItem {
  id: string
  depth: number
  text: string
  children?: TocLinkItem[]
}

defineOptions({ name: "BlogTocLink" })

defineProps<{
  link: TocLinkItem
}>()
</script>
