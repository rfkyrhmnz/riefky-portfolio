import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

interface ScrollBackdropTextProps {
  topLine: string
  bottomLine: string
  className?: string
}

/**
 * Scroll-converging oversized Syne backdrop typography:
 * top line glides Left -> Center, bottom line glides Right -> Center.
 */
export function ScrollBackdropText({
  topLine,
  bottomLine,
  className = '',
}: ScrollBackdropTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 48%'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.45,
  })

  const topX = useTransform(smooth, [0, 0.72], ['-42%', '0%'])
  const topOpacity = useTransform(smooth, [0, 0.45], [0, 1])

  const bottomX = useTransform(smooth, [0.18, 0.92], ['42%', '0%'])
  const bottomOpacity = useTransform(smooth, [0.18, 0.65], [0, 1])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden flex flex-col items-center justify-center text-center ${className}`}
    >
      <motion.span
        style={{ x: topX, opacity: topOpacity }}
        className="font-display text-[14vw] sm:text-[108px] lg:text-[138px] font-extrabold leading-[0.86] tracking-tight text-purple-200/[0.06] whitespace-nowrap will-change-transform"
      >
        {topLine}
      </motion.span>
      <motion.span
        style={{ x: bottomX, opacity: bottomOpacity }}
        className="font-display text-[14vw] sm:text-[108px] lg:text-[138px] font-extrabold leading-[0.86] tracking-tight text-transparent whitespace-nowrap will-change-transform"
      >
        <span style={{ WebkitTextStroke: '1.25px rgba(192,132,252,0.18)' }}>
          {bottomLine}
        </span>
      </motion.span>
    </div>
  )
}
