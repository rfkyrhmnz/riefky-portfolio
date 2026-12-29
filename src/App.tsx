import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { FuturisticCanvas } from './components/FuturisticCanvas'
import { FloatingNavbar, type NavSectionId } from './components/FloatingNavbar'
import { CustomCursor } from './components/CustomCursor'
import { HeroParallax } from './components/HeroParallax'
import { AboutSection, type PortfolioTab } from './components/AboutSection'
import { PortfolioTransition } from './components/PortfolioTransition'
import { PortfolioSection } from './components/PortfolioSection'
import { DisciplineSpotlight } from './components/DisciplineSpotlight'
import { ContactSection } from './components/ContactSection'

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home')
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('all')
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

  // Top plasma scroll progress bar
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  // Track active section cleanly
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
    (tab: PortfolioTab = 'all') => {
      setPortfolioTab(tab)
      scrollToSection('portfolio')
    },
    [scrollToSection]
  )

  return (
    <div className="relative min-h-screen bg-[#04060c] selection:bg-cyan-400 selection:text-slate-950">
      {/* Real-Time Interactive 3D Neural Constellation & Plasma Canvas */}
      <FuturisticCanvas />

      {/* Subtle micro-dot texture & glowing plasma scroll timeline */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-55" />
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[75] h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-amber-400 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
      />

      {/* Futuristic Liquid-Glass HUD Navigation */}
      <FloatingNavbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Desktop Holographic Custom Cursor */}
      <CustomCursor />

      <main className="relative z-10">
        {/* 1. Beach Sunset Parallax Hero */}
        <HeroParallax onExploreAbout={() => scrollToSection('about')} />

        {/* 2. Futuristic Orbital Profile Chamber & Velocity Plasma Marquee */}
        <AboutSection onGoToWork={handleGoToWork} />

        {/* 3. 3D Perspective Cyber Horizon & Scroll-Scrubbed Ribbon */}
        <PortfolioTransition />

        {/* 4. 3D HoloCard Motion VFX Theater + Web Engineering Systems */}
        <PortfolioSection
          activeTab={portfolioTab}
          onTabChange={setPortfolioTab}
        />

        {/* 5. Interactive Holographic Composition Monitor */}
        <DisciplineSpotlight onSelectTab={handleGoToWork} />

        {/* 6. Dark Liquid-Glass Contact Command Deck & Horizon Footer */}
        <ContactSection />
      </main>
    </div>
  )
}
