<template>
  <article>
    <header>
      <h2><NuxtLink :to="url">{{ project.title }}</NuxtLink></h2>
      <span><time :datetime="project.updatedAt">{{ displayTime }}</time></span>
    </header>
    <ul v-if="tags">
      <li
        v-for="tag in tags"
        :key="tag.slug"
      >
        <NuxtLink :to="`/tags/${tag.slug}/`">{{ tag.name }}</NuxtLink>
      </li>
    </ul>

    <div class="description">
      <ProjectThumbnail
        :project="project"
        :version="latestVersion"
      />
      <div v-html="project.description" />
    </div>

    <div
      v-if="latestVersion"
      class="latest"
    >
      <h3>{{ latestVersion.version }} - latest version</h3>
      <p v-html="latestVersion.description" />
    </div>

    <div
      v-if="previousVersions"
      class="previous"
    >
      <h3
        class="toggle"
        @click="toggleVersions"
      >
        {{ previousVersionCount }} <span />
      </h3>
      <div
        class="versions"
        @transitionend="releaseHeight"
      >
        <ProjectVersion
          v-for="version in previousVersions"
          :key="version.version"
          :version="version"
          :project="project"
        />
      </div>
    </div>

    <footer>
      <a
        v-if="project.url"
        :href="project.url"
        target="_blank"
      >{{ project.url }}</a>
    </footer>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{
  project: Project
}>()

const displayTime = computed(() => formatDisplayDate(props.project.updatedAt))

const latestVersion = computed(() => props.project.versions.at(-1))

const previousVersionCount = computed(() => {
  if (!previousVersions.value) return ''
  let title = `${previousVersions.value.length} previous version`
  if (previousVersions.value.length > 1) {
    title = `${title}s`
  }
  return title
})

const previousVersions = computed(() => {
  const versions = [...props.project.versions]
  if (versions.length > 1) {
    return versions.slice(0, -1).reverse()
  }
  return null
})

const tags = computed(() => props.project.tags.flatMap(slug => getTag(slug) ?? []))

const url = computed(() => `/projects/${props.project.slug}/`)

const toggleVersions = (event: Event) => {
  const parent = (event.target as HTMLElement).closest('.previous') as HTMLElement
  const versions = parent.querySelector('.versions') as HTMLElement
  const expanded = 'expanded'

  if (parent.classList.contains(expanded)) {
    parent.classList.remove(expanded)
    // A transition cannot start from height auto. Set the current height in pixels and force a reflow first.
    versions.style.height = `${versions.scrollHeight}px`
    void versions.offsetHeight
    versions.style.height = '0px'
  }
  else {
    parent.classList.add(expanded)
    versions.style.height = `${versions.scrollHeight}px`
  }
}

// Lazy thumbnails load after the expand starts, so a fixed height cuts them off. Release the height when the expand ends.
const releaseHeight = (event: TransitionEvent) => {
  const versions = event.currentTarget as HTMLElement
  if (event.target === versions && event.propertyName === 'height' && versions.style.height !== '0px') {
    versions.style.height = 'auto'
  }
}
</script>

<style scoped>
header {
  align-items: baseline;
  background-color: #fff;
  border-bottom: 1px solid #666;
  display: flex;
  justify-content: space-between;
  margin: 1.5em 0 0.5em;
  padding-bottom: 0.5em;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  padding: 0;
}

h2 a {
  color: black;
}

h2 a:hover {
  color: rgb(37 99 235);
}

time {
  color: #666;
  font-size: 1em;
  margin-left: 1em;
  white-space: nowrap;
}

/*
Helper to align the timespan to the baseline of the *last* line of the project.title when the title wraps to more than 1 line.
Per CSS 2.1: The baseline of an 'inline-block' is the baseline of its last line box in the normal flow.
*/
h2 > a, span > time {
  display: inline-block;
}

div {
  white-space: pre-line;
}

ul {
  display: inline-flex;
  flex-flow: row wrap;
  margin: 0;
  padding: 0;
}

ul li {
  display: block;
  justify-content: flex-start;
  list-style: none;
  white-space: pre-wrap;
}

ul li:not(:last-child):after {
  content: ', ';
}

.description {
  margin: 1em 0;
}

.latest {
  margin: 1em 0;
}

.previous {
  margin: 1em 0 0;
}

h3 {
  font-size: 1em;
  font-weight: 500;
  margin: 1em 0;
}

h3.toggle {
  color: #777;
  cursor: pointer;
  margin: 0;
  position: relative;
}

h3.toggle span {
  display: inline-block;
  margin-left: 0.25em;
  transition: all 0.2s ease-in-out;

  width: 0;
  height: 0;
  border-style: solid;
  border-width: .25em 0 .25em .5em;
  border-color: transparent transparent transparent #777;
}

.versions {
  border-left: 2px solid #DDD;
  height: 0px;
  margin: 1em 0 0 0.25em;
  overflow-y: hidden;
  padding-left: 1.5em;
  transition: all 0.3s ease-in-out;
}

.expanded {
  margin-bottom: 1em;
}

.expanded h3 span {
  transform: rotate(90deg);
}

p {
  margin: 1em 0;
}

footer {
  margin: 0;
}

footer::after {
  content: "";
  clear: both;
  display: table;
}
</style>
