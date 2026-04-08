import { useRef } from 'react'
import { brand } from '../data/content'
import { useGsapReveal } from '../hooks/useGsapReveal'

export function Footer() {
  const footerRef = useRef(null)
  useGsapReveal(footerRef, { y: 28, duration: 0.85, stagger: 0.08, start: 'top 90%' })

  return (
    <footer ref={footerRef} className="bg-[#0a0908] px-6 py-14 md:py-16">
      <div className="mx-auto mb-10 h-px w-full max-w-6xl bg-linear-to-r from-transparent via-(--accent) to-transparent opacity-70" />
      <div data-reveal className="container-x grid gap-10 md:grid-cols-3 md:gap-8">
        <div>
          <div className="leading-none">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-(--accent)">Immobiliare</p>
            <p className="mt-1 font-['Zodiak'] text-[clamp(1.4rem,2.2vw,2rem)] text-(--text)">Lattuada</p>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-(--text-muted)">
            {brand.tagline}
          </p>
          <p className="mt-5 inline-flex rounded-[10px] border border-(--accent) px-3 py-1 text-xs uppercase tracking-widest text-(--accent)">
            FIMAA
          </p>
          <p className="mt-5 text-xs leading-relaxed text-(--text-muted)">
            © 2025 Immobiliare Lattuada Srl · P.IVA XXXXXXXXXX
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-(--accent)">Servizi</p>
          <ul className="mt-4 grid gap-2 text-sm text-(--text-muted)">
            {[
              'Compravendita',
              'Gestione Patrimoniale',
              'Amministrazione Condominiale',
              'Consulenze & Contabilità',
              'Locazioni',
            ].map((item) => (
              <li key={item}>
                <a aria-label={item} href="#servizi" className="footer-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-(--accent)">Contatti</p>
          <div className="mt-4 grid gap-2 text-sm leading-relaxed text-(--text-muted)">
            <p>{brand.address}</p>
            <p>{brand.phone}</p>
            <p>{brand.email}</p>
            <p>Orari: Lun-Ven 9:00-18:00 | Sab 9:00-12:30</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Footer.propTypes = {}
