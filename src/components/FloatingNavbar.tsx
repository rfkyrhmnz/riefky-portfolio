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
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export function FloatingNavbar({
  activeSection,
  isLightTheme,
  onNavigate,
}: FloatingNavbarProps) {
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b backdrop-blur-xl transition-colors duration-400 ${
        isLightTheme
          ? 'border-slate-900/[0.08] bg-[#faf8f5]/85'
          : 'border-white/[0.1] bg-[#0b0d14]/45'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Crisp Brand Mark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`group flex items-center gap-1 font-display text-base sm:text-lg font-extrabold tracking-tight transition-colors ${
            isLightTheme ? 'text-slate-950' : 'text-white'
          }`}
        >
          <span>zrfkyyy</span>
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500 transition-transform group-hover:scale-125" />
        </button>

        {/* Clean Motion Navigation Links */}
        <nav aria-label="Primary Navigation" className="flex items-center gap-4 sm:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? isLightTheme
                      ? 'text-slate-950'
                      : 'text-white'
                    : isLightTheme
                      ? 'text-slate-500 hover:text-slate-950'
                      : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="studioNavUnderline"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-[17px] sm:-bottom-[21px] h-[2px] bg-orange-500"
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Direct CTA (Desktop) */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className={`hidden md:inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
            isLightTheme
              ? 'bg-slate-950 text-white hover:bg-orange-500'
              : 'bg-white text-slate-950 hover:bg-orange-400 hover:text-white'
          }`}
        >
          Let&apos;s Talk
        </button>
      </div>
    </header>
  )
}
