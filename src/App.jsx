import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollBackground } from './hooks/useScrollBackground'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import ScrollRevealDemo from './components/ScrollRevealDemo'
import Services from './components/Services'
import Stats from './components/Stats'
import Showcase from './components/Showcase'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AmbientBackground from './components/AmbientBackground'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const lenisRef = useRef(null)
  const bgRef = useRef(null)
  const [isLoading, setIsLoading] = useState(true)

  const heroRef = useRef(null)
  const trustRef = useRef(null)
  const scrollRevealRef = useRef(null)
  const servicesRef = useRef(null)
  const statsRef = useRef(null)
  const showcaseRef = useRef(null)
  const processRef = useRef(null)
  const testimonialsRef = useRef(null)
  const contactRef = useRef(null)
  const footerRef = useRef(null)

  const isDark = useScrollBackground(bgRef, [
    { ref: heroRef, color: 'rgba(255,255,255,0.02)' },
    { ref: trustRef, color: 'rgba(245,245,247,0.03)' },
    { ref: scrollRevealRef, color: 'rgba(10,10,15,0.35)', dark: true },
    { ref: servicesRef, color: 'rgba(255,255,255,0.02)' },
    { ref: statsRef, color: 'rgba(245,245,247,0.03)' },
    { ref: showcaseRef, color: 'rgba(10,10,15,0.35)', dark: true },
    { ref: processRef, color: 'rgba(10,10,15,0.35)', dark: true },
    { ref: testimonialsRef, color: 'rgba(245,245,247,0.03)' },
    { ref: contactRef, color: 'rgba(255,255,255,0.02)' },
    { ref: footerRef, color: 'rgba(255,255,255,0.02)' },
  ])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const tickerCallback = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative">
      {/* Ambient blurred-blob background */}
      <AmbientBackground />

      {/* Fixed background tint layer */}
      <div ref={bgRef} className="fixed inset-0 -z-10" style={{ backgroundColor: 'transparent' }} />

      {/* Preloader */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* Main Content — renders behind preloader */}
      <div ref={heroRef}>
        <Hero animate={!isLoading} />
      </div>
      <div ref={trustRef}>
        <TrustBar isDark={isDark} />
      </div>
      <div ref={scrollRevealRef}>
        <ScrollRevealDemo />
      </div>
      <div ref={servicesRef}>
        <Services />
      </div>
      <div ref={statsRef}>
        <Stats />
      </div>
      <div ref={showcaseRef}>
        <Showcase />
      </div>
      <div ref={processRef}>
        <Process />
      </div>
      <div ref={testimonialsRef}>
        <Testimonials />
      </div>
      <div ref={contactRef}>
        <Contact />
      </div>
      <div ref={footerRef}>
        <Footer />
      </div>
    </div>
  )
}

export default App
