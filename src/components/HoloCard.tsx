import { useRef, type ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion'

interface HoloCardProps {
  children: ReactNode
  className?: string
  tiltStrength?: number
  glowColor?: string
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export function HoloCard({
  children,
  className = '',
  tiltStrength = 5,
  glowColor = 'rgba(34, 211, 238, 0.22)',
  onMouseEnter,
  onMouseLeave,
}: HoloCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const rawRotX = useMotionValue(0)
  const rawRotY = useMotionValue(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const glareOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotX, { stiffness: 260, damping: 24 })
  const rotateY = useSpring(rawRotY, { stiffness: 260, damping: 24 })
  const smoothGlare = useSpring(glareOpacity, { stiffness: 240, damping: 26 })

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 68%)`
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.65), rgba(139, 92, 246, 0.35) 45%, transparent 75%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !window.matchMedia('(pointer: fine)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    mouseX.set(x)
    mouseY.set(y)
    rawRotY.set(px * tiltStrength * 2)
    rawRotX.set(-py * tiltStrength * 2)
    glareOpacity.set(1)
  }

  const handleLeave = () => {
    rawRotX.set(0)
    rawRotY.set(0)
    glareOpacity.set(0)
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
        className={`relative h-full rounded-[26px] p-[1px] bg-gradient-to-br from-white/15 via-white/[0.06] to-white/[0.04] transition-shadow duration-300 ${className}`}
      >
        {/* Dynamic Cursor-Tracking Neon Border Rim */}
        <motion.div
          style={{ background: borderGlow, opacity: smoothGlare }}
          className="pointer-events-none absolute inset-0 rounded-[26px]"
        />

        {/* Inner Deep Obsidian Glass Body */}
        <div className="relative h-full w-full overflow-hidden rounded-[25px] bg-[#080c17]/92 backdrop-blur-xl">
          {/* Cursor-Tracking Specular Surface Glare */}
          <motion.div
            style={{ background: spotlightBg, opacity: smoothGlare }}
            className="pointer-events-none absolute inset-0 z-10"
          />

          {/* Futuristic HUD Corner Brackets */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-2.5 w-2.5 border-t border-l border-cyan-400/35 rounded-tl-[2px]" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-2.5 w-2.5 border-t border-r border-cyan-400/35 rounded-tr-[2px]" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-2.5 w-2.5 border-b border-l border-violet-400/35 rounded-bl-[2px]" />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-2.5 w-2.5 border-b border-r border-violet-400/35 rounded-br-[2px]" />

          <div className="relative z-20 h-full">{children}</div>
        </div>
      </motion.div>
    </div>
  )
}
