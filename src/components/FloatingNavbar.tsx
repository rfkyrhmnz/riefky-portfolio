import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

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
  // Zero-rerender spring motion values for mascot eye tracking!
  const rawEyeX = useMotionValue(0)
  const rawEyeY = useMotionValue(0)
  const eyeX = useSpring(rawEyeX, { stiffness: 220, damping: 24 })
  const eyeY = useSpring(rawEyeY, { stiffness: 220, damping: 24 })
  const [isBlinking, setIsBlinking] = useState(false)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      rawEyeX.set((e.clientX / window.innerWidth - 0.5) * 3.5)
      rawEyeY.set((e.clientY / window.innerHeight - 0.5) * 2.5)
    }
    window.addEventListener('mousemove', handleMove, { passive: true })

    const blinkTimer = window.setInterval(() => {
      setIsBlinking(true)
      window.setTimeout(() => setIsBlinking(false), 160)
    }, 3600)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.clearInterval(blinkTimer)
    }
  }, [rawEyeX, rawEyeY])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed top-7 sm:top-6 inset-x-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative flex items-center gap-0.5 sm:gap-2 rounded-full px-1.5 sm:px-2.5 py-1.5 sm:py-2 transition-all duration-500 backdrop-blur-xl border ${
          isLightTheme
            ? 'bg-white/88 border-slate-200/90 shadow-[0_12px_36px_rgba(15,23,42,0.12)]'
            : 'bg-[#0b1122]/68 border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-colors duration-300 ${
                isActive
                  ? 'text-white'
                  : isLightTheme
                    ? 'text-slate-700 hover:text-blue-600'
                    : 'text-white/80 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] shadow-[0_4px_20px_rgba(37,99,235,0.55)]"
                >
                  {/* Cute floating mascot perched on top-right of active tab */}
                  <motion.div
                    animate={{ y: [0, -3.5, 0], rotate: [-2, 3, -2] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -top-7 right-1.5 sm:right-2 flex flex-col items-center"
                  >
                    <svg
                      width="30"
                      height="32"
                      viewBox="0 0 36 38"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="drop-shadow-[0_4px_10px_rgba(15,23,42,0.35)]"
                    >
                      <circle cx="19" cy="14" r="12.5" fill="#ffffff" />
                      <path d="M11 22 L6 28 L12 33 L18 26 Z" fill="#ffffff" />
                      <ellipse
                        cx="12.5"
                        cy="16.5"
                        rx="2.3"
                        ry="1.3"
                        fill="#fda4af"
                        fillOpacity={isLightTheme ? 0.9 : 0.65}
                      />
                      <ellipse
                        cx="25.5"
                        cy="16.5"
                        rx="2.3"
                        ry="1.3"
                        fill="#fda4af"
                        fillOpacity={isLightTheme ? 0.9 : 0.65}
                      />
                      <motion.g style={{ x: eyeX, y: eyeY }}>
                        {isBlinking ? (
                          <>
                            <path d="M13 13.5 H17" stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" />
                            <path d="M21 13.5 H25" stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" />
                          </>
                        ) : (
                          <>
                            <circle cx="15" cy="13.5" r="2.2" fill="#0f172a" />
                            <circle cx="23" cy="13.5" r="2.2" fill="#0f172a" />
                            <circle cx="15.7" cy="12.7" r="0.65" fill="#ffffff" />
                            <circle cx="23.7" cy="12.7" r="0.65" fill="#ffffff" />
                          </>
                        )}
                      </motion.g>
                      <path
                        d="M16.5 18.2 C17.5 19.6 20.5 19.6 21.5 18.2"
                        stroke="#0f172a"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.div>
                </motion.div>
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </motion.header>
  )
}
