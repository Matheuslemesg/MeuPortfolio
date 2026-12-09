import { onMounted, onUnmounted, type Ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapContext(
  scope: Ref<HTMLElement | null>,
  setup: (context: gsap.Context, element: HTMLElement) => void,
) {
  let mm: gsap.MatchMedia | null = null

  onMounted(() => {
    const el = scope.value
    if (!el) return

    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context((self) => {
        setup(self, el)
      }, el)

      return () => {
        ctx.revert()
      }
    })
  })

  onUnmounted(() => {
    mm?.revert()
    mm = null
  })
}
