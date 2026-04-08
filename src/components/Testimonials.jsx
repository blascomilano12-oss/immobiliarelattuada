import { Star } from 'lucide-react'
import { testimonials } from '../data/content'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { useRef } from 'react'

export function Testimonials() {
  const sectionRef = useRef(null)
  useGsapReveal(sectionRef, { y: 24, duration: 0.8, stagger: 0.08 })

  const firstRow = testimonials.slice(0, 3)
  const secondRow = testimonials.slice(3)

  return (
    <section ref={sectionRef} className="py-20 md:py-24">
      <div className="container-x overflow-hidden">
        <h2 data-reveal className="text-center font-['Zodiak'] text-[clamp(2rem,3vw,4rem)] text-(--text)">
          Cosa dicono di noi
        </h2>

        <div data-reveal className="mt-10 space-y-4">
          <div className="marquee-row">
            <div className="marquee-track marquee-left">
              {[...firstRow, ...firstRow].map((item, index) => (
                <article key={`${item.name}-a-${index}`} className="testimonial-card">
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-[#12110f]" style={{ backgroundColor: item.color }}>
                      {item.initials}
                    </div>
                    <div className="flex items-center gap-1 text-(--accent)">
                      {Array.from({ length: item.rating }).map((_, starIndex) => (
                        <Star key={starIndex} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium text-(--text)">{item.name}</p>
                  <p className="text-sm text-(--text-muted)">{item.role}</p>
                  <p className="mt-4 text-sm italic leading-relaxed text-(--text-muted)">"{item.text}"</p>
                </article>
              ))}
            </div>
          </div>

          <div className="marquee-row">
            <div className="marquee-track marquee-right">
              {[...secondRow, ...secondRow].map((item, index) => (
                <article key={`${item.name}-b-${index}`} className="testimonial-card">
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-[#12110f]" style={{ backgroundColor: item.color }}>
                      {item.initials}
                    </div>
                    <div className="flex items-center gap-1 text-(--accent)">
                      {Array.from({ length: item.rating }).map((_, starIndex) => (
                        <Star key={starIndex} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium text-(--text)">{item.name}</p>
                  <p className="text-sm text-(--text-muted)">{item.role}</p>
                  <p className="mt-4 text-sm italic leading-relaxed text-(--text-muted)">"{item.text}"</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Testimonials.propTypes = {}
