export interface ProjectVersion {
  version: string
  description: string
  createdAt: string
}

export interface Project {
  slug: string
  title: string
  description: string
  featured: number
  updatedAt: string
  url: string | null
  job: string | null
  tags: string[]
  versions: ProjectVersion[]
}

export interface Job {
  slug: string
  position: string
  company: string
  location: string
  timespan: string
  tasks: string[]
}

export interface Tag {
  slug: string
  name: string
  description: string | null
  featured?: boolean
}

export interface TagWithMetadata extends Tag {
  projectCount: number
  fontSize: number
}
