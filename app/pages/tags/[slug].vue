<template>
  <div>
    <header
      v-if="tag"
      class="title"
    >
      <h1>{{ tag.name }}</h1>
      <p
        v-if="tag.description"
        v-html="tag.description"
      />
      <p>Here {{ be }} <strong>{{ projectCount }}</strong> that I've worked on tagged <strong>{{ tag.name }}</strong>.</p>
    </header>
    <div>
      <ProjectCard
        v-for="project in projects"
        :key="project.slug"
        :project="project"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const slug = String(route.params.slug)
const tag = getTag(slug)
if (!tag) {
  throw createError({ statusCode: 404, message: 'Tag not found' })
}

const projects = getProjectsTagged(slug)
const be = projects.length === 1 ? 'is' : 'are'
const projectCount = `${projects.length} project${projects.length === 1 ? '' : 's'}`

usePageMeta({
  title: `${tag.name} by Derek Brooks`,
  description: tag.description,
})
</script>

<style scoped>
p {
  white-space: pre-line;
}
</style>
