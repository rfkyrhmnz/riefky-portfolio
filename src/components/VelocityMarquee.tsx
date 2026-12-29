import { useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

interface MarqueeToken {
  label: string
  logo?: string
  accent?: 'orange' | 'blue' | 'default'
}

const ROW_TOP: MarqueeToken[] = [
  { label: 'After Effects', logo: '/images/logo-after-effects.png' },
  { label: 'Motion VFX', accent: 'orange' },
  { label: 'Alight Motion', logo: '/images/logo-alight-motion.png' },
  { label: 'AMV & GMV', accent: 'orange' },
  { label: 'Kinetic Typography' },
  { label: 'Event Aftermovies', accent: 'orange' },
]

const ROW_BOTTOM: MarqueeToken[] = [
  { label: 'React & TypeScript', accent: 'blue' },
  { label: 'Full-Stack Web' },
  { label: 'Tailwind CSS', accent: 'blue' },
  { label: 'Framer Motion' },
  { label: '3D Web Simulation', accent: 'blue' },
  { label: 'Vercel Cloud' },
]

function KineticTrack({
  items,
  baseVelocity,
}: {
  items: MarqueeToken[]
  baseVelocity: number
}) {
  const [hovered, setHovered] = useState(false)
  const baseX = useMotionValue(0)
  const directionFactor = useRef(baseVelocity > 0 ? 1 : -1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 360,
  })
  const velocityFactor = useTransform(smoothVelocity, [-2400, 0, 2400], [-4.5, 0, 4.5])
  const skewX = useTransform(smoothVelocity, [-2400, 0, 2400], [8, 0, -8])

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000
    const hoverScale = hovered ? 0.25 : 1
    let moveBy = directionFactor.current * Math.abs(baseVelocity) * hoverScale * dt

    const vf = velocityFactor.get()
    if (vf < -0.05) {
      directionFactor.current = baseVelocity > 0 ? -1 : 1
    } else if (vf > 0.05) {
      directionFactor.current = baseVelocity > 0 ? 1 : -1
    }

    moveBy += directionFactor.current * Math.abs(vf) * Math.abs(baseVelocity) * 0.72 * dt

    let next = baseX.get() + moveBy
    if (next <= -50) next += 50
    if (next >= 0) next -= 50
    baseX.set(next)
  })

  const x = useTransform(baseX, (v) => `${v}%`)
  const repeated = [...items, ...items]

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="overflow-hidden py-1.5 select-none"
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max items-center gap-7 sm:gap-11 will-change-transform"
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center gap-7 sm:gap-11 whitespace-nowrap"
          >
            <div className="inline-flex items-center gap-3">
              {item.logo && (
                <img
                  src={item.logo}
                  alt={item.label}
                  className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg object-contain shrink-0"
                />
              )}
              <span
                className={`font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] ${
                  item.accent === 'orange'
                    ? 'text-orange-500'
                    : item.accent === 'blue'
                      ? 'text-blue-600'
                      : 'text-slate-900'
                }`}
              >
                {item.label}
              </span>
            </div>
            <span className="h-2 w-2 rounded-full bg-slate-300 shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function VelocityMarquee() {
  return (
    <div className="mt-20 sm:mt-24 border-y border-slate-900/10 bg-white/80 py-6 sm:py-8 overflow-hidden backdrop-blur-sm">
      <div
        className="space-y-1.5 sm:space-y-2"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <KineticTrack items={ROW_TOP} baseVelocity={-2.6} />
        <KineticTrack items={ROW_BOTTOM} baseVelocity={2.3} />
      </div>
    </div>
  )
}
