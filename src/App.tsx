import { useCallback, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Preloader } from './components/Preloader'
import { FloatingNavbar, type NavSectionId } from './components/FloatingNavbar'
import { HeroParallax } from './components/HeroParallax'
import { AboutSection } from './components/AboutSection'
import { PortfolioTransition } from './components/PortfolioTransition'
import { PortfolioSection } from './components/PortfolioSection'
import { CursorTrailGallery } from './components/CursorTrailGallery'
import { ContactSection } from './components/ContactSection'
import type { PortfolioTab } from './components/FolderShowcase3D'

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [activeSection, setActiveSection] = useState<NavSectionId>('home')
  const [isLightTheme, setIsLightTheme] = useState(false)
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('projects')

  // Top glowing scroll progress bar
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  // Track active section & auto-switch navbar Dark <-> Light theme
  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.42
      const portfolioEl = document.getElementById('portfolio')
      const contactEl = document.getElementById('contact')
      const aboutEl = document.getElementById('about')

      if (portfolioEl) {
        setIsLightTheme(window.scrollY + 120 >= portfolioEl.offsetTop)
      }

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
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectFolderTab = useCallback(
    (tab: PortfolioTab) => {
      setPortfolioTab(tab)
      scrollToSection('portfolio')
    },
    [scrollToSection]
  )

  return (
    <div className="relative min-h-screen bg-[#060913] selection:bg-blue-500 selection:text-white">
      {/* Subtle global film grain & scroll progress overlay */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-70" />
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[75] h-[3px] origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
      />

      {/* Cinematic Timecode Shutter Preloader */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Floating Glass Pill Navbar with Cute Tracking Mascot */}
      <FloatingNavbar
        activeSection={activeSection}
        isLightTheme={isLightTheme}
        onNavigate={scrollToSection}
      />

      <main>
        {/* 1. Multi-layer Parallax Mountain + Parting Trees Hero & Identity Opening */}
        <HeroParallax
          onExploreProjects={() => handleSelectFolderTab('projects')}
          onExploreAbout={() => scrollToSection('about')}
        />

        {/* 2. Dark Topographic About Me + Interactive Mask Portrait + Timelines + 3D Folders */}
        <AboutSection
          onGoToProjects={() => handleSelectFolderTab('projects')}
          onSelectFolderTab={handleSelectFolderTab}
        />

        {/* 3. Giant "PORTOFOLIO" Scroll-Zoom Dark -> Light Curtain Transition */}
        <PortfolioTransition />

        {/* 4. Light Topographic Portfolio Showcase (Dev Projects Focus + Video Edits Slots + Stack) */}
        <PortfolioSection
          activeTab={portfolioTab}
          onTabChange={setPortfolioTab}
        />

        {/* 5. Interactive Cursor Image Trail Overlay Canvas */}
        <CursorTrailGallery />

        {/* 6. Light Topographic Contact, Find Me Socials & Interactive Guestbook */}
        <ContactSection />
      </main>
    </div>
  )
}
