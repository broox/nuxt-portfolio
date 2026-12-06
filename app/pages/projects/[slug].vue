<template>
  <div>
    <Project :project="project" v-if="project"/>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getProject } = usePortfolio()

const project = getProject(String(route.params.slug))
if (!project) {
  throw createError({ statusCode: 404, message: 'Project not found' })
}

const { imgURL } = useProjectImage(project, project.versions.at(-1))

usePageMeta({
  title: `${project.title} by Derek Brooks`,
  description: project.description,
  image: imgURL.value
})
</script>
