import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Code2, Film, Layers, Sparkles, Terminal } from 'lucide-react'
import type { PortfolioTab } from './AboutSection'
import { HoloCard } from './HoloCard'

interface SpotlightItem {
  id: string
  title: string
  category: string
  summary: string
  metrics: string
  image: string
  targetTab: PortfolioTab
  icon: 'film' | 'sparkles' | 'code' | 'layers'
}

const SPOTLIGHTS: SpotlightItem[] = [
  {
    id: 'amv-gmv',
    title: 'AMV & GMV Motion VFX',
    category: 'After Effects · Alight Motion',
    summary:
      'Beat-synced gameplay and anime edits built with kinetic typography, 3D camera movement, smooth velocity curves, and layered glow compositing.',
    metrics: '4 Featured Edits',
    image: '/images/video-edit-1.jpg',
    targetTab: 'videos',
    icon: 'film',
  },
  {
    id: 'event-recap',
    title: 'Event & Documentary Aftermovies',
    category: 'Narrative Pacing · Motion Overlays',
    summary:
      'Story-driven community workshop recaps and closing project documentaries elevated with double-exposure blends, animated social cards, and directional motion graphics.',
    metrics: '3 UM BBM 2026 Reels',
    image: '/images/video-edit-7.jpg',
    targetTab: 'videos',
    icon: 'sparkles',
  },
  {
    id: 'web-portals',
    title: 'Interactive Web Applications',
    category: 'React · TypeScript · Tailwind',
    summary:
      'Production-ready campus discovery portals and cloud full-stack service platforms engineered for speed, responsive ergonomics, and clean architecture.',
    metrics: 'UM Expo & ZibbWash',
    image: '/images/project-um-expo.png',
    targetTab: 'projects',
    icon: 'code',
  },
  {
    id: '3d-simulation',
    title: '3D Browser Simulations',
    category: 'WebGL · Interactive Learning',
    summary:
      'Browser-native 3D computer networking environments built for Informatics students to practice topology design, IP routing, and VLAN troubleshooting.',
    metrics: 'Rack & Route 3D Lab',
    image: '/images/project-rack-route.png',
    targetTab: 'projects',
    icon: 'layers',
  },
]

interface DisciplineSpotlightProps {
  onSelectTab: (tab: PortfolioTab) => void
}

export function DisciplineSpotlight({ onSelectTab }: DisciplineSpotlightProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = SPOTLIGHTS[activeIdx]

  const renderIcon = (icon: SpotlightItem['icon']) => {
    switch (icon) {
      case 'film':
        return <Film className="w-4 h-4" />
      case 'sparkles':
        return <Sparkles className="w-4 h-4" />
      case 'code':
        return <Code2 className="w-4 h-4" />
      case 'layers':
        return <Layers className="w-4 h-4" />
    }
  }

  return (
    <section className="relative z-10 bg-[#050812]/92 text-white py-20 sm:py-28 border-t border-cyan-400/15 overflow-hidden">
      <div className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-violet-600/[0.12] blur-[150px]" />
      <div className="pointer-events-none absolute left-[-10%] top-1/3 h-[340px] w-[340px] rounded-full bg-cyan-500/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-violet-300">
              <Terminal className="w-3 h-3" />
              Production Matrix
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              <span className="text-chrome">Two Disciplines.</span>{' '}
              <span className="text-solar-plasma">One Visual Engine.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-slate-400 leading-relaxed">
            Hover or tap any discipline below to inspect live visual output across web engineering and motion VFX.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* LEFT: Interactive Cyber Command Rows (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            {SPOTLIGHTS.map((item, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx)
                    onSelectTab(item.targetTab)
                  }}
                  data-cursor="open"
                  className={`group w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 focus:outline-none ${
                    isActive
                      ? 'border-cyan-400/50 bg-gradient-to-r from-cyan-500/[0.12] via-[#0b1122]/90 to-violet-500/[0.1] shadow-[0_0_32px_rgba(34,211,238,0.14)]'
                      : 'border-white/[0.08] bg-[#080c17]/75 hover:border-white/20 hover:bg-[#0b1020]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                          isActive
                            ? 'border-cyan-300/70 bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                            : 'border-white/10 bg-white/[0.04] text-slate-400 group-hover:text-white'
                        }`}
                      >
                        {renderIcon(item.icon)}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/90">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white">
                          {item.title}
                        </h3>
                        <motion.div
                          initial={false}
                          animate={{
                            height: isActive ? 'auto' : 0,
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.28, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                            {item.summary}
                          </p>
                        </motion.div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                        {item.metrics}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                          isActive
                            ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-300 translate-x-0.5 -translate-y-0.5'
                            : 'border-white/10 text-slate-500'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* RIGHT: 3D Holographic Composition Monitor (5 cols) */}
          <div className="lg:col-span-5">
            <HoloCard
              tiltStrength={6}
              glowColor="rgba(34, 211, 238, 0.26)"
              className="shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
            >
              <div className="p-3.5">
                {/* Monitor Top Bar */}
                <div className="mb-3 flex items-center justify-between px-1.5 font-mono text-[10px] text-cyan-200/80">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                    MONITOR FEED
                  </span>
                  <div className="flex items-end gap-0.5 h-3">
                    {[0.7, 1, 0.5, 0.85, 0.6].map((h, i) => (
                      <span
                        key={i}
                        style={
                          {
                            height: `${Math.round(h * 100)}%`,
                            '--eq-dur': `${0.65 + i * 0.14}s`,
                            '--eq-delay': `${i * 0.08}s`,
                          } as React.CSSProperties
                        }
                        className="w-0.5 rounded-full bg-cyan-300 animate-eq"
                      />
                    ))}
                  </div>
                </div>

                {/* Cross-Fading Scanline Viewport */}
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#050811]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <img
                        src={active.image}
                        alt={active.title}
                        className="h-full w-full object-cover object-center"
                      />
                      <div className="pointer-events-none absolute inset-0 cinema-scanlines opacity-50" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04060c]/95 via-[#04060c]/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-block rounded-md border border-cyan-400/40 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200 backdrop-blur-md">
                          {active.metrics}
                        </span>
                        <p className="mt-1.5 font-display text-lg font-bold text-white">
                          {active.title}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </HoloCard>
          </div>
        </div>
      </div>
    </section>
  )
}
