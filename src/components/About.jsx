import { useEffect, useRef } from 'react'
import { gsap, registerGsapPlugins, ScrollTrigger } from '../lib/gsap-config'

export function About() {
  const sectionRef = useRef(null)
  const imageRevealRef = useRef(null)
  const textColRef = useRef(null)
  const textItemsRef = useRef([])
  const timelineLineRef = useRef(null)
  const timelinePointsRef = useRef([])

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dur = reduced ? 0.01 : 1.05
    registerGsapPlugins()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(imageRevealRef.current, { clipPath: 'inset(0 0 0% 0)' })
        gsap.set(textItemsRef.current, { opacity: 1, y: 0 })
        gsap.set(timelinePointsRef.current, { opacity: 1, scale: 1 })
        return
      }

      gsap.fromTo(
        imageRevealRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: dur,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRevealRef.current,
            start: 'top 70%',
          },
        },
      )

      gsap.fromTo(
        textItemsRef.current,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.01 : 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textColRef.current,
            start: 'top 72%',
          },
        },
      )

      gsap.to(textColRef.current, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      const timelineLength = timelineLineRef.current.getTotalLength()
      gsap.set(timelineLineRef.current, {
        strokeDasharray: timelineLength,
        strokeDashoffset: timelineLength,
      })

      gsap.to(timelineLineRef.current, {
        strokeDashoffset: 0,
        duration: reduced ? 0.01 : 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: timelineLineRef.current,
          start: 'top 82%',
        },
      })

      gsap.fromTo(
        timelinePointsRef.current,
        { opacity: 0, scale: 0.65 },
        {
          opacity: 1,
          scale: 1,
          duration: reduced ? 0.01 : 0.45,
          stagger: 0.12,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: timelineLineRef.current,
            start: 'top 82%',
          },
        },
      )

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section id="about" ref={sectionRef} className="bg-(--bg) py-20 md:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-14">
        <div className="overflow-hidden rounded-[12px] border border-(--border)">
          <div
            ref={imageRevealRef}
            className="relative min-h-[420px] bg-(--surface)"
          >
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
              alt="Esterno di un edificio residenziale moderno"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="about-photo-overlay">Foto Studio</div>
          </div>
        </div>

        <div ref={textColRef}>
          <p
            ref={(el) => {
              textItemsRef.current[0] = el
            }}
            className="text-xs uppercase tracking-[0.24em] text-(--accent)"
          >
            LA NOSTRA STORIA
          </p>
          <h2
            ref={(el) => {
              textItemsRef.current[1] = el
            }}
            className="mt-3 font-['Zodiak'] text-[clamp(2rem,3.5vw,4rem)] leading-[1.02] text-(--text)"
          >
            Trent&apos;anni al servizio del territorio
          </h2>
          <p
            ref={(el) => {
              textItemsRef.current[2] = el
            }}
            className="mt-6 max-w-xl text-[clamp(1rem,1.2vw,1.1rem)] leading-relaxed text-(--text-muted)"
          >
            Fondata nel 1993 da Simone Lattuada nel cuore di Milano, Immobiliare Lattuada e&apos; cresciuta
            fino a diventare punto di riferimento della zona di Settimo Milanese, portando con se&apos;
            l&apos;esperienza di un decennio di attivita&apos; nel capoluogo lombardo.
          </p>
          <p
            ref={(el) => {
              textItemsRef.current[3] = el
            }}
            className="mt-5 max-w-xl text-[clamp(1rem,1.2vw,1.1rem)] leading-relaxed text-(--text-muted)"
          >
            Associati FIMAA, garantiamo standard professionali elevati, trasparenza totale nelle trattative
            e una presenza costante accanto ai nostri clienti — privati, imprenditori e condomini.
          </p>
          <div
            ref={(el) => {
              textItemsRef.current[4] = el
            }}
            className="mt-6 inline-flex rounded-[10px] border border-(--accent) px-4 py-2 text-sm font-medium tracking-[0.12em] text-(--accent)"
          >
            FIMAA
          </div>

          <div
            ref={(el) => {
              textItemsRef.current[5] = el
            }}
            className="mt-8"
          >
            <svg viewBox="0 0 600 44" className="h-11 w-full" aria-hidden="true">
              <path
                ref={timelineLineRef}
                d="M20 22 H580"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.2"
                opacity="0.4"
              />
              {[20, 300, 580].map((x, index) => (
                <circle
                  key={x}
                  ref={(el) => {
                    timelinePointsRef.current[index] = el
                  }}
                  cx={x}
                  cy="22"
                  r="5"
                  fill="var(--accent)"
                />
              ))}
            </svg>
            <div className="mt-3 grid grid-cols-3 text-[clamp(0.72rem,0.88vw,0.82rem)] uppercase tracking-widest text-(--text-muted)">
              <p>1993 Milano</p>
              <p className="text-center">2000s Settimo Milanese</p>
              <p className="text-right">Oggi</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// About.propTypes = {}
