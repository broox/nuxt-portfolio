# CLAUDE.md

Derek Brooks's portfolio (https://broox.dev): a Nuxt app generated as a static site and deployed to GitHub Pages.

> **Modernization in progress.** Work is tracked in GitHub issues #6–#12 (one per phase). When a phase changes anything described here (structure, versions, commands, conventions), update this file in the same PR.

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint       # pnpm lint:fix to auto-fix
pnpm typecheck
pnpm test
pnpm generate   # static site → .output/public
pnpm validate   # W3C HTML validation of .output/public
pnpm preview    # serve .output/public
```

## Code style

- Put stateless helpers in `app/utils/` as plain functions. Use `app/composables/` and the `use` prefix only for functions that use Vue reactivity, lifecycle, or other composables.
- Keep code and config DRY. Do not repeat values, configuration, or versions. Refer to the single source.
- Declare versions with current conventions (`.nvmrc`, `engines`). Do not hard-code versions in workflows or docs.
- Do not write comments that restate the code. Write a comment only for a reason or a constraint that the code does not show.
- Write comments in Simplified Technical English (ASD-STE100): short sentences, active voice, simple words.
- Give components multi-word names (`ProjectCard`, not `Project`). ESLint enforces this.
- Use the color variables in `app/assets/css/main.css` instead of color values. Each variable sets its light and dark value once with `light-dark()`.
- Add tests in `test/nuxt/` (Vitest with the Nuxt environment, so auto-imports work).

## How the site works

- **App code is in `app/`.** `~` resolves to `app/`; use `~~` for the project root (for example `~~/data/projects.json`).
- **Content is JSON, not a CMS.** All portfolio content lives in `data/projects.json`, `data/jobs.json`, and `data/tags.json`. Their types are in `shared/types/portfolio.ts` (auto-imported). `app/utils/portfolio.ts` checks the JSON against them with `satisfies`, so a data/type mismatch fails `pnpm typecheck`.
- **`app/utils/portfolio.ts` serves the data** through auto-imported functions (`getProjects()`, `getProject(slug)`, `getTag(slug)`, …). It reverses `projects.json`, so the site shows the last entry first. **Keep `projects.json` in ascending `updatedAt` order:** put a new project after the last project with an earlier or equal `updatedAt`. This is not always the end of the array. The data is read-only; derive values instead of changing it.
- **Projects and tags are linked by slug.** `project.tags` holds tag slugs, and `project.job` holds a job slug (or `null`). A tag slug that doesn't exist in `tags.json` is silently dropped from the page, but `pnpm test` fails on unknown tag or job slugs.
- **Descriptions are HTML strings** rendered with `v-html`. Keep markup valid, because `pnpm validate` will fail on broken HTML.
- **Pages:** `/`, `/projects/`, `/projects/[slug]/`, `/tags/`, `/tags/[slug]/`, `/resume/`.
- **SEO meta:** call `usePageMeta({ title, description, image })` in each page. It wraps `useSeoMeta` and sets the canonical URL. The site URL comes from `site.url` in `nuxt.config.ts` (`useSiteConfig()`); `@nuxtjs/sitemap` and `@nuxtjs/robots` generate `sitemap.xml` and `robots.txt` from it.
- **Analytics:** Google Analytics and Cloudflare Web Analytics load through `@nuxt/scripts` (`scripts.registry` in `nuxt.config.ts`).
- **Lightbox:** `useLightbox().open(src, alt, thumbnail)` opens the shared `<dialog>` in `app/components/ImageLightbox.vue`. A view transition grows the thumbnail element into the full image.
- **Dates:** `formatDisplayDate()` (`app/utils/date.ts`) formats `YYYY-MM-DD` as "Month YYYY" and keeps a bare `YYYY` as is.

## Images

- **One PNG per project or version:** `public/images/{slug}.png`, or `public/images/{slug}-{version}.png`. Do not add thumbnails. `@nuxt/image` (`<NuxtImg>`, `useImage()`) generates AVIF thumbnails and full-size copies into `/_ipx/` at build time.
- `og:image` uses the original PNG. Some social platforms do not read AVIF.
- `getProjectImage()` (`app/utils/projectImage.ts`) returns only images listed in `#build/image-manifest` (built from `public/images` by `modules/image-manifest.ts`). A missing or misnamed image does not cause an error; it does not render.
- **Do not import or glob images from `public/`.** Vite then copies them into `_nuxt/`.

## Routing and URLs

- **All URLs end with a trailing slash.** `NuxtLink` appends it via `experimental.defaults.nuxtLink.trailingSlash: 'append'`, and canonical URLs always include it. Write hard-coded links with the trailing slash too (e.g. `/tags/${slug}/`).
- The static site is prerendered by crawling from `/` (`nitro.prerender`). **A page that nothing links to won't be generated.**

## Deployment

- `.github/workflows/pages.yml` deploys on every push to `main` (or a manual run) using GitHub's official Pages actions (`upload-pages-artifact` → `deploy-pages`). It reuses `build-and-validate.yml`, which runs lint, typecheck, test, generate and validate.
- PRs run the same checks via `ci.yml`.
- The repo's Pages source is "GitHub Actions"; there is no `gh-pages` branch deploy. The custom domain (`broox.dev`) is set in the repo's Pages settings. `public/CNAME` is kept as a record of it but is not what configures the domain.
- Dependabot (`.github/dependabot.yml`) opens weekly grouped update PRs for npm packages and GitHub Actions.
