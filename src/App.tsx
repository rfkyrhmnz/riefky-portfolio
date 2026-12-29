import { useCallback, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FloatingNavbar, type NavSectionId } from './components/FloatingNavbar'
import { HeroParallax } from './components/HeroParallax'
import { AboutSection } from './components/AboutSection'
import { PortfolioTransition } from './components/PortfolioTransition'
import { PortfolioSection } from './components/PortfolioSection'
import { CursorTrailGallery } from './components/CursorTrailGallery'
import { ContactSection } from './components/ContactSection'
import type { PortfolioTab } from './components/FolderShowcase3D'

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home')
  const [isLightTheme, setIsLightTheme] = useState(false)
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('projects')

  // Top scroll progress bar
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  // Track active section & switch navbar Dark <-> Light theme smoothly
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
      {/* Subtle micro-texture & top scroll progress line */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-60" />
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[75] h-[3px] origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(59,130,246,0.75)]"
      />

      {/* Sleek Floating Pill Navigation */}
      <FloatingNavbar
        activeSection={activeSection}
        isLightTheme={isLightTheme}
        onNavigate={scrollToSection}
      />

      <main>
        {/* 1. Beach Sunset Parallax Hero */}
        <HeroParallax
          onExploreProjects={() => handleSelectFolderTab('projects')}
          onExploreAbout={() => scrollToSection('about')}
        />

        {/* 2. About, Clean Studio Portrait, Education & Expertise + 3D Archive */}
        <AboutSection
          onGoToProjects={() => handleSelectFolderTab('projects')}
          onSelectFolderTab={handleSelectFolderTab}
        />

        {/* 3. Scroll-Zoom Dark -> Light Transition */}
        <PortfolioTransition />

        {/* 4. Portfolio Showcase (Web Projects, Video Production, Capabilities) */}
        <PortfolioSection
          activeTab={portfolioTab}
          onTabChange={setPortfolioTab}
        />

        {/* 5. Interactive Visual Highlights Canvas */}
        <CursorTrailGallery />

        {/* 6. Client Contact Form & Direct Links */}
        <ContactSection />
      </main>
    </div>
  )
}
