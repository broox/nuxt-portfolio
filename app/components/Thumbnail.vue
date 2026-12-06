<template>
  <a v-if="screenshot" :href="fullSize" @click.prevent="open">
    <NuxtImg :src="screenshot" :alt width="150" densities="x1 x2" format="avif" loading="lazy" />
  </a>
</template>

<script setup lang="ts">
const props = defineProps<{
  project: Project
  version?: ProjectVersion
}>()

const lightbox = useLightbox()
const img = useImage()

const screenshot = computed(() => getProjectImage(props.project, props.version))
const fullSize = computed(() => screenshot.value && img(screenshot.value, { format: 'avif' }))
const alt = computed(() => `Screenshot of ${props.project.title}`)

const open = (event: MouseEvent) => {
  const thumbnail = (event.currentTarget as HTMLElement).querySelector('img')
  if (fullSize.value && thumbnail) lightbox.open(fullSize.value, alt.value, thumbnail)
}
</script>

<style scoped>
img {
  border: 1px solid #DDD;
  border-radius: 0.25em;
  height: auto;
  float: left;
  max-width: 150px;
  margin: 0 1em 1em 0;
}
</style>
