import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const MOTION_EASE = [0.16, 1, 0.3, 1] as const

interface MaskRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/** After Effects-style vertical mask reveal (text slides cleanly out of clip line) */
export function MaskReveal({
  children,
  delay = 0,
  className = '',
}: MaskRevealProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '110%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.78, delay, ease: MOTION_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

interface ClipRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/** Motion-graphics geometric curtain wipe reveal for media & visual frames */
export function ClipReveal({
  children,
  delay = 0,
  className = '',
}: ClipRevealProps) {
  return (
    <motion.div
      initial={{
        clipPath: 'inset(10% 0% 0% 0% round 16px)',
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0% round 16px)',
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.82, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
