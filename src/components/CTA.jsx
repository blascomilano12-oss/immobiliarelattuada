import { useEffect, useRef } from 'react'
import { brand } from '../data/content'
import { gsap, registerGsapPlugins, ScrollTrigger, SplitText } from '../lib/gsap-config'

export function CTA() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctasRef = useRef(null)
  const labelRef = useRef(null)
  const metaRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dur = reduced ? 0.01 : 0.85
    registerGsapPlugins()
    let titleSplit

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([labelRef.current, titleRef.current, subtitleRef.current, ctasRef.current, metaRef.current], {
          opacity: 1,
          y: 0,
          scale: 1,
        })
        return
      }

      titleSplit = new SplitText(titleRef.current, { type: 'chars' })

      gsap.set(titleSplit.chars, { y: 60, opacity: 0 })
      gsap.set([subtitleRef.current, metaRef.current], { opacity: 0 })
      gsap.set(ctasRef.current?.children ?? [], { opacity: 0, scale: 0.9 })
      titleSplit.chars.forEach((char) => {
        char.style.willChange = 'transform, opacity'
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      })

      tl.fromTo(labelRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' })
        .to(
          titleSplit.chars,
          {
            y: 0,
            opacity: 1,
            duration: dur,
            stagger: 0.015,
            ease: 'power3.out',
          },
          '-=0.05',
        )
        .to(subtitleRef.current, { opacity: 1, duration: 0.55, delay: 0.6, ease: 'power2.out' }, '-=0.2')
        .to(
          ctasRef.current?.children ?? [],
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.09, delay: 0.9, ease: 'power3.out' },
          '-=0.2',
        )
        .to(metaRef.current, { opacity: 1, duration: 0.45, ease: 'power2.out' }, '-=0.1')

      tl.eventCallback('onComplete', () => {
        titleSplit.chars.forEach((char) => {
          char.style.willChange = 'auto'
        })
      })

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, sectionRef)

    return () => {
      if (titleSplit) {
        titleSplit.revert()
      }
      ctx.revert()
    }
  }, [])

  return (
    <section id="cta-finale" ref={sectionRef} className="cta-finale relative min-h-svh overflow-hidden bg-[#0d0c0a]">
      <div className="cta-mesh pointer-events-none absolute inset-0" />
      <div className="container-x relative z-10 flex min-h-svh flex-col items-center justify-center py-24 text-center">
        <p ref={labelRef} className="text-xs uppercase tracking-widest text-(--accent)">
          Inizia ora
        </p>
        <h2
          ref={titleRef}
          className="mt-5 max-w-6xl font-['Zodiak'] text-[clamp(2.5rem,5vw,7rem)] leading-[0.92] text-(--text)"
        >
          Affida il tuo immobile a chi ne conosce il valore.
        </h2>
        <p ref={subtitleRef} className="mt-8 max-w-2xl text-[clamp(1rem,1.25vw,1.2rem)] text-(--text-muted)">
          30 anni di esperienza. Trasparenza totale. Reperibilita&apos; continua.
        </p>

        <div ref={ctasRef} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            aria-label="Contattaci ora"
            href="#contatti"
            className="rounded-[10px] bg-(--accent) px-7 py-3 text-[clamp(0.9rem,1.1vw,1rem)] font-medium text-[#0f0e0c] transition-transform duration-300 hover:scale-[1.03]"
          >
            Contattaci ora
          </a>
          <a aria-label="Scopri i servizi" href="#servizi" className="nav-cta px-7 py-3 text-[clamp(0.9rem,1.1vw,1rem)]">
            Scopri i servizi
          </a>
        </div>

        <p ref={metaRef} className="mt-14 text-xs uppercase tracking-widest text-(--text-muted)">
          Associato FIMAA · Settimo Milanese · dal {brand.since}
        </p>
      </div>
    </section>
  )
}

// CTA.propTypes = {}
