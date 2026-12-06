const truncate = (text: string, maxLength = 155) =>
  text.length > maxLength ? `${text.slice(0, maxLength)}…` : text

export const usePageMeta = ({ title, description, image }: {
  title: string
  description?: string | null
  image?: string
}) => {
  const path = useRoute().path
  const url = new URL(path.endsWith('/') ? path : `${path}/`, useSiteConfig().url).href
  const summary = description ? truncate(description) : undefined

  useSeoMeta({
    title,
    ogTitle: title,
    description: summary,
    ogDescription: summary,
    ogUrl: url,
    ogImage: image,
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
