import jobsData from '~~/data/jobs.json'
import projectsData from '~~/data/projects.json'
import tagsData from '~~/data/tags.json'

const jobs: readonly Job[] = jobsData satisfies Job[]
const tags: readonly Tag[] = tagsData satisfies Tag[]
// projects.json is in ascending order. Show the newest project first.
const projects: readonly Project[] = [...(projectsData satisfies Project[])].reverse()

export const getJobs = () => jobs
export const getProjects = () => projects
export const getFeaturedProjects = () => projects.filter(project => project.featured)
export const getProject = (slug: string) => projects.find(project => project.slug === slug)
export const getProjectsForJob = (slug: string) => projects.filter(project => project.job === slug)
export const getProjectsTagged = (slug: string) => projects.filter(project => project.tags.includes(slug))
export const getTags = () => tags
export const getTag = (slug: string) => tags.find(tag => tag.slug === slug)
