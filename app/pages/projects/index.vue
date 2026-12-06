<template>
  <div>
    <header class="title">
      <h1>Projects</h1>
      <p>Here's a rough list of <strong>{{ projects.length }} projects</strong> that I've worked on over the past <strong>{{ years }} years</strong>. Some projects have been omitted due to confidentiality concerns.</p>
    </header>
    <div>
      <Project v-for="project in projects" :project="project" :key="project.slug" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { projects } = usePortfolio()

const oldestProjectYear = Math.min(...projects.map(project => new Date(project.updatedAt).getUTCFullYear()))
const years = new Date().getFullYear() - oldestProjectYear

usePageMeta({
  title: "Derek Brooks's Portfolio Projects",
  description: `This is a rough list of ${projects.length} projects that I've worked on over the past ${years} years.`
})
</script>
