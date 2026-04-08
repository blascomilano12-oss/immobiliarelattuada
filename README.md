# Immobiliare Lattuada — Sito Web Ufficiale

Sito web one-page premium per Immobiliare Lattuada, sviluppato con focus su performance, motion design e deploy rapido su Vercel.

## Stack

- React 18
- Vite 5
- TailwindCSS v4
- GSAP 3 (ScrollTrigger + SplitText)
- Lenis
- Leaflet.js

## Installazione e avvio locale

```bash
npm install
npm run dev
```

Build di produzione:

```bash
npm run build
```

## Personalizzazione contenuti

Per aggiornare testi, numeri, servizi, testimonianze e coordinate mappa, modifica:

- `src/data/content.js`

Tutto il sito legge i contenuti da questo file.

## Deploy su Vercel

1. Installa la CLI Vercel (se non presente):

```bash
npm i -g vercel
```

2. Esegui il deploy:

```bash
vercel --prod
```

Il progetto include già `vercel.json` con rewrite SPA verso `index.html`.

## Aggiornare i font

I font Fontshare sono caricati in:

- `index.html`

Aggiorna il link `https://api.fontshare.com/...` per cambiare famiglie/pesi.

## Struttura cartelle

```text
src/
  components/
    Navbar.jsx
    Hero.jsx
    Stats.jsx
    Services.jsx
    About.jsx
    Testimonials.jsx
    Map.jsx
    CTA.jsx
    Footer.jsx
    CustomCursor.jsx
  hooks/
    useLenis.js
    useGsapReveal.js
    useMousePosition.js
  lib/
    gsap-config.js
  data/
    content.js
  assets/
  App.jsx
  main.jsx
```

## Variabili ambiente

Copia `.env.example` in `.env` e compila i valori necessari:

- `VITE_EMAILJS_KEY`
- `VITE_MAPS_KEY`
- `VITE_ANALYTICS_ID`
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
