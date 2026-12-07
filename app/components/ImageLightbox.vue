<template>
  <dialog
    ref="element"
    @click="close"
    @cancel.prevent="close"
  >
    <img
      v-if="image"
      :src="image.src"
      :alt="image.alt"
      :style="{ viewTransitionName: 'lightbox' }"
    >
  </dialog>
</template>

<script setup lang="ts">
const { image, dialog, close } = useLightbox()
const element = useTemplateRef<HTMLDialogElement>('element')

watchEffect(() => {
  dialog.value = element.value
})
</script>

<style scoped>
dialog {
  background: none;
  border: none;
  cursor: zoom-out;
  margin: auto;
  max-height: 90vh;
  max-width: 90vw;
  outline: none;
  padding: 0;
}

dialog::backdrop {
  background: var(--color-backdrop);
}

img {
  display: block;
  max-height: 90vh;
  max-width: 90vw;
}
</style>

<style>
::view-transition-group(*),
::view-transition-old(*),
::view-transition-new(*) {
  animation-duration: 300ms;
  animation-timing-function: ease-in-out;
}
</style>
