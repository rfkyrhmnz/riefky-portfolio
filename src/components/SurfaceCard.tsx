import { useRef, type ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion'

interface SurfaceCardProps {
  children: ReactNode
  className?: string
  tilt?: number
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

/** Tasteful tactile 3D tilt + soft lavender-purple light sheen card (Zero HUD/AI brackets!) */
export function SurfaceCard({
  children,
  className = '',
  tilt = 3.5,
  onMouseEnter,
  onMouseLeave,
}: SurfaceCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const rawRotX = useMotionValue(0)
  const rawRotY = useMotionValue(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const sheenOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotX, { stiffness: 250, damping: 24 })
  const rotateY = useSpring(rawRotY, { stiffness: 250, damping: 24 })
  const smoothSheen = useSpring(sheenOpacity, { stiffness: 220, damping: 26 })

  const surfaceLight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(168, 85, 247, 0.16), transparent 68%)`
  const borderLight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(192, 132, 252, 0.55), rgba(126, 34, 206, 0.25) 45%, transparent 75%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !window.matchMedia('(pointer: fine)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    mouseX.set(x)
    mouseY.set(y)
    rawRotY.set(px * tilt * 2)
    rawRotX.set(-py * tilt * 2)
    sheenOpacity.set(1)
  }

  const handleLeave = () => {
    rawRotX.set(0)
    rawRotY.set(0)
    sheenOpacity.set(0)
    onMouseLeave?.()
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full rounded-[26px] p-[1px] bg-gradient-to-br from-purple-300/20 via-white/[0.08] to-purple-500/10 ${className}`}
      >
        {/* Soft Mouse-Tracking Violet Rim Highlight */}
        <motion.div
          style={{ background: borderLight, opacity: smoothSheen }}
          className="pointer-events-none absolute inset-0 rounded-[26px]"
        />

        {/* Deep Velvet Plum Glass Container */}
        <div className="relative h-full w-full overflow-hidden rounded-[25px] bg-[#110c1d]/92 backdrop-blur-xl">
          <motion.div
            style={{ background: surfaceLight, opacity: smoothSheen }}
            className="pointer-events-none absolute inset-0 z-10"
          />
          <div className="relative z-20 h-full">{children}</div>
        </div>
      </motion.div>
    </div>
  )
}
