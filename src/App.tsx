import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { AboutSection } from './components/AboutSection'
import { BannerSection } from './components/BannerSection'
import { BusinessSegmentsSection } from './components/BusinessSegmentsSection'
import { ExcellenceSection } from './components/ExcellenceSection'
import { Footer } from './components/Footer'
import { GlobalPresenceSection } from './components/GlobalPresenceSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PartnersSection } from './components/PartnersSection'
import { ProductsSection } from './components/ProductsSection'
import { ServicesSection } from './components/ServicesSection'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const appRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      )
      if (!anchor) return

      const targetId = anchor.getAttribute('href')
      if (!targetId || targetId === '#') return

      const targetEl = document.querySelector<HTMLElement>(targetId)
      if (!targetEl) return

      event.preventDefault()
      lenis.scrollTo(targetEl, { offset: -72 })
    }

    document.addEventListener('click', handleAnchorClick)

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(
        'main > section:not(:first-child), footer',
      )

      sections.forEach((section) => {
        const revealTarget =
          section.querySelector<HTMLElement>('.max-w-7xl') ?? section

        gsap.fromTo(
          revealTarget,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          },
        )
      })
    }, appRef)

    return () => {
      ctx.revert()
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  return (
    <div ref={appRef} className="min-h-screen bg-white text-slate-800">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <GlobalPresenceSection />
        <BannerSection />
        <ServicesSection />
        <BusinessSegmentsSection />
        <ExcellenceSection />
        <ProductsSection />
        <PartnersSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
