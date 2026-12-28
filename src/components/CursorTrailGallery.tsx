import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, Film, Layers, MousePointer2, Sparkles } from 'lucide-react'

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
    tag: 'DEV · VERCEL',
    gradient: 'from-blue-600 via-blue-500 to-sky-400',
    icon: 'code',
    metric: 'Live Web App',
  },
  {
    title: 'Color Grade 4K',
    tag: 'VIDEO EDITING',
    gradient: 'from-slate-900 via-indigo-900 to-blue-600',
    icon: 'film',
    metric: '00:01:15:24',
  },
  {
    title: 'ZibbWash App',
    tag: 'LIVE TRACKING',
    gradient: 'from-cyan-600 via-teal-600 to-sky-500',
    icon: 'layers',
    metric: 'Laundry Web App',
  },
  {
    title: 'Overlay & Mask',
    tag: 'MOTION FX',
    gradient: 'from-rose-600 via-fuchsia-600 to-indigo-600',
    icon: 'sparkles',
    metric: '60 FPS Smooth',
  },
  {
    title: 'Rack & Route',
    tag: 'DEV · VERCEL',
    gradient: 'from-cyan-600 via-teal-500 to-emerald-500',
    icon: 'code',
    metric: 'Routing UI',
  },
  {
    title: 'Beat Sync Cuts',
    tag: 'TIMELINE',
    gradient: 'from-amber-500 via-orange-600 to-rose-600',
    icon: 'film',
    metric: 'Reels & TikTok',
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

    if (!force && dist < 85) return
    lastPosRef.current = { x, y }
    setHasInteracted(true)

    const uid = ++counterRef.current
    const rotation = ((uid % 7) - 3) * 4.2
    const cardIndex = uid % TRAIL_CARDS.length

    setTrails((prev) => [...prev.slice(-7), { uid, x, y, rotation, cardIndex }])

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
        className="relative mx-auto flex h-[290px] sm:h-[420px] w-full max-w-6xl cursor-crosshair items-center justify-center px-6 select-none"
      >
        {/* Ambient Center Prompt */}
        <motion.div
          animate={{ opacity: hasInteracted ? 0.32 : 0.92 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none relative z-10 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md">
            <MousePointer2 className="w-3.5 h-3.5 text-blue-600" />
            Gerakkan kursor atau sentuh &amp; geser di area ini
          </div>
          <p className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900/80">
            Interactive Trail Overlay
          </p>
          <p className="mt-1.5 font-mono text-xs text-slate-500">
            DEV FRAMES × VIDEO EDITING SNAPSHOTS
          </p>
        </motion.div>

        {/* Floating Cursor-Spawned Tilted Cards (Exact Reference Frame #17!) */}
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

                <div className="mt-10">
                  <p className="font-display text-sm font-extrabold leading-tight drop-shadow">
                    {card.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-white/85">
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
