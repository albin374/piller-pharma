import { useCallback, useEffect, useRef, useState } from 'react'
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
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { ProductsPage } from './pages/ProductsPage'
import { ServicesPage } from './pages/ServicesPage'

gsap.registerPlugin(ScrollTrigger)

function getNormalizedPath(pathname: string) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/about') return '/about'
  if (clean === '/products') return '/products'
  if (clean === '/services') return '/services'
  if (clean === '/contact') return '/contact'
  return '/'
}

function App() {
  const appRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [currentPath, setCurrentPath] = useState<string>(() =>
    getNormalizedPath(window.location.pathname),
  )

  const scrollToTarget = useCallback((hash?: string) => {
    if (!hash || hash === '#') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo({ top: 0 })
      }
      return
    }

    const targetEl = document.querySelector<HTMLElement>(hash)
    if (!targetEl) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { offset: -72 })
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleNavigate = useCallback(
    (path: string, hash?: string) => {
      const normalized = getNormalizedPath(path)
      const targetUrl = hash ? `${normalized}${hash}` : normalized

      if (normalized !== currentPath) {
        window.history.pushState({}, '', targetUrl)
        if (!hash) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
        }
        setCurrentPath(normalized)
        if (hash) {
          window.setTimeout(() => scrollToTarget(hash), 80)
        }
      } else {
        if (hash) {
          window.history.pushState({}, '', targetUrl)
        }
        scrollToTarget(hash)
      }
    },
    [currentPath, scrollToTarget],
  )

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(getNormalizedPath(window.location.pathname))
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (currentPath === '/about') {
      document.title = 'About Us - Pillar Pharma | Your Trusted Healthcare Partner'
    } else if (currentPath === '/products') {
      document.title = 'Products - Pillar Pharma | Pharmaceutical & Healthcare Portfolio'
    } else if (currentPath === '/services') {
      document.title = 'Services - Pillar Pharma | Global Healthcare Solutions'
    } else if (currentPath === '/contact') {
      document.title = 'Contact Us - Pillar Pharma | Global Healthcare Hub'
    } else {
      document.title = 'Pillar Pharma | Global Healthcare & Pharmaceutical Distribution'
    }
  }, [currentPath])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })
    lenisRef.current = lenis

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

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [currentPath])

  return (
    <div ref={appRef} className="min-h-screen bg-white text-slate-800">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />
      <main>
        {currentPath === '/about' ? (
          <AboutPage onNavigate={handleNavigate} />
        ) : currentPath === '/products' ? (
          <ProductsPage onNavigate={handleNavigate} />
        ) : currentPath === '/services' ? (
          <ServicesPage onNavigate={handleNavigate} />
        ) : currentPath === '/contact' ? (
          <ContactPage onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <AboutSection />
            <GlobalPresenceSection />
            <BannerSection />
            <ServicesSection />
            <BusinessSegmentsSection />
            <ExcellenceSection />
            <ProductsSection />
            <PartnersSection />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
