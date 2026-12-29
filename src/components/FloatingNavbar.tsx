import { motion } from 'framer-motion'
import { RollingText } from './RollingText'

export type NavSectionId = 'home' | 'about' | 'portfolio' | 'contact'

interface FloatingNavbarProps {
  activeSection: NavSectionId
  onNavigate: (id: NavSectionId) => void
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export function FloatingNavbar({
  activeSection,
  onNavigate,
}: FloatingNavbarProps) {
  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex items-center justify-between gap-2 rounded-2xl border border-purple-300/15 bg-[#0e0a19]/80 px-4 sm:px-6 py-2.5 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
        >
          {/* Brand Wordmark in Syne */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white transition-colors hover:text-purple-300"
          >
            zrfkyyy<span className="text-purple-400">.</span>
          </button>

          {/* Clean Purple Pill Links */}
          <div className="flex items-center gap-0.5 sm:gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative rounded-xl px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="velvetNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-purple-600/90 shadow-[0_6px_20px_rgba(147,51,234,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Direct Contact CTA (Desktop) */}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="group/roll hidden md:inline-flex items-center rounded-xl border border-purple-300/25 bg-purple-500/15 px-4 py-1.5 text-xs font-semibold text-purple-100 transition-all hover:bg-purple-500 hover:text-white hover:border-purple-400"
          >
            <RollingText>Let&apos;s Talk</RollingText>
          </button>
        </nav>
      </div>
    </header>
  )
}
