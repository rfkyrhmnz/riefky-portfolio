import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Film, Layers, MoreHorizontal } from 'lucide-react'

export type PortfolioTab = 'projects' | 'videos' | 'skills'

interface FolderShowcase3DProps {
  onSelectTab: (tab: PortfolioTab) => void
}

interface FolderConfig {
  id: PortfolioTab
  count: string
  label: string
  accent: string
  cards: {
    title: string
    tag: string
    gradient: string
    lines: string[]
    image?: string
  }[]
}

const FOLDERS: FolderConfig[] = [
  {
    id: 'projects',
    count: '3',
    label: 'Dev Projects',
    accent: 'from-blue-500 to-sky-400',
    cards: [
      {
        title: 'UM Expo Campus',
        tag: 'VERCEL',
        gradient: 'from-blue-600 via-blue-500 to-sky-400',
        lines: ['10 Fakultas', '80 Prodi'],
        image: '/images/project-um-expo.png',
      },
      {
        title: 'ZibbWash Laundry',
        tag: 'CLOUD',
        gradient: 'from-cyan-600 via-teal-500 to-sky-500',
        lines: ['Live Tracking', 'Full-Stack'],
        image: '/images/project-suga.png',
      },
      {
        title: 'Rack & Route',
        tag: '3D SIM',
        gradient: 'from-indigo-600 via-blue-600 to-cyan-500',
        lines: ['Networking', '3D WebGL'],
        image: '/images/project-rack-route.png',
      },
    ],
  },
  {
    id: 'videos',
    count: 'Soon',
    label: 'Video Edits',
    accent: 'from-violet-500 to-fuchsia-400',
    cards: [
      {
        title: 'Showreel Cut',
        tag: '16:9',
        gradient: 'from-slate-800 via-blue-900 to-sky-700',
        lines: ['00:01:15:00', 'Beat Sync'],
      },
      {
        title: 'TikTok Reels',
        tag: '9:16',
        gradient: 'from-rose-600 via-fuchsia-600 to-indigo-600',
        lines: ['Motion Text', 'Overlay FX'],
      },
      {
        title: 'Aftermovie',
        tag: '4K',
        gradient: 'from-amber-500 via-orange-600 to-rose-600',
        lines: ['Color Grade', 'SFX Layers'],
      },
    ],
  },
  {
    id: 'skills',
    count: '4+',
    label: 'Core Stack',
    accent: 'from-emerald-500 to-cyan-400',
    cards: [
      {
        title: 'React & TS',
        tag: 'DEV',
        gradient: 'from-sky-600 via-blue-600 to-indigo-700',
        lines: ['Motion UI', 'Type-Safe'],
      },
      {
        title: 'Overlays FX',
        tag: 'VISUAL',
        gradient: 'from-purple-600 via-indigo-600 to-blue-600',
        lines: ['Masking', 'Parallax'],
      },
      {
        title: 'Video Suite',
        tag: 'EDIT',
        gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
        lines: ['Timeline', 'Grading'],
      },
    ],
  },
]

export function FolderShowcase3D({ onSelectTab }: FolderShowcase3DProps) {
  const [hoveredId, setHoveredId] = useState<PortfolioTab | null>('projects')

  return (
    <div className="relative mx-auto mt-24 sm:mt-32 max-w-6xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-400">
          Interactive Archive
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
          Hover & Klik Folder untuk Membuka Karya
        </h3>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-end">
        {FOLDERS.map((folder, index) => {
          const isOpen = hoveredId === folder.id
          return (
            <motion.button
              key={folder.id}
              type="button"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(folder.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(folder.id)}
              onClick={() => onSelectTab(folder.id)}
              className="group relative mx-auto w-full max-w-[300px] h-[245px] perspective-1000 text-left focus:outline-none"
            >
              {/* Soft ambient under-glow */}
              <div
                className={`pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr ${folder.accent} opacity-0 blur-2xl transition-opacity duration-500 ${
                  isOpen ? 'opacity-20' : 'group-hover:opacity-20'
                }`}
              />

              {/* Back Folder Plate with top-right Mac-style tab */}
              <div className="relative h-full w-full preserve-3d">
                {/* Folder Tab */}
                <div className="absolute right-0 top-3 h-10 w-[46%] rounded-t-2xl border-t border-x border-white/15 bg-gradient-to-b from-[#2a3142] to-[#1a2030]" />
                {/* Folder Back Body */}
                <div className="absolute inset-x-0 bottom-0 top-10 rounded-2xl rounded-tr-none border border-white/15 bg-gradient-to-b from-[#23293a] via-[#131826] to-[#0b0f1b] shadow-[0_24px_50px_rgba(0,0,0,0.65)]" />

                {/* Peeking 3 Fan-Out Cards Inside Folder */}
                <div className="pointer-events-none absolute inset-x-4 bottom-8 top-6 flex items-end justify-center">
                  {folder.cards.map((card, ci) => {
                    const spreadX = ci === 0 ? -24 : ci === 2 ? 24 : 0
                    const spreadRot = ci === 0 ? -9 : ci === 2 ? 9 : 0
                    const openY = ci === 1 ? -68 : -52
                    const restY = ci === 1 ? -14 : -6
                    const restRot = ci === 0 ? -3 : ci === 2 ? 3 : 0

                    return (
                      <motion.div
                        key={card.title}
                        animate={{
                          y: isOpen ? openY : restY,
                          x: isOpen ? spreadX : ci === 0 ? -8 : ci === 2 ? 8 : 0,
                          rotate: isOpen ? spreadRot : restRot,
                          scale: isOpen ? 1.03 : 0.94,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 22,
                          delay: ci * 0.03,
                        }}
                        style={{ zIndex: ci === 1 ? 15 : 12 }}
                        className={`absolute bottom-3 w-[178px] h-[116px] rounded-xl border border-white/25 bg-gradient-to-br ${card.gradient} p-3 shadow-[0_14px_30px_rgba(0,0,0,0.45)] overflow-hidden`}
                      >
                        {card.image && (
                          <>
                            <img
                              src={card.image}
                              alt={card.title}
                              className="absolute inset-0 h-full w-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/90 via-[#060913]/35 to-black/25" />
                          </>
                        )}
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="rounded bg-black/45 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white/95 backdrop-blur-sm">
                            {card.tag}
                          </span>
                          <span className="flex gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          </span>
                        </div>
                        <p className="relative z-10 mt-3 text-xs font-bold text-white leading-tight drop-shadow">
                          {card.title}
                        </p>
                        <div className="relative z-10 mt-2 flex flex-wrap gap-1">
                          {card.lines.map((line) => (
                            <span
                              key={line}
                              className="rounded-md bg-black/40 px-1.5 py-0.5 text-[9px] text-white/95 backdrop-blur-sm"
                            >
                              {line}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Front Translucent Glass Pocket (Tilts open in 3D!) */}
                <motion.div
                  animate={{
                    rotateX: isOpen ? -28 : 0,
                    y: isOpen ? 6 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                  style={{ transformOrigin: 'bottom center', zIndex: 25 }}
                  className="absolute inset-x-0 bottom-0 h-[156px] rounded-2xl border border-white/18 bg-gradient-to-b from-white/[0.11] via-[#131929]/85 to-[#0b0f1b]/95 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.35)] overflow-hidden"
                >
                  {/* Top bevel notch curve */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                  <div className="flex h-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-blue-300">
                        {folder.id === 'projects' && <Code2 className="w-4 h-4" />}
                        {folder.id === 'videos' && <Film className="w-4 h-4" />}
                        {folder.id === 'skills' && <Layers className="w-4 h-4" />}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-blue-300 transition-colors">
                        Open →
                      </span>
                    </div>

                    <div className="flex items-end justify-between">
                      <div>
                        <p className="font-display text-2xl font-bold text-white leading-none">
                          {folder.count}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-300/80">
                          {folder.label}
                        </p>
                      </div>
                      <span className="flex h-9 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white/75 group-hover:border-blue-400/50 group-hover:bg-blue-500/20 group-hover:text-white transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
