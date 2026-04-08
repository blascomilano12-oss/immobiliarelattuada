import { useEffect } from 'react'
import Lenis from 'lenis'
import { registerGsapPlugins, ScrollTrigger } from '../lib/gsap-config'

export function useLenis() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      return undefined
    }

    registerGsapPlugins()

    const lenis = new Lenis({
      lerp: 0.08,
    })

    let rafId = 0

    const onFrame = (time) => {
      lenis.raf(time)
      ScrollTrigger.update()
      rafId = requestAnimationFrame(onFrame)
    }

    rafId = requestAnimationFrame(onFrame)

    lenis.on('scroll', ScrollTrigger.update)
    ScrollTrigger.refresh()

    return () => {
      cancelAnimationFrame(rafId)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
    }
  }, [])
}
