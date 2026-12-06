interface LightboxImage {
  src: string
  alt: string
  origin: HTMLElement
}

const image = shallowRef<LightboxImage | null>(null)
const dialog = shallowRef<HTMLDialogElement | null>(null)

const transition = async (update: () => Promise<void>) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return update()
  }
  await document.startViewTransition(update).finished
}

// The thumbnail and the full-size image share one view-transition-name,
// so the browser animates the thumbnail into the dialog and back.
const setOrigin = (element: HTMLElement | undefined, named: boolean) => {
  if (element) element.style.viewTransitionName = named ? 'lightbox' : ''
}

const open = async (src: string, alt: string, origin: HTMLElement) => {
  const preload = new Image()
  preload.src = src
  await preload.decode().catch(() => {})

  setOrigin(origin, true)
  await transition(async () => {
    setOrigin(origin, false)
    image.value = { src, alt, origin }
    await nextTick()
    dialog.value?.showModal()
  })
}

const close = async () => {
  const origin = image.value?.origin
  await transition(async () => {
    dialog.value?.close()
    image.value = null
    setOrigin(origin, true)
  })
  setOrigin(origin, false)
}

export const useLightbox = () => ({ image: readonly(image), dialog, open, close })
