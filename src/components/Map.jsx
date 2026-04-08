import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { brand, mapCoords } from '../data/content'
import { useGsapReveal } from '../hooks/useGsapReveal'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  requestType: '',
  message: '',
}

export function Map() {
  const sectionRef = useRef(null)
  const mapRef = useRef(null)
  const [formData, setFormData] = useState(initialForm)
  const [submitState, setSubmitState] = useState('idle')
  const [shakeFields, setShakeFields] = useState({})

  useGsapReveal(sectionRef, { y: 28, duration: 0.8, stagger: 0.1 })

  useEffect(() => {
    if (!mapRef.current) {
      return undefined
    }

    const map = L.map(mapRef.current, {
      center: [mapCoords.lat, mapCoords.lng],
      zoom: mapCoords.zoom,
      zoomControl: false,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)

    const markerHtml = `<div class="map-marker-custom"><span>L</span></div>`
    const customIcon = L.divIcon({
      className: 'map-marker-wrapper',
      html: markerHtml,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    })

    L.marker([mapCoords.lat, mapCoords.lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(mapCoords.label)

    requestAnimationFrame(() => {
      map.invalidateSize()
    })

    return () => {
      map.remove()
    }
  }, [])

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setShakeFields((prev) => ({ ...prev, [name]: false }))
  }

  const onSubmit = (event) => {
    event.preventDefault()

    const requiredFields = ['fullName', 'email', 'phone', 'requestType', 'message']
    const invalid = requiredFields.filter((field) => !String(formData[field]).trim())

    if (invalid.length > 0) {
      const next = {}
      invalid.forEach((field) => {
        next[field] = true
      })
      setShakeFields(next)
      return
    }

    setSubmitState('loading')
    console.log('Richiesta contatto inviata:', formData)

    window.setTimeout(() => {
      setSubmitState('success')
    }, 1100)

    window.setTimeout(() => {
      setSubmitState('idle')
      setFormData(initialForm)
    }, 2600)
  }

  return (
    <section ref={sectionRef} id="contatti" className="py-20 md:py-24">
      <div className="container-x grid gap-8 md:grid-cols-2">
        <div data-reveal className="rounded-[12px] border border-(--border) bg-(--surface) p-6 md:p-8">
          <h2 className="font-['Zodiak'] text-[clamp(1.8rem,2.5vw,3rem)] leading-[1.05] text-(--text)">
            Parliamo del tuo immobile
          </h2>
          <p className="mt-3 text-(--text-muted)">Compila il modulo o chiamaci direttamente.</p>
          <a
            href="https://www.immobiliare.it/agenzie-immobiliari/152025/lattuada/"
            target="_blank"
            rel="noreferrer"
            aria-label="Visita il profilo Immobiliare.it e scopri gli annunci"
            className="map-listings-cta mt-4 inline-flex"
          >
            Scopri i nostri annunci su Immobiliare.it
          </a>

          <form aria-label="Modulo contatti Immobiliare Lattuada" className="mt-7 grid gap-4" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={`field-floating ${shakeFields.fullName ? 'field-shake' : ''}`}>
                <input
                  type="text"
                  name="fullName"
                  placeholder=" "
                  value={formData.fullName}
                  onChange={onChange}
                  className="field-input"
                  aria-label="Nome e Cognome"
                />
                <span>Nome e Cognome</span>
              </label>
              <label className={`field-floating ${shakeFields.email ? 'field-shake' : ''}`}>
                <input
                  type="email"
                  name="email"
                  placeholder=" "
                  value={formData.email}
                  onChange={onChange}
                  className="field-input"
                  aria-label="Email"
                />
                <span>Email</span>
              </label>
            </div>

            <label className={`field-floating ${shakeFields.phone ? 'field-shake' : ''}`}>
              <input
                type="tel"
                name="phone"
                placeholder=" "
                value={formData.phone}
                onChange={onChange}
                className="field-input"
                aria-label="Telefono"
              />
              <span>Telefono</span>
            </label>

            <label className={`field-floating ${shakeFields.requestType ? 'field-shake' : ''} ${formData.requestType ? 'field-active' : ''}`}>
              <select
                name="requestType"
                value={formData.requestType}
                onChange={onChange}
                className="field-input"
                aria-label="Tipo richiesta"
              >
                <option value="">Tipo richiesta</option>
                <option value="Compravendita">Compravendita</option>
                <option value="Gestione patrimoniale">Gestione patrimoniale</option>
                <option value="Amministrazione condominiale">Amministrazione condominiale</option>
                <option value="Altro">Altro</option>
              </select>
            </label>

            <label className={`field-floating ${shakeFields.message ? 'field-shake' : ''}`}>
              <textarea
                name="message"
                rows={4}
                placeholder=" "
                value={formData.message}
                onChange={onChange}
                className="field-input resize-none"
                aria-label="Messaggio"
              />
              <span>Messaggio</span>
            </label>

            <button aria-label="Invia richiesta" type="submit" className="map-submit mt-2">
              {submitState === 'loading' && (
                <>
                  <span className="submit-spinner" />
                  <span>Invio in corso</span>
                </>
              )}
              {submitState === 'success' && <span>✓ Inviato</span>}
              {submitState === 'idle' && <span>Invia richiesta</span>}
            </button>
          </form>
        </div>

        <div data-reveal className="space-y-4">
          <div className="overflow-hidden rounded-[12px] border border-(--border)">
            <div ref={mapRef} className="min-h-[420px]" />
          </div>
          <div className="overflow-hidden rounded-[12px] border border-(--border)">
            <video
              className="h-[220px] w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Video stock di interni residenziali di pregio"
            >
              <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=4a368fb2f8be9ff3cd9089c9e984fe63c19e9ecd&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            </video>
          </div>
          <div className="rounded-[12px] border border-(--border) bg-(--surface) p-6 text-sm leading-relaxed text-(--text-muted)">
            <p>
              <span className="text-(--text)">Indirizzo:</span> {brand.address}
            </p>
            <p className="mt-2">
              <span className="text-(--text)">Telefono:</span> {brand.phone}
            </p>
            <p className="mt-2">
              <span className="text-(--text)">Email:</span> {brand.email}
            </p>
            <p className="mt-2">
              <span className="text-(--text)">Orari:</span> Lun-Ven 9:00-18:00 | Sab 9:00-12:30
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Map.propTypes = {}
