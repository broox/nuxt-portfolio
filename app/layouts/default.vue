<template>
  <div>
    <header>
      <div>
        <h1>The Portfolio of Derek Brooks</h1>
        <nav>
          <ul>
            <li><NuxtLink to="/">Home</NuxtLink></li>
            <li><NuxtLink to="/projects/">Projects</NuxtLink></li>
            <li><NuxtLink to="/tags/">Tags</NuxtLink></li>
            <li><NuxtLink to="/resume/">Resume</NuxtLink></li>
          </ul>
        </nav>
      </div>
    </header>
    <div class="content">
      <slot />
    </div>
    <footer>
      <div>
        Copyright &copy; {{ year }} Derek Brooks<br>
        <a
          href="https://github.com/broox/nuxt-portfolio"
          target="_blank"
        >source code</a> &middot;
        <a
          :href="validateURL"
          target="_blank"
        >valid markup</a>
      </div>
    </footer>
    <ImageLightbox />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { url: siteURL } = useSiteConfig()

const year = new Date().getFullYear()
const validateURL = computed(() => {
  const url = new URL('https://validator.w3.org/nu/')
  url.searchParams.append('doc', siteURL + route.path)
  return url.toString()
})

useSeoMeta({ ogImage: `${siteURL}/images/derek-brooks.jpeg` })
</script>

<style scoped>
header {
  background-color: var(--color-header-background);
  color: var(--color-header-text);
  left: 0;
  margin: 0;
  position: sticky;
  right: 0;
  top: 0;
  z-index: 100;

  div {
    padding: 1rem;
  }

  nav a {
    color: var(--color-header-link);

    &.router-link-exact-active {
      color: var(--color-header-text);
      font-weight: bold;
    }
  }
}

h1 {
  font-size: 1.5em;
  margin: 0 0 0.5rem;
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
  margin: 0 1rem 0 0;
  white-space: pre-wrap;
}

div.content {
  padding: 0 1rem;
  word-wrap: break-word;
}

footer {
  color: var(--color-faint);
  padding: 0 1rem;
  text-align: center;

  div {
    border-top: 1px solid var(--color-border);
    margin: 2rem 0;
    padding-top: 2rem;
  }
}

@media (min-width: 1024px) {
  header div {
    align-items: baseline;
    display: flex;
    justify-content: space-between;
  }

  header div, div.content, footer {
    margin: 0 auto;
    max-width: 1024px;
  }

  ul li {
    justify-content: flex-end;
    margin: 0 0 0 1em;
  }
}

@media print {
  header, footer {
    display: none;
  }
}
</style>
