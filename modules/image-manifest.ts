import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { addTemplate, defineNuxtModule, updateTemplates } from 'nuxt/kit'

/**
 * Lists which project screenshots and thumbnails exist in public/images at
 * build time and exposes them as `#build/image-manifest`.
 *
 * This replaces `import.meta.glob`, which made Vite copy every matched image
 * into `_nuxt/` under a hashed name — a full duplicate of public/images in
 * every deploy, used by nothing.
 */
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

    // Pick up images added or removed while the dev server is running.
    nuxt.hook('builder:watch', async (_event, path) => {
      if (path.includes('public/images/')) {
        await updateTemplates({ filter: template => template.filename === filename })
      }
    })
  },
})
