import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    // Descriptions in data/*.json are trusted HTML that the site owner writes.
    'vue/no-v-html': 'off',
  },
})
