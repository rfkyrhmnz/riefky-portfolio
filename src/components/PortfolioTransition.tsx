import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/** Vibrant Scroll-Scrubbed After Effects Motion Graph (Bezier Speed Curve + Keyframes) */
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
      className="relative bg-[#faf8f5] py-16 sm:py-22 overflow-hidden select-none"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 mb-10 sm:mb-12">
        {/* Crisp Motion Graph / Speed Curve Card */}
        <div className="relative rounded-3xl border border-slate-900/10 bg-white px-5 sm:px-7 py-5 sm:py-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
            <span className="text-orange-500">GRAPH EDITOR</span>
            <span className="hidden sm:inline text-slate-500">
              CUBIC-BEZIER (0.16, 1.00, 0.30, 1.00)
            </span>
            <span className="text-blue-600">60 FPS</span>
          </div>

          <div className="relative h-20 sm:h-24 w-full">
            {/* Subtle Baseline Grid */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
              <div className="h-px w-full bg-slate-200/80" />
              <div className="h-px w-full bg-slate-200/80" />
              <div className="h-px w-full bg-slate-200/80" />
            </div>

            {/* Scroll-Drawn Vector Motion Graph Curve */}
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="relative z-10 h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="motionCurveGrad" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
              </defs>

              {/* Soft guide path */}
              <path
                d="M 0 88 C 120 88, 175 12, 290 12 C 405 12, 430 82, 540 82 C 655 82, 700 18, 825 18 C 910 18, 955 76, 1000 76"
                stroke="rgba(15,23,42,0.12)"
                strokeWidth="1.5"
              />

              {/* Bezier Tangent Handles */}
              <line x1="185" y1="12" x2="395" y2="12" stroke="#f97316" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="185" cy="12" r="4" fill="#ffffff" stroke="#f97316" strokeWidth="1.6" />
              <circle cx="395" cy="12" r="4" fill="#ffffff" stroke="#f97316" strokeWidth="1.6" />

              <line x1="720" y1="18" x2="920" y2="18" stroke="#2563eb" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="720" cy="18" r="4" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />
              <circle cx="920" cy="18" r="4" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />

              {/* Animated Vibrant Speed-Graph Path drawn live by scroll */}
              <motion.path
                d="M 0 88 C 120 88, 175 12, 290 12 C 405 12, 430 82, 540 82 C 655 82, 700 18, 825 18 C 910 18, 955 76, 1000 76"
                stroke="url(#motionCurveGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength: curveLength }}
              />

              {/* Keyframe Diamonds on Curve Peaks */}
              <rect x="285" y="7" width="10" height="10" transform="rotate(45 290 12)" fill="#f97316" />
              <rect x="535" y="77" width="10" height="10" transform="rotate(45 540 82)" fill="#0f172a" />
              <rect x="820" y="13" width="10" height="10" transform="rotate(45 825 18)" fill="#2563eb" />
            </svg>

            {/* Vibrant Orange Playhead Needle linked to scroll */}
            <motion.div
              style={{ left: playheadLeft }}
              className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center"
            >
              <span className="h-2.5 w-2.5 rotate-45 bg-orange-500 shadow-sm" />
              <span className="w-[1.5px] flex-1 bg-orange-500/80" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* High-Energy Kinetic Title Scrub */}
      <div className="space-y-1 sm:space-y-2">
        <motion.div
          style={{ x: titleX }}
          className="flex w-max items-baseline gap-8 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-[-0.04em] text-slate-950">
                SELECTED WORK
              </span>
              <span className="h-3 w-3 rounded-full bg-orange-500" />
            </div>
          ))}
        </motion.div>

        <motion.div
          style={{ x: subX }}
          className="flex w-max items-baseline gap-8 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.03em] text-transparent"
              style={{ WebkitTextStroke: '1.5px rgba(15, 23, 42, 0.16)' }}
            >
              WEB DEVELOPMENT · MOTION &amp; VIDEO EDITS
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
