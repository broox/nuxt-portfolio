import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { addTemplate, defineNuxtModule, updateTemplates } from 'nuxt/kit'

// Do not use import.meta.glob to find these images.
// Vite then copies each image into _nuxt/, and the deploy has two copies.
export default defineNuxtModule({
  meta: { name: 'image-manifest' },
  setup(_options, nuxt) {
    const imagesDir = join(nuxt.options.rootDir, 'public/images')
    const filename = 'image-manifest.ts'

    const list = (dir: string, ext: string) =>
      readdirSync(dir).filter(file => file.endsWith(ext)).sort()

    addTemplate({
      filename,
      write: true,
      getContents: () => [
        `export const images = new Set<string>(${JSON.stringify(list(imagesDir, '.png'))})`,
        `export const thumbnails = new Set<string>(${JSON.stringify(list(join(imagesDir, 'thumb'), '.gif'))})`,
        '',
      ].join('\n'),
    })

    nuxt.hook('builder:watch', async (_event, path) => {
      if (path.includes('public/images/')) {
        await updateTemplates({ filter: template => template.filename === filename })
      }
    })
  },
})
