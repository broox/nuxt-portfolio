import { images } from '#build/image-manifest'

export const getProjectImage = (project: Project, version?: ProjectVersion) => {
  const file = version ? `${project.slug}-${version.version}.png` : `${project.slug}.png`
  return images.has(file) ? `/images/${file}` : undefined
}
