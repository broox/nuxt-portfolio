<template>
  <li :style="style">
    <NuxtLink
      :to="url"
      :title="title"
    >{{ tag.name }}</NuxtLink>
  </li>
</template>

<script setup lang="ts">
const props = defineProps<{
  tag: TagWithMetadata
}>()

const style = computed(() => `font-size: ${props.tag.fontSize}em`)

const title = computed(() => {
  let titleText = `${props.tag.projectCount} project`
  if (props.tag.projectCount !== 1) {
    titleText = `${titleText}s`
  }
  return titleText
})

const url = computed(() => `/tags/${props.tag.slug}/`)
</script>

<style scoped>
a {
  padding: 0.5rem;

  &:hover {
    background-color: var(--color-accent);
    border-radius: 0.25em;
    color: var(--color-accent-text);
  }
}
</style>
