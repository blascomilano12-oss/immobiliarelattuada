import { useEffect, useRef } from 'react'
import { stats } from '../data/content'
import { gsap, registerGsapPlugins, ScrollTrigger } from '../lib/gsap-config'
import { useGsapReveal } from '../hooks/useGsapReveal'

export function Stats() {
  const sectionRef = useRef(null)
  const counterRefs = useRef([])
  const lineRefs = useRef([])

  useGsapReveal(sectionRef, { y: 28, duration: 0.85, stagger: 0.1 })

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dur = reduced ? 0.01 : 2.2

    if (reduced) {
      counterRefs.current.forEach((el, index) => {
        if (!el) {
          return
        }
        el.innerText = String(stats[index].number)
      })
      return undefined
    }

    registerGsapPlugins()

    const ctx = gsap.context(() => {
      counterRefs.current.forEach((el, index) => {
        if (!el) {
          return
        }

        const targetNumber = stats[index].number
        const startNumber = targetNumber === 1993 ? 1980 : 0
        el.innerText = String(startNumber)

        gsap.fromTo(
          el,
          { innerText: startNumber },
          {
            innerText: targetNumber,
            duration: dur,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
            },
          },
        )
      })

      lineRefs.current.forEach((line) => {
        if (!line) {
          return
        }

        const lineLength = line.getTotalLength()
        gsap.set(line, {
          strokeDasharray: lineLength,
          strokeDashoffset: lineLength,
        })
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 82%',
          },
        })
      })

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="bg-(--surface) py-[100px]">
      <div data-reveal className="container-x grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={item.label}
            className={`px-6 py-8 text-center ${
              index % 2 === 0 ? 'md:border-r md:border-[rgba(201,169,110,0.26)] lg:border-r' : ''
            } ${index < 3 ? 'lg:border-r lg:border-[rgba(201,169,110,0.26)]' : ''}`}
          >
            <svg
              viewBox="0 0 120 10"
              className="mx-auto mb-5 h-[10px] w-[110px]"
              aria-hidden="true"
            >
              <path
                ref={(el) => {
                  lineRefs.current[index] = el
                }}
                d="M5 5 H115"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.2"
                opacity="0.4"
              />
            </svg>

            <p className="font-['Zodiak'] text-[clamp(3.5rem,5vw,6rem)] leading-[0.92] text-(--text)">
              <span
                ref={(el) => {
                  counterRefs.current[index] = el
                }}
              >
                0
              </span>
              <span className="text-(--accent)">{item.suffix}</span>
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-(--text-muted)">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Stats.propTypes = {}
