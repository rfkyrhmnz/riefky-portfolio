import { motion } from 'framer-motion'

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
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.08] bg-[#050506]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          zrfkyyy
        </button>

        {/* Clean Precision Links */}
        <nav aria-label="Primary Navigation" className="flex items-center gap-4 sm:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavLine"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute left-0 right-0 -bottom-[17px] sm:-bottom-[21px] h-px bg-white"
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Direct Contact Action (Desktop) */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="hidden md:inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-white transition-all hover:bg-white hover:text-black"
        >
          Get in touch
        </button>
      </div>
    </header>
  )
}
