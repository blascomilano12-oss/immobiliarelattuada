// src/data/content.js
// Tutti i contenuti di Immobiliare Lattuada — modifica qui per aggiornare il sito

export const brand = {
  name: 'Immobiliare Lattuada',
  nameShort: 'Lattuada',
  tagline: 'Dal 1993, il tuo patrimonio in mani esperte',
  taglineHero: "Trent'anni di fiducia.\nUna casa di valore.",
  description:
    'Agenzia immobiliare fondata nel 1993 a Milano da Simone Lattuada. Oggi punto di riferimento a Settimo Milanese per compravendita, gestione patrimoniale e amministrazione condominiale.',
  since: 1993,
  owner: 'Simone Lattuada',
  address: 'Via Panzeri, 12 — Settimo Milanese (MI)',
  phone: '+39 02 XXXXXXX',
  email: 'info@immobiliarelattuada.it',
  piva: 'IT XXXXXXXXXX',
  fimaa: true,
}

export const stats = [
  { number: 30, suffix: '+', label: 'Anni di esperienza' },
  { number: 1993, suffix: '', label: 'Anno di fondazione' },
  { number: 500, suffix: '+', label: 'Immobili gestiti' },
  { number: 98, suffix: '%', label: 'Clienti soddisfatti' },
]

export const services = [
  {
    id: 'compravendita',
    icon: 'home',
    title: 'Compravendita',
    subtitle: 'Civile & Industriale',
    description:
      "Intermediazione professionale per immobili residenziali, commerciali e industriali. Valutazioni accurate e supporto completo in ogni fase della trattativa.",
    features: ['Valutazione gratuita', 'Trattativa assistita', 'Pratiche burocratiche', 'Rogito notarile'],
  },
  {
    id: 'gestione',
    icon: 'building-2',
    title: 'Gestione Patrimoniale',
    subtitle: 'Il tuo asset, il nostro impegno',
    description:
      "Gestione professionale del tuo patrimonio immobiliare: locazioni, manutenzione, rendicontazione trasparente e massimizzazione del rendimento.",
    features: ['Gestione affitti', 'Manutenzione ordinaria', 'Rendiconti mensili', 'Ottimizzazione rendita'],
  },
  {
    id: 'condominio',
    icon: 'layers',
    title: 'Amministrazione Condominiale',
    subtitle: 'Punto di riferimento locale',
    description:
      "Amministrazione condominiale completa con reperibilità continua, anche nei festivi. Collaboriamo con professionisti legali, tecnici e contabili per garantire conformità normativa.",
    features: ['Assemblee condominiali', 'Gestione spese comuni', 'Reperibilità festivi', 'Consulenza legale'],
  },
  {
    id: 'consulenza',
    icon: 'file-text',
    title: 'Consulenze & Contabilità',
    subtitle: 'Competenza a 360°',
    description:
      "Revisioni contabili, consulenze tra privati e supporto nella risoluzione di controversie condominiali. Aggiornamento costante su normative legali e di sicurezza.",
    features: ['Revisioni contabili', 'Consulenze private', 'Controversie condominiali', 'Normative aggiornate'],
  },
]

export const testimonials = [
  {
    name: 'Marco Bellini',
    role: 'Proprietario di appartamento',
    text: 'Affidabilità e professionalità assoluta. Simone ha gestito la vendita del mio immobile con precisione e trasparenza in ogni fase.',
    rating: 5,
    initials: 'MB',
    color: '#c9a96e',
  },
  {
    name: 'Lucia Ferrario',
    role: 'Amministratrice di condominio',
    text: "Da anni ci affidiamo a Lattuada per l'amministrazione del nostro condominio. Sempre reperibili, sempre puntuali nelle rendicontazioni.",
    rating: 5,
    initials: 'LF',
    color: '#8b7355',
  },
  {
    name: 'Giuseppe Manzoni',
    role: 'Imprenditore',
    text: 'Ho acquistato un capannone industriale tramite la loro mediazione. Processo impeccabile, zero sorprese. Li consiglio senza riserve.',
    rating: 5,
    initials: 'GM',
    color: '#c9a96e',
  },
  {
    name: 'Carla Rossi',
    role: 'Residente a Settimo Milanese',
    text: 'Professionisti seri e competenti. Hanno risolto una controversia condominiale in modo rapido e discreto. Punto di riferimento del territorio.',
    rating: 5,
    initials: 'CR',
    color: '#9a9690',
  },
  {
    name: 'Andrea Canova',
    role: 'Investitore immobiliare',
    text: 'La gestione del mio portfolio di appartamenti è in mani sicure. Rendiconti chiari, comunicazione costante e rendita ottimizzata.',
    rating: 5,
    initials: 'AC',
    color: '#8b7355',
  },
  {
    name: 'Elena Brambilla',
    role: 'Acquirente prima casa',
    text: "Mi hanno accompagnato passo per passo nell'acquisto della mia prima casa. Pazienti, professionali e sempre disponibili.",
    rating: 5,
    initials: 'EB',
    color: '#c9a96e',
  },
]

export const navLinks = [
  { label: 'Chi siamo', href: '#about' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Immobili', href: '#immobili' },
  { label: 'Contatti', href: '#contatti' },
]

export const mapCoords = {
  lat: 45.4780,
  lng: 9.0230,
  zoom: 15,
  label: 'Immobiliare Lattuada — Via Panzeri 12, Settimo Milanese',
}
