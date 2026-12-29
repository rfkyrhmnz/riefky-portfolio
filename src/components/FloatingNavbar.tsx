import { motion } from 'framer-motion'

export type NavSectionId = 'home' | 'about' | 'portfolio' | 'contact'

interface FloatingNavbarProps {
  activeSection: NavSectionId
  isLightTheme: boolean
  onNavigate: (id: NavSectionId) => void
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
]

export function FloatingNavbar({
  activeSection,
  isLightTheme,
  onNavigate,
}: FloatingNavbarProps) {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 sm:top-5 inset-x-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative flex items-center gap-0.5 sm:gap-1.5 rounded-full px-1.5 sm:px-2 py-1.5 transition-all duration-500 backdrop-blur-xl border ${
          isLightTheme
            ? 'bg-white/90 border-slate-200/90 shadow-[0_10px_32px_rgba(15,23,42,0.1)]'
            : 'bg-[#0b1122]/75 border-white/12 shadow-[0_14px_38px_rgba(0,0,0,0.45)]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 ${
                isActive
                  ? 'text-white'
                  : isLightTheme
                    ? 'text-slate-600 hover:text-slate-950'
                    : 'text-white/75 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] shadow-[0_4px_18px_rgba(37,99,235,0.48)]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </motion.header>
  )
}
