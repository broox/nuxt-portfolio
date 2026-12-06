import { images, thumbnails } from '#build/image-manifest'

export const getProjectImage = (project: Project, version?: ProjectVersion) => {
  const name = version ? `${project.slug}-${version.version}` : project.slug
  return {
    image: images.has(`${name}.png`) ? `/images/${name}.png` : undefined,
    thumbnail: thumbnails.has(`${name}.gif`) ? `/images/thumb/${name}.gif` : undefined,
  }
}
