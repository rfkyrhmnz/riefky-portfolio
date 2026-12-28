import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const start = performance.now()
    const duration = 1250
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          setTimeout(onComplete, 550)
        }, 220)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete])

  const frames = String(Math.floor((progress / 100) * 24)).padStart(2, '0')
  const secs = progress >= 100 ? '01' : '00'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060913] text-white overflow-hidden select-none"
        >
          {/* Subtle top & bottom cinema shutter curtains */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#060913] border-b border-white/[0.06]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060913] border-t border-white/[0.06]"
          />

          {/* Ambient glow */}
          <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-blue-600/20 blur-[120px]" />

          {/* Viewfinder corner brackets */}
          <div className="pointer-events-none absolute inset-6 sm:inset-10">
            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-white/25" />
            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white/25" />
            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-white/25" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white/25" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex flex-col items-center gap-5 px-6 text-center"
          >
            {/* REC indicator + timecode */}
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444]" />
              <span className="font-mono text-xs tracking-[0.2em] text-white/80">
                REC · 00:00:{secs}:{frames}
              </span>
            </div>

            <div>
              <p className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                {PROFILE.fullName}
              </p>
              <p className="mt-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-blue-400">
                {PROFILE.headlineRole}
              </p>
            </div>

            {/* Timeline render bar */}
            <div className="w-60 sm:w-72">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-white/45">
                <span>LOADING OVERLAYS</span>
                <span>{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
