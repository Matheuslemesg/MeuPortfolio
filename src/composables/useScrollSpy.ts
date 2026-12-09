import { onMounted, onUnmounted, ref } from 'vue'

export function useScrollSpy(sectionIds: string[], defaultId = 'inicio') {
  const activeSection = ref<string>(defaultId)
  let observer: IntersectionObserver | null = null

  function updateFromScroll(): void {
    const scrollMarker = window.scrollY + 140
    let current = defaultId

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (!el) continue
      if (el.offsetTop <= scrollMarker) {
        current = id
      }
    }

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
    if (nearBottom && sectionIds.length > 0) {
      current = sectionIds[sectionIds.length - 1]
    }

    activeSection.value = current
  }

  onMounted(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if ('IntersectionObserver' in window && elements.length > 0) {
      observer = new IntersectionObserver(
        () => {
          updateFromScroll()
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0, 0.25, 0.5],
        },
      )

      elements.forEach((el) => observer?.observe(el))
    }

    window.addEventListener('scroll', updateFromScroll, { passive: true })
    updateFromScroll()
  })

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
    window.removeEventListener('scroll', updateFromScroll)
  })

  return {
    activeSection,
  }
}
