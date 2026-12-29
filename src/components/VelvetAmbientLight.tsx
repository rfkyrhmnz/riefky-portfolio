import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface VelvetAmbientLightProps {
  active: boolean
}

/**
 * Soft studio velvet-purple ambient light that smoothly drifts toward the cursor on desktop.
 * Uses spring-damped MotionValues (zero React re-renders on mousemove) and stays off on mobile.
 */
export function VelvetAmbientLight({ active }: VelvetAmbientLightProps) {
  const [enabled, setEnabled] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 45, damping: 24, mass: 1.2 })
  const y = useSpring(rawY, { stiffness: 45, damping: 24, mass: 1.2 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!hasMoved) setHasMoved(true)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled, hasMoved, rawX, rawY])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden hidden md:block"
    >
      <motion.div
        style={{ x, y }}
        animate={{ opacity: active && hasMoved ? 1 : 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, rgba(126, 34, 206, 0.1) 38%, rgba(8, 6, 14, 0) 72%)',
          }}
        />
      </motion.div>
    </div>
  )
}
