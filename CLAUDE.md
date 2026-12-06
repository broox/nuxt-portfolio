# CLAUDE.md

Derek Brooks's portfolio (https://broox.dev): a Nuxt app generated as a static site and deployed to GitHub Pages.

> **Modernization in progress.** Work is tracked in GitHub issues #6–#12 (one per phase). When a phase changes anything described here (structure, versions, commands, conventions), update this file in the same PR.

## Commands

Use `pnpm` only. Node is pinned in `.nvmrc` (run `nvm use` first), and the Node and pnpm majors are enforced by `engines` in `package.json`.

- **Don't add a `packageManager` field.** With it, pnpm 12 writes a two-document `pnpm-lock.yaml` that GitHub's dependency graph can't read, which silently turns off Dependabot security alerts. CI installs pnpm 12 via `pnpm/action-setup` (`version: 12`).
- **Dependency build scripts are allow-listed** in `pnpm-workspace.yaml` (`allowBuilds`). If a new dependency fails with `ERR_PNPM_IGNORED_BUILDS`, approve it deliberately with `pnpm approve-builds <pkg>`.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm typecheck    # nuxt typecheck (vue-tsc)
pnpm generate     # static site → .output/public
pnpm validate     # W3C HTML validation of .output/public (needs Java; run after generate)
pnpm preview      # serve the generated site
```

Before considering a change done, run `pnpm typecheck && pnpm generate && pnpm validate`. That is exactly what CI runs. There is no linter or test suite yet.

## How the site works

- **Content is JSON, not a CMS.** All portfolio content lives in `data/projects.json`, `data/jobs.json`, and `data/tags.json`. Shapes are defined in `types.d.ts` (global ambient types).
- **The Pinia store (`store/index.ts`) serves the data**: it reverses `projects.json`, so **append new projects to the END of the array** and they display first. Getters: `featuredProjects`, `featuredTags`, `getProject`, `getProjectsForJob`, `getProjectsTagged`, `getTag`.
- **Projects and tags are linked by slug.** `project.tags` holds tag slugs, and `project.job` holds a job slug (or `null`). A tag slug that doesn't exist in `tags.json` is silently dropped from the page.
- **Descriptions are HTML strings** rendered with `v-html`. Keep markup valid, because `pnpm validate` will fail on broken HTML.
- **Pages:** `/`, `/projects/`, `/projects/[slug]/`, `/tags/`, `/tags/[slug]/`, `/resume/`.
- **SEO meta:** use the `usePageMeta({ title, description, image })` composable in each page. It sets OG tags and a canonical URL.
- **Dates:** `$getDisplayDate()` (from `plugins/dates.ts`) formats `YYYY-MM-DD` as "Month YYYY" and a bare `YYYY` as the year.

## Images

- **File names follow a convention**, and `composables/useProjectImage.ts` only renders images that exist. Which files exist comes from `#build/image-manifest`, a list that `modules/image-manifest.ts` builds from `public/images` at build time.
- **Don't import or glob images from `public/`.** `import.meta.glob` makes Vite copy every match into `_nuxt/`, which duplicates the whole image library in the deploy.
  - Full screenshot: `public/images/{slug}.png`, or `public/images/{slug}-{version}.png` for a project version.
  - Thumbnail: `public/images/thumb/{slug}.gif`, or `{slug}-{version}.gif`.
- A missing image is not an error. The thumbnail simply won't render, so double-check file names.

## Routing and URLs

- **All URLs end with a trailing slash.** `NuxtLink` appends it via `experimental.defaults.nuxtLink.trailingSlash: 'append'`, and canonical URLs always include it. Write hard-coded links with the trailing slash too (e.g. `/tags/${slug}/`).
- The static site is prerendered by crawling from `/` (`nitro.prerender`). **A page that nothing links to won't be generated.**

## Deployment

- `.github/workflows/pages.yml` deploys on every push to `main` (or a manual run) using GitHub's official Pages actions (`upload-pages-artifact` → `deploy-pages`). It reuses `build-and-validate.yml`, which runs typecheck, generate and validate.
- PRs run the same checks via `ci.yml`.
- The repo's Pages source is "GitHub Actions"; there is no `gh-pages` branch deploy. The custom domain (`broox.dev`) is set in the repo's Pages settings. `public/CNAME` is kept as a record of it but is not what configures the domain.
- Dependabot (`.github/dependabot.yml`) opens weekly grouped PRs for npm packages and GitHub Actions.
