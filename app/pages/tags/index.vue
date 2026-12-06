<template>
  <div>
    <header class="title">
      <h1>Tags</h1>
      <p>Here are some word clouds of skills, tools, and technologies that I've used over the years. Select one to learn more.</p>
    </header>

    <section class="tag-section featured-section">
      <h2>Current Focus</h2>
      <ul class="tags featured-tags">
        <TagCloudItem
          v-for="tag in featuredTags"
          :key="tag.slug"
          :tag="tag"
        />
      </ul>
    </section>

    <section class="tag-section all-tags-section">
      <h2>Other Experience</h2>
      <ul class="tags all-tags">
        <TagCloudItem
          v-for="tag in otherTags"
          :key="tag.slug"
          :tag="tag"
        />
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
const tags = getTags()

const minFontSize = 1
const maxFontSize = 2

const projectCounts = tags.map(tag => getProjectsTagged(tag.slug).length)
const meanCount = projectCounts.reduce((sum, count) => sum + count, 0) / projectCounts.length

const tagsWithMetadata: TagWithMetadata[] = tags.map((tag, i) => {
  const projectCount = projectCounts[i] ?? 0
  const scaled = projectCount / (meanCount * 2) * maxFontSize
  const fontSize = Number(Math.min(maxFontSize, Math.max(minFontSize, scaled)).toFixed(2))
  return { ...tag, projectCount, fontSize }
})

const featuredTags = tagsWithMetadata.filter(tag => tag.featured)
const otherTags = tagsWithMetadata.filter(tag => !tag.featured)

usePageMeta({
  title: 'Derek Brooks\'s Portfolio Tags',
  description: 'Skills, tools, and technologies that I\'ve used over the years.',
})
</script>

<style scoped>
  .tag-section {
    margin: 3rem 0 4rem;
    line-height: 3rem;
  }

  .tag-section h2 {
    border-bottom: 1px solid #666;
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
    padding: 0 0 0.5em;
  }

  .tags {
    display: block;
    line-height: 2rem;
    margin-top: 2rem;
    text-align: center;
  }

  .tags li {
    display: inline-block;
    white-space: nowrap;
  }
</style>
