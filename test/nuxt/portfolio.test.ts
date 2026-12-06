import { describe, expect, it } from 'vitest'
import projectsData from '~~/data/projects.json'

describe('portfolio data', () => {
  it('lists the newest project first without changing the source data', () => {
    expect(getProjects()[0]).toEqual(projectsData.at(-1))
    expect(projectsData[0]?.slug).toBe(getProjects().at(-1)?.slug)
  })

  it('has unique project slugs', () => {
    const slugs = getProjects().map(project => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('links every project only to tags and jobs that exist', () => {
    for (const project of getProjects()) {
      for (const tag of project.tags) expect(getTag(tag), `${project.slug} → tag ${tag}`).toBeDefined()
      if (project.job) expect(getJobs().map(job => job.slug), project.slug).toContain(project.job)
    }
  })

  it('finds projects and tags by slug', () => {
    expect(getProject('derek-broox-com')?.title).toBe('derek.broox.com')
    expect(getProject('does-not-exist')).toBeUndefined()
    expect(getTag('typescript')?.name).toBeDefined()
    expect(getTag('does-not-exist')).toBeUndefined()
  })

  it('filters projects', () => {
    const featured = getFeaturedProjects()
    const tagged = getProjectsTagged('typescript')
    const job = getJobs().find(job => getProjectsForJob(job.slug).length)!
    const forJob = getProjectsForJob(job.slug)

    expect(featured.length).toBeGreaterThan(0)
    expect(featured.every(project => project.featured)).toBe(true)
    expect(tagged.length).toBeGreaterThan(0)
    expect(tagged.every(project => project.tags.includes('typescript'))).toBe(true)
    expect(forJob.length).toBeGreaterThan(0)
    expect(forJob.every(project => project.job === job.slug)).toBe(true)
  })
})
