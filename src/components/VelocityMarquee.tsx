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
import { Code2, Cpu, Film, Globe, Layers, Sparkles, Wand2, Zap } from 'lucide-react'

interface MarqueeItem {
  label: string
  logo?: string
  icon?: 'code' | 'film' | 'sparkles' | 'layers' | 'globe' | 'zap' | 'cpu' | 'wand'
  accent: string
}

const ROW_MOTION: MarqueeItem[] = [
  { label: 'Adobe After Effects', logo: '/images/logo-after-effects.png', accent: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-100' },
  { label: 'Alight Motion', logo: '/images/logo-alight-motion.png', accent: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100' },
  { label: 'AMV & GMV Editing', icon: 'film', accent: 'border-sky-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Motion VFX Compositing', icon: 'sparkles', accent: 'border-blue-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Kinetic Typography', icon: 'wand', accent: 'border-amber-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Velocity & Beat Sync', icon: 'zap', accent: 'border-cyan-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Event Aftermovies', icon: 'film', accent: 'border-white/15 bg-white/[0.04] text-slate-200' },
]

const ROW_DEV: MarqueeItem[] = [
  { label: 'React & TypeScript', icon: 'code', accent: 'border-sky-400/30 bg-sky-500/10 text-sky-100' },
  { label: 'Tailwind CSS', icon: 'layers', accent: 'border-cyan-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Framer Motion', icon: 'sparkles', accent: 'border-indigo-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Full-Stack Web Apps', icon: 'globe', accent: 'border-blue-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Vite & Vercel Cloud', icon: 'zap', accent: 'border-white/20 bg-white/[0.05] text-white' },
  { label: '3D Web Simulation', icon: 'cpu', accent: 'border-teal-400/25 bg-white/[0.04] text-slate-200' },
  { label: 'Responsive UI Systems', icon: 'layers', accent: 'border-white/15 bg-white/[0.04] text-slate-200' },
]

function ItemIcon({ type }: { type?: MarqueeItem['icon'] }) {
  const cls = 'w-3.5 h-3.5 text-sky-300 shrink-0'
  switch (type) {
    case 'code':
      return <Code2 className={cls} />
    case 'film':
      return <Film className="w-3.5 h-3.5 text-amber-300 shrink-0" />
    case 'sparkles':
      return <Sparkles className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
    case 'layers':
      return <Layers className={cls} />
    case 'globe':
      return <Globe className={cls} />
    case 'zap':
      return <Zap className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
    case 'cpu':
      return <Cpu className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
    case 'wand':
      return <Wand2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
    default:
      return null
  }
}

interface MarqueeRowProps {
  items: MarqueeItem[]
  baseVelocity: number
}

function MarqueeRow({ items, baseVelocity }: MarqueeRowProps) {
  const [isHovered, setIsHovered] = useState(false)
  const baseX = useMotionValue(0)
  const directionFactor = useRef(baseVelocity > 0 ? 1 : -1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  })
  const velocityFactor = useTransform(smoothVelocity, [-2500, 0, 2500], [-3.8, 0, 3.8])
  const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [5, 0, -5])

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000
    const hoverScale = isHovered ? 0.3 : 1
    let moveBy = directionFactor.current * Math.abs(baseVelocity) * hoverScale * dt

    const vf = velocityFactor.get()
    if (vf < -0.05) {
      directionFactor.current = baseVelocity > 0 ? -1 : 1
    } else if (vf > 0.05) {
      directionFactor.current = baseVelocity > 0 ? 1 : -1
    }

    moveBy += directionFactor.current * Math.abs(vf) * Math.abs(baseVelocity) * 0.65 * dt

    let next = baseX.get() + moveBy
    if (next <= -50) next += 50
    if (next >= 0) next -= 50
    baseX.set(next)
  })

  const x = useTransform(baseX, (v) => `${v}%`)
  const repeated = [...items, ...items]

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden py-1.5 select-none"
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max gap-3 will-change-transform"
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold backdrop-blur-md transition-colors hover:border-blue-400/50 hover:bg-white/[0.08] ${item.accent}`}
          >
            {item.logo ? (
              <img
                src={item.logo}
                alt={item.label}
                className="h-5 w-5 rounded-md object-contain shrink-0"
              />
            ) : (
              <ItemIcon type={item.icon} />
            )}
            <span className="whitespace-nowrap tracking-wide">{item.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function VelocityMarquee() {
  return (
    <div className="relative mt-20 sm:mt-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 mb-5 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">
          Creative &amp; Engineering Stack
        </p>
      </div>

      {/* Seamless horizontal edge fade */}
      <div
        className="space-y-3"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <MarqueeRow items={ROW_MOTION} baseVelocity={-2.6} />
        <MarqueeRow items={ROW_DEV} baseVelocity={2.3} />
      </div>
    </div>
  )
}
