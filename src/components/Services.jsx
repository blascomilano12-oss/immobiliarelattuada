import { useEffect, useRef } from 'react'
import { Building2, FileText, Home, Layers } from 'lucide-react'
import { services } from '../data/content'
import { gsap, registerGsapPlugins, ScrollTrigger, SplitText } from '../lib/gsap-config'

const iconMap = {
  home: Home,
  'building-2': Building2,
  layers: Layers,
  'file-text': FileText,
}

export function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dur = reduced ? 0.01 : 0.8
    registerGsapPlugins()

    const splitInstances = []

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.service-panel')

      if (reduced) {
        panels.forEach((panel) => {
          gsap.set(panel.querySelectorAll('[data-animate]'), {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
          })
        })
        return
      }

      panels.forEach((panel) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top top',
          pin: true,
          pinSpacing: false,
        })

        const bgNumber = panel.querySelector('[data-bg-number]')
        const iconWrap = panel.querySelector('[data-icon]')
        const title = panel.querySelector('[data-title]')
        const features = panel.querySelectorAll('[data-feature]')

        if (title) {
          const titleSplit = new SplitText(title, { type: 'words' })
          splitInstances.push(titleSplit)

          gsap.fromTo(
            titleSplit.words,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.06,
              duration: dur,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 62%',
              },
            },
          )
        }

        gsap.fromTo(
          bgNumber,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 0.04,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 72%',
            },
          },
        )

        gsap.fromTo(
          iconWrap,
          { scale: 0.7, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: dur,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: panel,
              start: 'top 70%',
            },
          },
        )

        gsap.fromTo(
          features,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.08,
            duration: reduced ? 0.01 : 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 66%',
            },
          },
        )
      })

      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }, sectionRef)

    return () => {
      splitInstances.forEach((instance) => instance.revert())
      ctx.revert()
    }
  }, [])

  return (
    <section id="servizi" ref={sectionRef}>
      {services.map((service, index) => {
        const Icon = iconMap[service.icon] ?? Home
        const panelNumber = String(index + 1).padStart(2, '0')
        const isEven = index % 2 === 0

        return (
          <article
            key={service.id}
            className={`service-panel relative flex min-h-svh items-center overflow-hidden ${
              isEven ? 'bg-(--bg)' : 'bg-[#0d0c0a]'
            }`}
          >
            <span
              data-bg-number
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-['Zodiak'] text-[30vw] leading-none text-white opacity-0"
            >
              {panelNumber}
            </span>

            <div
              className={`container-x relative z-10 flex w-full flex-col items-center gap-14 py-12 md:py-0 ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="w-full md:w-1/2">
                <div
                  data-icon
                  data-animate
                  className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-(--accent)/20 text-(--accent) md:mx-0"
                >
                  <Icon size={80} strokeWidth={1.3} />
                </div>
              </div>

              <div className="w-full md:w-1/2">
                <p
                  data-animate
                  className="text-sm font-medium uppercase tracking-[0.12em] text-(--accent)"
                >
                  {service.subtitle}
                </p>
                <h2
                  data-title
                  data-animate
                  className="mt-3 max-w-3xl font-['Zodiak'] text-[clamp(2.5rem,4vw,5rem)] leading-[0.95] text-(--text)"
                >
                  {service.title}
                </h2>
                <p
                  data-animate
                  className="mt-5 max-w-md text-[clamp(1rem,1.2vw,1.14rem)] leading-relaxed text-(--text-muted)"
                >
                  {service.description}
                </p>
                <ul className="mt-6 grid gap-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      data-feature
                      className="flex items-center gap-3 text-[clamp(0.95rem,1.05vw,1rem)] text-(--text)/85"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}

// Services.propTypes = {}
