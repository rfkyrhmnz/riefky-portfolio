import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function PortfolioTransition() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const row1X = useTransform(scrollYProgress, [0, 1], ['6%', '-18%'])
  const row2X = useTransform(scrollYProgress, [0, 1], ['-18%', '6%'])
  const horizonGlowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.15, 0.9])

  return (
    <div
      ref={ref}
      className="relative z-10 overflow-hidden border-y border-cyan-400/15 bg-[#050812] py-16 sm:py-24 select-none"
    >
      {/* 3D Perspective Cyber Horizon Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          perspective: '520px',
        }}
      >
        <div
          className="absolute inset-x-[-20%] bottom-[-40%] h-[120%] origin-bottom"
          style={{
            transform: 'rotateX(62deg)',
            backgroundImage:
              'linear-gradient(to right, rgba(34,211,238,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,92,246,0.22) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent 72%)',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent 72%)',
          }}
        />
      </div>

      {/* Volumetric Plasma Core Horizon Light */}
      <motion.div
        style={{ scale: horizonGlowScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-40 w-[75vw] max-w-4xl rounded-full bg-gradient-to-r from-cyan-500/20 via-violet-500/25 to-amber-500/15 blur-[95px]"
      />

      {/* Laser Center Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />

      <div className="relative space-y-2 sm:space-y-3">
        <motion.div
          style={{ x: row1X }}
          className="flex w-max items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-6 sm:gap-10">
              <span className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-chrome">
                SELECTED ARCHIVE
              </span>
              <span className="h-2.5 w-2.5 rotate-45 bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.95)]" />
              <span className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-solar-plasma">
                MOTION VFX
              </span>
              <span className="h-2.5 w-2.5 rotate-45 bg-violet-400 shadow-[0_0_16px_rgba(139,92,246,0.95)]" />
            </div>
          ))}
        </motion.div>

        <motion.div
          style={{ x: row2X }}
          className="flex w-max items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-6 sm:gap-10">
              <span
                className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-wide text-transparent"
                style={{ WebkitTextStroke: '1px rgba(103, 232, 249, 0.35)' }}
              >
                WEB ARCHITECTURE
              </span>
              <span className="h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_12px_rgba(34,211,238,0.85)]" />
              <span
                className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-wide text-transparent"
                style={{ WebkitTextStroke: '1px rgba(196, 181, 253, 0.35)' }}
              >
                AFTER EFFECTS &amp; ALIGHT MOTION
              </span>
              <span className="h-2 w-2 rounded-full bg-violet-400/70 shadow-[0_0_12px_rgba(139,92,246,0.85)]" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
