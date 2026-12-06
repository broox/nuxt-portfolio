<template>
  <div>
    <Project :project="project" v-if="project"/>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const project = getProject(String(route.params.slug))
if (!project) {
  throw createError({ statusCode: 404, message: 'Project not found' })
}

const { image } = getProjectImage(project, project.versions.at(-1))
const { baseURL } = useRuntimeConfig().public

usePageMeta({
  title: `${project.title} by Derek Brooks`,
  description: project.description,
  image: image && `${baseURL}${image}`
})
</script>
