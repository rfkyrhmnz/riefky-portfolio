import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/** Authentic Scroll-Scrubbed After Effects Motion Graph (Speed Curve + Keyframes) */
export function PortfolioTransition() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const curveLength = useTransform(scrollYProgress, [0.12, 0.72], [0, 1])
  const playheadLeft = useTransform(scrollYProgress, [0.12, 0.78], ['0%', '100%'])
  const titleX = useTransform(scrollYProgress, [0, 1], ['4%', '-9%'])
  const subX = useTransform(scrollYProgress, [0, 1], ['-7%', '5%'])

  return (
    <div
      ref={ref}
      className="relative bg-[#050506] py-16 sm:py-24 overflow-hidden select-none"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 mb-10 sm:mb-14">
        {/* Authentic Minimalist Motion Graph / Bezier Curve Scrub */}
        <div className="relative rounded-2xl border border-white/10 bg-[#09090c] px-4 sm:px-6 py-5 sm:py-6">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
            <span>GRAPH EDITOR</span>
            <span className="hidden sm:inline">CUBIC-BEZIER (0.16, 1.00, 0.30, 1.00)</span>
            <span>60 FPS</span>
          </div>

          <div className="relative h-20 sm:h-24 w-full">
            {/* Subtle Baseline Grid */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
              <div className="h-px w-full bg-white/[0.06]" />
              <div className="h-px w-full bg-white/[0.06]" />
              <div className="h-px w-full bg-white/[0.06]" />
            </div>

            {/* Scroll-Drawn Vector Motion Graph Curve */}
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="relative z-10 h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Faint guide curve */}
              <path
                d="M 0 88 C 120 88, 175 12, 290 12 C 405 12, 430 82, 540 82 C 655 82, 700 18, 825 18 C 910 18, 955 76, 1000 76"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.25"
              />

              {/* Bezier Tangent Handles at Peak Keyframes */}
              <line x1="185" y1="12" x2="395" y2="12" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
              <circle cx="185" cy="12" r="3.5" fill="#09090c" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
              <circle cx="395" cy="12" r="3.5" fill="#09090c" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />

              <line x1="720" y1="18" x2="920" y2="18" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
              <circle cx="720" cy="18" r="3.5" fill="#09090c" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
              <circle cx="920" cy="18" r="3.5" fill="#09090c" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />

              {/* Animated White Speed-Graph Path drawn live by scroll */}
              <motion.path
                d="M 0 88 C 120 88, 175 12, 290 12 C 405 12, 430 82, 540 82 C 655 82, 700 18, 825 18 C 910 18, 955 76, 1000 76"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength: curveLength }}
              />

              {/* Keyframe Diamonds on Curve Anchors */}
              <rect x="285" y="7" width="10" height="10" transform="rotate(45 290 12)" fill="#ffffff" />
              <rect x="535" y="77" width="10" height="10" transform="rotate(45 540 82)" fill="#ffffff" />
              <rect x="820" y="13" width="10" height="10" transform="rotate(45 825 18)" fill="#ffffff" />
            </svg>

            {/* Scrubbing Timeline Playhead Needle */}
            <motion.div
              style={{ left: playheadLeft }}
              className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center"
            >
              <span className="h-2 w-2 rotate-45 bg-white" />
              <span className="w-px flex-1 bg-white/75" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Oversized Kinetic Title Scrub */}
      <div className="space-y-1 sm:space-y-2">
        <motion.div
          style={{ x: titleX }}
          className="flex w-max items-baseline gap-8 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.04em] text-white"
            >
              SELECTED WORK
            </span>
          ))}
        </motion.div>

        <motion.div
          style={{ x: subX }}
          className="flex w-max items-baseline gap-8 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] text-transparent"
              style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.2)' }}
            >
              WEB DEVELOPMENT · MOTION &amp; VIDEO EDITS
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
