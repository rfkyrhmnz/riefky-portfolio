import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function PortfolioTransition() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Giant "PORTOFOLIO" scales up dramatically while Dark switches into Light (Reference #13 -> #14!)
  const textScale = useTransform(scrollYProgress, [0.1, 0.55, 0.92], [0.75, 1.08, 2.3])
  const textOpacity = useTransform(scrollYProgress, [0.08, 0.35, 0.68, 0.88], [0, 1, 1, 0])
  const lightWashOpacity = useTransform(scrollYProgress, [0.56, 0.88], [0, 1])

  return (
    <div ref={ref} className="relative h-[92vh] sm:h-[120vh] bg-topo-dark">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4">
        {/* Subtle radial blue shimmer behind huge title */}
        <div className="pointer-events-none absolute h-[320px] sm:h-[380px] w-[90vw] max-w-[680px] rounded-full bg-blue-600/15 blur-[130px]" />

        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          className="relative z-10 text-center select-none will-change-transform"
        >
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.32em] sm:tracking-[0.38em] text-blue-400 mb-3">
            02 // SELECTED WORKS
          </p>
          <h2 className="font-display text-[12.5vw] sm:text-[11vw] lg:text-[138px] font-black tracking-tight leading-none text-white">
            PORTOFOLIO
          </h2>
        </motion.div>

        {/* Smooth Dark -> Light Topographic Curtain Transition */}
        <motion.div
          style={{ opacity: lightWashOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-topo-light"
        />
      </div>
    </div>
  )
}
