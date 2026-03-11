import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Catering from './components/Catering'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Hours from './components/Hours'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="min-h-dvh bg-[#0D0D0D] text-[#F5F0EB]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Catering />
        <Gallery />
        <Reviews />
        <Hours />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
