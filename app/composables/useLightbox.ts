export const useLightbox = () => useState<{ src: string, alt: string } | null>('lightbox', () => null)
