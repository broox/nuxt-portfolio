<template>
  <dialog ref="dialog" @click="dialog?.close()" @close="lightbox = null">
    <img v-if="lightbox" :src="lightbox.src" :alt="lightbox.alt">
  </dialog>
</template>

<script setup lang="ts">
const lightbox = useLightbox()
const dialog = useTemplateRef('dialog')

watch(lightbox, value => {
  if (value) dialog.value?.showModal()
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
  padding: 0;
}

dialog::backdrop {
  background: rgb(0 0 0 / 80%);
}

img {
  display: block;
  max-height: 90vh;
  max-width: 90vw;
}
</style>
