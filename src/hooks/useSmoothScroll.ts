import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Expose lenis for anchor scroll
    ;(window as unknown as Record<string, unknown>).__lenis = lenis

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])
}

export function scrollToSection(id: string) {
  const lenis = (window as unknown as Record<string, unknown>).__lenis as Lenis | undefined
  const el = document.getElementById(id)
  if (lenis && el) {
    lenis.scrollTo(el, { offset: -80 })
  }
}
