import { useState } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import LoadingScreen from './components/loading/LoadingScreen'
import Navbar from './components/layout/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import ArtistsSection from './components/sections/ArtistsSection'
import GallerySection from './components/sections/GallerySection'
import ServicesSection from './components/sections/ServicesSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/sections/Footer'

function App() {
  const [loading, setLoading] = useState(true)
  useSmoothScroll()

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.3s ease' }}>
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ArtistsSection />
          <GallerySection />
          <ServicesSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
