import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import gsap from 'gsap'
import { navLinks } from '../data/content'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)
  const menuIconRef = useRef(null)
  const closeIconRef = useRef(null)
  const mobileLinksRef = useRef([])

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      gsap.set(panelRef.current, {
        autoAlpha: isOpen ? 1 : 0,
        display: isOpen ? 'block' : 'none',
      })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.to(menuIconRef.current, {
        autoAlpha: isOpen ? 0 : 1,
        rotate: isOpen ? -90 : 0,
        duration: 0.35,
        ease: 'power3.out',
      })

      gsap.to(closeIconRef.current, {
        autoAlpha: isOpen ? 1 : 0,
        rotate: isOpen ? 0 : 90,
        duration: 0.35,
        ease: 'power3.out',
      })

      if (isOpen) {
        gsap.set(panelRef.current, { display: 'block' })
        gsap.fromTo(
          panelRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.35, ease: 'power3.out' },
        )
        gsap.fromTo(
          mobileLinksRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          },
        )
      } else {
        gsap.to(panelRef.current, {
          autoAlpha: 0,
          duration: 0.25,
          ease: 'power3.out',
          onComplete: () => gsap.set(panelRef.current, { display: 'none' }),
        })
      }
    })

    return () => {
      ctx.revert()
    }
  }, [isOpen])

  return (
    <header
      className={`navbar-shell fixed inset-x-0 top-0 z-50 ${isScrolled ? 'navbar-scrolled' : ''}`}
    >
      <nav aria-label="Navigazione principale" className="container-x flex items-center justify-between py-7 md:py-6">
        <a aria-label="Vai all'inizio pagina" href="#" className="leading-none">
          <span className="block text-[clamp(0.68rem,0.95vw,0.76rem)] uppercase tracking-[0.18em] text-(--accent)">
            Immobiliare
          </span>
          <span className="font-['Zodiak'] text-[clamp(1.45rem,2.2vw,2rem)] font-bold leading-[0.95]">
            Lattuada
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a aria-label={item.label} href={item.href} className="nav-link text-[clamp(0.9rem,1.05vw,0.96rem)]">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <span className="rounded-full border border-(--border) px-3 py-1 text-[clamp(0.7rem,0.9vw,0.75rem)] uppercase tracking-[0.08em] text-(--text-muted)">
            Associato FIMAA
          </span>
          <a aria-label="Contattaci" href="#contatti" className="nav-cta">
            Contattaci
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'}
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-(--border) text-(--text) md:hidden"
        >
          <span ref={menuIconRef} className="absolute inset-0 flex items-center justify-center">
            <Menu size={20} />
          </span>
          <span ref={closeIconRef} className="absolute inset-0 flex items-center justify-center opacity-0">
            <X size={20} />
          </span>
        </button>
      </nav>

      <div
        ref={panelRef}
        className="fixed inset-0 hidden bg-[rgba(15,14,12,0.97)] px-8 pt-28 md:hidden"
      >
        <div className="grid gap-7">
          {navLinks.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              ref={(el) => {
                mobileLinksRef.current[index] = el
              }}
              onClick={() => setIsOpen(false)}
              className="text-[clamp(1.8rem,8vw,2.8rem)] font-['Zodiak'] leading-none text-(--text)"
            >
              {item.label}
            </a>
          ))}
          <a aria-label="Contattaci" href="#contatti" onClick={() => setIsOpen(false)} className="nav-cta mt-4 w-fit">
            Contattaci
          </a>
        </div>
      </div>
    </header>
  )
}

// Navbar.propTypes = {}
