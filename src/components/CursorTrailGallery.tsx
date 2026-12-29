import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, Film, Layers, Sparkles } from 'lucide-react'

interface TrailItem {
  uid: number
  x: number
  y: number
  rotation: number
  cardIndex: number
}

const TRAIL_CARDS = [
  {
    title: 'UM Expo Campus',
    tag: 'WEB PORTAL',
    gradient: 'from-blue-600 via-blue-500 to-sky-400',
    icon: 'code',
    metric: '10 Faculties · 80 Programs',
  },
  {
    title: 'Call of Duty GMV',
    tag: 'AFTER EFFECTS',
    gradient: 'from-slate-900 via-indigo-900 to-blue-600',
    icon: 'film',
    metric: '3D Camera & Beat Sync',
  },
  {
    title: 'ZibbWash Laundry',
    tag: 'FULL-STACK',
    gradient: 'from-cyan-600 via-teal-600 to-sky-500',
    icon: 'layers',
    metric: 'Real-Time Tracking',
  },
  {
    title: 'Kinetic Text GMV',
    tag: 'AFTER EFFECTS',
    gradient: 'from-indigo-600 via-blue-600 to-cyan-500',
    icon: 'sparkles',
    metric: 'Text Motion & Beat Sync',
  },
  {
    title: 'Rack & Route',
    tag: '3D SIMULATION',
    gradient: 'from-slate-900 via-sky-800 to-cyan-600',
    icon: 'code',
    metric: 'Networking Lab',
  },
  {
    title: 'AMV Kinetic Flow',
    tag: 'ALIGHT MOTION',
    gradient: 'from-blue-700 via-indigo-700 to-sky-600',
    icon: 'film',
    metric: 'Velocity & Impact FX',
  },
]

export function CursorTrailGallery() {
  const zoneRef = useRef<HTMLDivElement>(null)
  const lastPosRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 })
  const counterRef = useRef(0)

  const [trails, setTrails] = useState<TrailItem[]>([])
  const [hasInteracted, setHasInteracted] = useState(false)

  const spawnCard = (clientX: number, clientY: number, force = false) => {
    const rect = zoneRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = clientX - rect.left
    const y = clientY - rect.top

    const dx = x - lastPosRef.current.x
    const dy = y - lastPosRef.current.y
    const dist = Math.hypot(dx, dy)

    if (!force && dist < 90) return
    lastPosRef.current = { x, y }
    setHasInteracted(true)

    const uid = ++counterRef.current
    const rotation = ((uid % 7) - 3) * 4
    const cardIndex = uid % TRAIL_CARDS.length

    setTrails((prev) => [...prev.slice(-6), { uid, x, y, rotation, cardIndex }])

    window.setTimeout(() => {
      setTrails((prev) => prev.filter((item) => item.uid !== uid))
    }, 1150)
  }

  return (
    <section className="relative bg-topo-light overflow-hidden border-y border-slate-200/70">
      <div
        ref={zoneRef}
        onMouseMove={(e) => spawnCard(e.clientX, e.clientY)}
        onClick={(e) => spawnCard(e.clientX, e.clientY, true)}
        onTouchStart={(e) => {
          const t = e.touches[0]
          if (t) spawnCard(t.clientX, t.clientY, true)
        }}
        onTouchMove={(e) => {
          const t = e.touches[0]
          if (t) spawnCard(t.clientX, t.clientY)
        }}
        className="relative mx-auto flex h-[260px] sm:h-[360px] w-full max-w-6xl cursor-crosshair items-center justify-center px-6 select-none"
      >
        <motion.div
          animate={{ opacity: hasInteracted ? 0.28 : 0.92 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none relative z-10 text-center"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-blue-600">
            Web Engineering × Visual Post-Production
          </p>
          <p className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900/85">
            Crafted for Impact
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Move your cursor or tap across this canvas to explore highlights
          </p>
        </motion.div>

        <AnimatePresence>
          {trails.map((item) => {
            const card = TRAIL_CARDS[item.cardIndex]
            return (
              <motion.div
                key={item.uid}
                initial={{
                  opacity: 0,
                  scale: 0.45,
                  x: item.x - 68,
                  y: item.y - 84,
                  rotate: item.rotation - 10,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: item.x - 68,
                  y: item.y - 84,
                  rotate: item.rotation,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.72,
                  y: item.y - 54,
                  transition: { duration: 0.45, ease: 'easeOut' },
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className={`pointer-events-none absolute top-0 left-0 z-20 w-[138px] h-[168px] rounded-2xl bg-gradient-to-br ${card.gradient} p-3 text-white shadow-[0_20px_45px_rgba(15,23,42,0.22)] ring-4 ring-white`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-black/25 px-1.5 py-0.5 font-mono text-[8px] font-semibold tracking-wider">
                    {card.tag}
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20">
                    {card.icon === 'code' && <Code2 className="w-3.5 h-3.5" />}
                    {card.icon === 'film' && <Film className="w-3.5 h-3.5" />}
                    {card.icon === 'layers' && <Layers className="w-3.5 h-3.5" />}
                    {card.icon === 'sparkles' && <Sparkles className="w-3.5 h-3.5" />}
                  </span>
                </div>

                <div className="mt-9">
                  <p className="font-display text-sm font-extrabold leading-tight drop-shadow">
                    {card.title}
                  </p>
                  <p className="mt-1 font-mono text-[9px] text-white/85 leading-snug">
                    {card.metric}
                  </p>
                </div>

                <div className="mt-4 h-1 w-full rounded-full bg-white/25 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-white/90" />
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}
