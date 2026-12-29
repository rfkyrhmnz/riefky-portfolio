import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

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
