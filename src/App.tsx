import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { FloatingNavbar, type NavSectionId } from './components/FloatingNavbar'
import { CustomCursor } from './components/CustomCursor'
import { HeroParallax } from './components/HeroParallax'
import { AboutSection, type PortfolioTab } from './components/AboutSection'
import { PortfolioTransition } from './components/PortfolioTransition'
import { PortfolioSection } from './components/PortfolioSection'
import { ContactSection } from './components/ContactSection'

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home')
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('projects')
  const lenisRef = useRef<Lenis | null>(null)

  // Butter-smooth inertia scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null
      if (!target) return
      const hash = target.getAttribute('href')
      if (!hash || hash === '#') return
      const el = document.querySelector(hash)
      if (el instanceof HTMLElement) {
        e.preventDefault()
        lenis.scrollTo(el, { offset: 0, duration: 1.25 })
      }
    }
    document.addEventListener('click', onAnchorClick)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Minimal hairline scroll progress bar
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.42
      const portfolioEl = document.getElementById('portfolio')
      const contactEl = document.getElementById('contact')
      const aboutEl = document.getElementById('about')

      if (contactEl && scrollMid >= contactEl.offsetTop) {
        setActiveSection('contact')
      } else if (portfolioEl && scrollMid >= portfolioEl.offsetTop - 160) {
        setActiveSection('portfolio')
      } else if (aboutEl && scrollMid >= aboutEl.offsetTop - 120) {
        setActiveSection('about')
      } else {
        setActiveSection('home')
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = useCallback((id: NavSectionId) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.25 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleGoToWork = useCallback(
    (tab: PortfolioTab = 'projects') => {
      setPortfolioTab(tab)
      scrollToSection('portfolio')
    },
    [scrollToSection]
  )

  return (
    <div className="relative min-h-screen bg-[#050506] selection:bg-white selection:text-black">
      {/* Hairline Scroll Progress */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[75] h-[2px] origin-left bg-white/90"
      />

      {/* Minimal Architectural Header */}
      <FloatingNavbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Minimal Monochrome Custom Cursor (Desktop) */}
      <CustomCursor />

      <main>
        {/* 1. Beach Sunset Parallax Hero */}
        <HeroParallax onExploreAbout={() => scrollToSection('about')} />

        {/* 2. Roto-Layer Portrait, Profile & Kinetic Marquee */}
        <AboutSection onGoToWork={handleGoToWork} />

        {/* 3. Motion-Graph Keyframe Scrub Divider */}
        <PortfolioTransition />

        {/* 4. Strictly Grouped Showcase (Web Development vs Video Edits vs Capabilities) */}
        <PortfolioSection
          activeTab={portfolioTab}
          onTabChange={setPortfolioTab}
        />

        {/* 5. Clean Matte Contact & Footer */}
        <ContactSection />
      </main>
    </div>
  )
}
