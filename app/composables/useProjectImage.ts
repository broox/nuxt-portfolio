import { images, thumbnails } from '#build/image-manifest'

/**
 * Composable for resolving project image paths
 *
 * @param project - The project object
 * @param version - Optional specific version to use for the image
 * @returns Object containing URLs and relative paths of images if they exist, or undefined otherwise
 */
export const useProjectImage = (project: Project, version?: ProjectVersion | null) => {
  const config = useRuntimeConfig()

  const imgPath = computed(() => {
    const path = version
      ? `${project.slug}-${version.version}.png`
      : `${project.slug}.png`
    return images.has(path) ? `/images/${path}` : undefined
  })

  const imgURL = computed(() => {
    return imgPath.value ? `${config.public.baseURL}${imgPath.value}` : undefined
  })

  const thumbnailPath = computed(() => {
    const path = version
      ? `${project.slug}-${version.version}.gif`
      : `${project.slug}.gif`
    return thumbnails.has(path) ? `/images/thumb/${path}` : undefined
  })

  const thumbnailURL = computed(() => {
    return thumbnailPath.value ? `${config.public.baseURL}${thumbnailPath.value}` : undefined
  })

  return {
    imgURL,
    imgPath,
    thumbnailURL,
    thumbnailPath
  }
}
