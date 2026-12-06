const title = 'Derek Brooks\'s Portfolio'
const description = 'Professional tech lead, software engineer, and product architect. I\'ve built software and teams for startups, small businesses, and Fortune 100 companies.'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/image', '@nuxt/scripts', '@nuxtjs/robots', '@nuxtjs/sitemap'],

  components: true,

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://broox.dev',
    name: title,
    trailingSlash: true,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: title,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'Derek Brooks' },
        { name: 'description', content: description },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:site_name', content: title },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:creator', content: '@broox' },
        { name: 'twitter:site', content: '@broox' },
        { name: 'theme-color', content: '#ffffff' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    }
  },

  scripts: {
    registry: {
      googleAnalytics: { id: 'G-PCR2QT1MRT', trigger: 'onNuxtReady' },
      cloudflareWebAnalytics: { token: 'b03fd8dfd0cc4ac6a95b4f174f4eba16', trigger: 'onNuxtReady' },
    },
  },

  nitro: {
    prerender: {
      routes: ['/'],
      autoSubfolderIndex: false,
      crawlLinks: true,
      failOnError: false
    }
  },

  router: {
    options: {
      strict: false,
    }
  },
  experimental: {
    defaults: {
      nuxtLink: {
        trailingSlash: 'append'
      }
    }
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        noUnusedLocals: true,
        noUnusedParameters: true,
        noImplicitReturns: true,
        noFallthroughCasesInSwitch: true,
      },
    },
  },

  compatibilityDate: '2026-12-06'
})
