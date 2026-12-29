import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Smooth kinetic fade-up reveal (uses amount: 'some' so nothing ever stays hidden!) */
export function MotionReveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ParallaxMediaProps {
  children: ReactNode
  className?: string
  intensity?: number
}

/** Smooth inner camera-lens vertical parallax inside an overflow-hidden frame */
export function ParallaxMedia({
  children,
  className = '',
  intensity = 6,
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${intensity}%`, `${intensity}%`]
  )

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale: 1.13 }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
