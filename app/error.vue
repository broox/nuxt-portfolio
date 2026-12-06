<template>
  <NuxtLayout>
    <div class="error">
      <h1>{{ message }}</h1>
      <a
        href="/"
        @click.prevent="clearError({ redirect: '/' })"
      >Back to Portfolio</a>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const message = computed(() =>
  props.error.statusCode === 404 ? 'Page not found' : props.error.message || 'An error occurred',
)

useHead({ title: message })
</script>

<style scoped>
.error {
  margin: 4rem auto;
  text-align: center;
}
</style>
