import { CTA } from './components/CTA'
import { About } from './components/About'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Map } from './components/Map'
import { Navbar } from './components/Navbar'
import { Services } from './components/Services'
import { Stats } from './components/Stats'
import { Testimonials } from './components/Testimonials'
import { useLenis } from './hooks/useLenis'

export function App() {
  useLenis()

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Testimonials />
      <Map />
      <CTA />
      <Footer />
    </div>
  )
}
