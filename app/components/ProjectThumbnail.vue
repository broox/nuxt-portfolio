<template>
  <a
    v-if="screenshot && fullSize"
    :href="fullSize.webp"
    @click.prevent="open"
  >
    <NuxtPicture
      :src="screenshot"
      :alt
      width="150"
      sizes="150px"
      densities="x1 x2"
      format="avif"
      legacy-format="webp"
      loading="lazy"
    />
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
const fullSize = computed(() => {
  const src = screenshot.value
  return src && { avif: img(src, { format: 'avif' }), webp: img(src, { format: 'webp' }) }
})
const alt = computed(() => `Screenshot of ${props.project.title}`)

const open = (event: MouseEvent) => {
  const thumbnail = (event.currentTarget as HTMLElement).querySelector('img')
  if (!thumbnail || !fullSize.value) return
  // The browser selected AVIF or WebP for the thumbnail. Use the same format for the full image.
  const src = thumbnail.currentSrc.includes('f_avif') ? fullSize.value.avif : fullSize.value.webp
  lightbox.open(src, alt.value, thumbnail)
}
</script>

<style scoped>
a :deep(img) {
  border: 1px solid var(--color-border);
  border-radius: 0.25em;
  float: left;
  height: auto;
  margin: 0 1em 1em 0;
  max-width: 150px;
}
</style>
