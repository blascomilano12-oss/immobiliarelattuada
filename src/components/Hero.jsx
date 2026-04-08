import { useEffect, useRef } from 'react'
import { brand } from '../data/content'
import { gsap, registerGsapPlugins, ScrollTrigger, SplitText } from '../lib/gsap-config'

export function Hero() {
  const sectionRef = useRef(null)
  const badgeRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctasRef = useRef(null)
  const microRef = useRef(null)
  const titleWrapRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dur = reduced ? 0.01 : 0.9
    registerGsapPlugins()

    let headlineSplit
    let subtitleSplit

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          [badgeRef.current, titleRef.current, subtitleRef.current, ctasRef.current, microRef.current],
          { opacity: 1, y: 0 },
        )
        return
      }

      headlineSplit = new SplitText(titleRef.current, { type: 'chars' })
      subtitleSplit = new SplitText(subtitleRef.current, { type: 'words' })

      gsap.set(headlineSplit.chars, {
        opacity: 0,
        y: 70,
        rotateX: -90,
        transformOrigin: '50% 50% -40',
      })
      gsap.set(subtitleSplit.words, { opacity: 0, y: 20 })
      headlineSplit.chars.forEach((char) => {
        char.style.willChange = 'transform, opacity'
      })
      subtitleSplit.words.forEach((word) => {
        word.style.willChange = 'transform, opacity'
      })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.55, delay: 0.1 },
      )
        .to(
          headlineSplit.chars,
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: dur,
            stagger: 0.018,
          },
          '-=0.05',
        )
        .to(
          subtitleSplit.words,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.04,
          },
          '>-0.3',
        )
        .fromTo(
          ctasRef.current?.children ?? [],
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          '>-0.2',
        )
        .fromTo(
          microRef.current?.children ?? [],
          { opacity: 0 },
          { opacity: 1, duration: 0.4, stagger: 0.08 },
          '>-0.1',
        )

      gsap.to(titleWrapRef.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      tl.eventCallback('onComplete', () => {
        headlineSplit.chars.forEach((char) => {
          char.style.willChange = 'auto'
        })
        subtitleSplit.words.forEach((word) => {
          word.style.willChange = 'auto'
        })
      })

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, sectionRef)

    return () => {
      if (headlineSplit) {
        headlineSplit.revert()
      }
      if (subtitleSplit) {
        subtitleSplit.revert()
      }
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <section ref={sectionRef} className="hero-cinematic relative min-h-svh overflow-hidden bg-(--bg)">
      <div className="hero-mesh pointer-events-none absolute inset-0" />
      <div className="container-x relative z-10 flex min-h-svh flex-col items-center justify-center py-32 text-center">
        <p
          ref={badgeRef}
          className="mb-7 rounded-full border border-(--border) px-4 py-2 text-[clamp(0.76rem,1vw,0.88rem)] uppercase tracking-[0.16em] text-(--accent)"
        >
          Dal {brand.since} · Settimo Milanese
        </p>

        <div ref={titleWrapRef}>
          <h1
            ref={titleRef}
            className="mx-auto max-w-6xl text-[clamp(3.5rem,6vw,8rem)] leading-[0.9] text-(--text)"
          >
            Trent&apos;anni di fiducia. Una casa di <span className="text-(--accent)">valore</span>.
          </h1>
        </div>

        <p
          ref={subtitleRef}
          className="mt-8 max-w-3xl text-[clamp(1rem,1.35vw,1.28rem)] leading-relaxed text-(--text-muted)"
        >
          {brand.description}
        </p>

        <div ref={ctasRef} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a aria-label="Scopri i servizi" href="#servizi" className="nav-cta px-7 py-3 text-[clamp(0.9rem,1.1vw,1rem)]">
            Scopri i servizi
          </a>
          <a
            aria-label="Contattaci"
            href="#contatti"
            className="rounded-[10px] bg-(--accent) px-7 py-3 text-[clamp(0.9rem,1.1vw,1rem)] font-medium text-[#12110f] transition-opacity duration-300 hover:opacity-85"
          >
            Contattaci
          </a>
        </div>

        <div
          ref={microRef}
          className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[clamp(0.75rem,0.95vw,0.86rem)] uppercase tracking-[0.12em] text-(--text-muted)"
        >
          <p>30+ Anni</p>
          <span className="opacity-45">|</span>
          <p>500+ Immobili</p>
          <span className="opacity-45">|</span>
          <p>FIMAA</p>
        </div>

        <div className="hero-scroll-indicator absolute bottom-8 right-3 hidden items-center gap-2 md:flex">
          <div className="hero-scroll-ring">
            <span className="hero-scroll-dot" />
          </div>
          <p className="hero-scroll-label">Scorri</p>
        </div>
      </div>
    </section>
  )
}

// Hero.propTypes = {}
