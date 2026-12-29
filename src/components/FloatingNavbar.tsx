import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Radio } from 'lucide-react'

export type NavSectionId = 'home' | 'about' | 'portfolio' | 'contact'

interface FloatingNavbarProps {
  activeSection: NavSectionId
  onNavigate: (id: NavSectionId) => void
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Profile' },
  { id: 'portfolio', label: 'Showcase' },
  { id: 'contact', label: 'Contact' },
]

export function FloatingNavbar({
  activeSection,
  onNavigate,
}: FloatingNavbarProps) {
  const [wibTime, setWibTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setWibTime(formatted)
      } catch {
        setWibTime('')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto relative overflow-hidden flex items-center justify-between gap-2 rounded-2xl border border-cyan-300/20 bg-[#060914]/75 px-3.5 sm:px-5 py-2.5 backdrop-blur-2xl shadow-[0_14px_44px_rgba(0,0,0,0.6),0_0_24px_rgba(34,211,238,0.08)]"
        >
          {/* Subtle Moving Holographic Sheen */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-cyan-300/[0.08] to-transparent animate-holo-sheen" />

          {/* Left: Futuristic Chrome Brand Mark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group relative flex items-center gap-2 font-display text-base sm:text-lg font-bold tracking-tight text-white"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
            </span>
            <span className="text-chrome tracking-wide">zrfkyyy</span>
          </button>

          {/* Center: Glowing Plasma Pill Navigation */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative rounded-lg px-2.5 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cyberNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 shadow-[0_0_20px_rgba(34,211,238,0.55)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* Right: Live Telemetry Clock & Status (Desktop) */}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hidden md:inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 font-mono text-[11px] text-cyan-100 hover:border-cyan-300/50 hover:bg-cyan-400/12 transition-all"
          >
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-slate-300">MLG</span>
            <span className="font-semibold text-white">{wibTime || 'WIB'}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
