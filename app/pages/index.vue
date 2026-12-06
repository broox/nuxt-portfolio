<template>
  <div>
    <header class="title">
      <h1>Hi, I'm Derek <small class="alias">aka broox</small></h1>
      <img
        class="large"
        src="/images/derek-brooks.jpeg"
        alt="Derek Brooks"
      >
      <h2>Professional tech lead, software engineer, and product architect.</h2>
      <h3>Amateur carpenter, photographer, and pizza maker.</h3>
      <img
        class="mobile"
        src="/images/derek-brooks.jpeg"
        alt="Derek Brooks"
      >
      <p>I've built software and teams for startups, small businesses, and Fortune 100 companies.</p>
      <p>I've been through an exit as a founding engineer and was a lead engineer on President Obama's winning 2012 re-election campaign.</p>
      <p>Below are <strong>{{ featuredProjects.length }} projects</strong> I've been particularly excited to work on.</p>
    </header>
    <div>
      <ProjectCard
        v-for="project in featuredProjects"
        :key="project.slug"
        :project="project"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const featuredProjects = getFeaturedProjects()

usePageMeta({
  title: 'Derek Brooks\'s Portfolio',
  description: 'Professional tech lead, software engineer, and product architect. I\'ve built software and teams for startups, small businesses, and Fortune 100 companies.',
})
</script>

<style scoped>
  .alias {
    color: #777;
    font-size: 0.5em;
    font-weight: 500;
    margin-left: 0.25em;
    vertical-align: baseline;
  }

  img {
    border-radius: 0.5em;
  }

  img.large {
    display: none;
  }

  img.mobile {
    display: block;
    margin: 1em auto;
    max-height: 100%;
    max-width: 100%;
  }

  @media (min-width: 768px) {
    header::after {
      content: "";
      clear: both;
      display: table;
    }
    img.large {
      display: block;
      width: 242px;
      height: 320px;
      margin-left: 1em;
      max-height: 100%;
      max-width: 100%;
      float: right;
    }
    img.mobile {
      display: none;
    }
  }
</style>
