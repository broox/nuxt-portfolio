import jobsData from '~~/data/jobs.json'
import projectsData from '~~/data/projects.json'
import tagsData from '~~/data/tags.json'

const jobs: readonly Job[] = jobsData satisfies Job[]
const tags: readonly Tag[] = tagsData satisfies Tag[]
// projects.json is in ascending order. Show the newest project first.
const projects: readonly Project[] = (projectsData satisfies Project[]).toReversed()

const getProject = (slug: string) => projects.find(project => project.slug === slug)
const getProjectsForJob = (slug: string) => projects.filter(project => project.job === slug)
const getProjectsTagged = (slug: string) => projects.filter(project => project.tags.includes(slug))
const getTag = (slug: string) => tags.find(tag => tag.slug === slug)

export const usePortfolio = () => ({
  jobs,
  projects,
  tags,
  featuredProjects: projects.filter(project => project.featured),
  featuredTags: tags.filter(tag => tag.featured),
  getProject,
  getProjectsForJob,
  getProjectsTagged,
  getTag,
})
