import { useEffect } from 'react'
import { gsap, registerGsapPlugins, ScrollTrigger } from '../lib/gsap-config'

export function useGsapReveal(scopeRef, options = {}) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!scopeRef.current) {
      return undefined
    }

    registerGsapPlugins()
    const dur = reduced ? 0.01 : (options.duration ?? 0.9)

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray('[data-reveal]')

      gsap.fromTo(
        elements,
        { opacity: 0, y: options.y ?? 36 },
        {
          opacity: 1,
          y: 0,
          duration: dur,
          stagger: options.stagger ?? 0.08,
          ease: 'power3.out',
          onStart: () => {
            elements.forEach((el) => {
              el.style.willChange = 'transform, opacity'
            })
          },
          onComplete: () => {
            elements.forEach((el) => {
              el.style.willChange = 'auto'
            })
          },
          onInterrupt: () => {
            elements.forEach((el) => {
              el.style.willChange = 'auto'
            })
          },
          scrollTrigger: {
            trigger: scopeRef.current,
            start: options.start ?? 'top 78%',
            once: true,
          },
        },
      )

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, scopeRef)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [options.duration, options.stagger, options.start, options.y, scopeRef])
}
