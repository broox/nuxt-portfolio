<template>
  <a
    v-if="screenshot.image"
    :href="screenshot.image"
    @click.prevent="showScreenshot"
  >
    <img
      :src="screenshot.thumbnail"
      :alt="alt"
      loading="lazy"
    />
  </a>
</template>

<script setup lang="ts">
import * as basicLightbox from 'basiclightbox'

const props = defineProps<{
  project: Project
  version?: ProjectVersion
}>()

const screenshot = computed(() => getProjectImage(props.project, props.version))

const alt = computed(() => `Screenshot of ${props.project.title}`)

const showScreenshot = () => {
  if (screenshot.value.image) {
    const instance = basicLightbox.create(`<img src="${screenshot.value.image}"/>`)
    instance.show()
  }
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
