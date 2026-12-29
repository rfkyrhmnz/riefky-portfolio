import { useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Film,
  Globe,
  Layers,
  Monitor,
  Play,
  Sparkles,
  X,
} from 'lucide-react'
import {
  CAPABILITY_CARDS,
  DEV_PROJECTS,
  VIDEO_EDITS,
  type DevProject,
  type VideoEditItem,
} from '../data/portfolioData'
import type { PortfolioTab } from './AboutSection'
import { Magnetic } from './Magnetic'
import { HoloCard } from './HoloCard'

interface PortfolioSectionProps {
  activeTab: PortfolioTab
  onTabChange: (tab: PortfolioTab) => void
}

type VideoSubFilter = 'all' | 'amv-gmv' | 'event'

function ProjectBrowserFrame({ project }: { project: DevProject }) {
  const shortHost = project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#04060c] flex flex-col">
      <div className="relative z-10 flex items-center justify-between gap-2 bg-[#0b101e] px-3.5 py-2.5 border-b border-cyan-400/15">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </div>
        <span className="truncate rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-cyan-100/85 max-w-[68%]">
          {shortHost}
        </span>
        <span className="flex items-center gap-1 shrink-0 font-mono text-[9px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          ONLINE
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#04060c]">
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 cinema-scanlines opacity-25" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#04060c]/70 to-transparent" />
      </div>
    </div>
  )
}

function VideoCinemaCard({
  edit,
  idx,
  featured = false,
  onSelect,
}: {
  edit: VideoEditItem
  idx: number
  featured?: boolean
  onSelect: (edit: VideoEditItem) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (!edit.previewVideo) return
    if (!shouldLoadVideo) {
      setShouldLoadVideo(true)
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setIsPlaying(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  const mediaFrame = (
    <div
      onClick={() => onSelect(edit)}
      data-cursor="play"
      className={`relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br ${edit.accent}`}
    >
      {edit.thumbnail ? (
        <>
          <img
            src={edit.thumbnail}
            alt={edit.title}
            loading="lazy"
            className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
              isPlaying ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {shouldLoadVideo && edit.previewVideo && (
            <video
              ref={videoRef}
              src={edit.previewVideo}
              muted
              loop
              playsInline
              autoPlay
              onPlaying={() => {
                if (isHovered) setIsPlaying(true)
              }}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
                isHovered && isPlaying ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          <div className="pointer-events-none absolute inset-0 cinema-scanlines opacity-30" />
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060c]/85 via-[#04060c]/15 to-black/30 transition-opacity duration-300 ${
              isHovered && isPlaying ? 'opacity-35' : 'opacity-100'
            }`}
          />
        </>
      ) : (
        <div className="relative h-full w-full flex flex-col items-center justify-center p-6 text-white">
          <Sparkles className="w-5 h-5 text-cyan-300" />
          <p className="mt-2 font-display text-xl font-bold">{edit.title}</p>
        </div>
      )}

      {/* Top HUD Meta Pills */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white">
        <span className="rounded-lg bg-black/65 px-2.5 py-1 backdrop-blur-md border border-cyan-300/25 text-cyan-100">
          {edit.category}
        </span>
        <span className="rounded-lg bg-black/65 px-2.5 py-1 backdrop-blur-md border border-white/15 text-slate-200">
          {edit.format}
        </span>
      </div>

      {/* Live Preview Active Indicator with Animated Neon Equalizer */}
      {edit.previewVideo && (
        <div
          className={`pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border border-cyan-300/45 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200 backdrop-blur-md shadow-[0_0_16px_rgba(34,211,238,0.3)] transition-all duration-300 ${
            isHovered && isPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
          }`}
        >
          <span className="flex items-end gap-0.5 h-2.5">
            {[0.6, 1, 0.45, 0.9].map((h, i) => (
              <span
                key={i}
                style={
                  {
                    height: `${Math.round(h * 100)}%`,
                    '--eq-dur': `${0.55 + i * 0.12}s`,
                    '--eq-delay': `${i * 0.08}s`,
                  } as CSSProperties
                }
                className="w-0.5 rounded-full bg-cyan-300 animate-eq"
              />
            ))}
          </span>
          Live Preview
        </div>
      )}

      {/* Centered Holographic Play Orb */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isHovered && isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/55 bg-black/55 text-cyan-200 backdrop-blur-md shadow-[0_0_28px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-violet-500 group-hover:text-slate-950 group-hover:border-cyan-200">
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </div>
      </div>
    </div>
  )

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <HoloCard
          tiltStrength={3}
          glowColor="rgba(34, 211, 238, 0.22)"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="group shadow-[0_24px_75px_rgba(0,0,0,0.65)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center p-4 sm:p-6">
            <div className="lg:col-span-7">{mediaFrame}</div>

            <div className="lg:col-span-5 flex flex-col justify-between px-1 sm:px-2 py-1">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-200">
                  <Sparkles className="w-3 h-3" />
                  Featured Reel
                </span>
                <h4 className="mt-3.5 font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-200 transition-colors">
                  {edit.title}
                </h4>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {edit.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {edit.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={() => onSelect(edit)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.4)] transition-all hover:brightness-110 active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950" />
                    Watch Edit
                  </button>
                </Magnetic>
                <a
                  href={edit.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  Instagram
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </HoloCard>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
      className="h-full"
    >
      <HoloCard
        tiltStrength={5}
        glowColor="rgba(139, 92, 246, 0.2)"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="flex h-full flex-col p-3.5 sm:p-4">
          {mediaFrame}

          <div className="flex flex-1 flex-col pt-4 px-1">
            <h4 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
              {edit.title}
            </h4>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed flex-1">
              {edit.description}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {edit.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between gap-2">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => onSelect(edit)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs font-bold text-cyan-200 transition-all hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 hover:text-slate-950 hover:border-transparent active:scale-95"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Watch Edit
                </button>
              </Magnetic>
              <a
                href={edit.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Instagram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </HoloCard>
    </motion.div>
  )
}

export function PortfolioSection({
  activeTab,
  onTabChange,
}: PortfolioSectionProps) {
  const [videoFilter, setVideoFilter] = useState<VideoSubFilter>('all')
  const [selectedProject, setSelectedProject] = useState<DevProject | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<VideoEditItem | null>(null)
  const [modalMode, setModalMode] = useState<'overview' | 'live'>('overview')
  const [copiedUrl, setCopiedUrl] = useState(false)

  const handleOpenProject = (
    project: DevProject,
    initialMode: 'overview' | 'live' = 'overview'
  ) => {
    setModalMode(initialMode)
    setCopiedUrl(false)
    setSelectedProject(project)
  }

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedUrl(true)
      setTimeout(() => setCopiedUrl(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  const filteredVideos = VIDEO_EDITS.filter((v) => {
    if (videoFilter === 'all') return true
    if (videoFilter === 'amv-gmv') {
      return v.category.includes('GMV') || v.category.includes('AMV')
    }
    return v.category.includes('Event') || v.category.includes('Documentary')
  })

  const showVideos = activeTab === 'all' || activeTab === 'videos'
  const showProjects = activeTab === 'all' || activeTab === 'projects'
  const showSkills = activeTab === 'all' || activeTab === 'skills'

  const tabs: { id: PortfolioTab; label: string; count?: string }[] = [
    { id: 'all', label: 'All Work' },
    { id: 'videos', label: 'Motion & VFX', count: String(VIDEO_EDITS.length) },
    { id: 'projects', label: 'Web Apps', count: String(DEV_PROJECTS.length) },
    { id: 'skills', label: 'Capabilities', count: String(CAPABILITY_CARDS.length) },
  ]

  return (
    <section
      id="portfolio"
      className="relative z-10 bg-cyber-void/90 text-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-28 left-[-12%] h-[440px] w-[440px] rounded-full bg-cyan-500/[0.08] blur-[155px]" />
      <div className="pointer-events-none absolute bottom-32 right-[-12%] h-[460px] w-[460px] rounded-full bg-violet-600/[0.1] blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Top Futuristic Showcase Header + Plasma Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-cyan-400/15">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-300">
              Featured Archive
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              <span className="text-chrome">Motion Reels &amp;</span>{' '}
              <span className="text-solar-plasma">Web Systems</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-cyan-400/20 bg-[#080d1a]/90 p-1.5 backdrop-blur-xl">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-[13px] font-semibold transition-colors ${
                    isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cyberWorkFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_22px_rgba(34,211,238,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  {tab.count && (
                    <span
                      className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? 'bg-slate-950/20 text-slate-950 font-bold'
                          : 'bg-white/[0.08] text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 space-y-20 sm:space-y-24">
          {/* SECTION A: MOTION & VFX CINEMA THEATER */}
          {showVideos && (
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                    <Film className="w-6 h-6 text-cyan-400" />
                    Motion &amp; VFX Theater
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/30 bg-indigo-500/12 pl-1.5 pr-3 py-1 text-[11px] font-semibold text-indigo-100">
                      <img
                        src="/images/logo-after-effects.png"
                        alt="Adobe After Effects"
                        className="h-4 w-4 rounded object-contain"
                      />
                      After Effects
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/12 pl-1.5 pr-3 py-1 text-[11px] font-semibold text-emerald-100">
                      <img
                        src="/images/logo-alight-motion.png"
                        alt="Alight Motion"
                        className="h-4 w-4 rounded object-contain"
                      />
                      Alight Motion
                    </span>
                  </div>
                </div>

                {/* Sub-category filter pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: `All (${VIDEO_EDITS.length})` },
                      { id: 'amv-gmv', label: 'AMV & GMV (4)' },
                      { id: 'event', label: 'Event & Aftermovie (3)' },
                    ] as { id: VideoSubFilter; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setVideoFilter(f.id)}
                      className={`rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                        videoFilter === f.id
                          ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                          : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                {videoFilter === 'all' && filteredVideos.length > 0 && (
                  <VideoCinemaCard
                    edit={filteredVideos[0]}
                    idx={0}
                    featured
                    onSelect={setSelectedVideo}
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {(videoFilter === 'all' ? filteredVideos.slice(1) : filteredVideos).map(
                    (edit, idx) => (
                      <VideoCinemaCard
                        key={edit.id}
                        edit={edit}
                        idx={idx}
                        onSelect={setSelectedVideo}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SECTION B: WEB ENGINEERING 3D HOLOGRAPHIC STAGE */}
          {showProjects && (
            <div>
              <div className="mb-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                  <Code2 className="w-6 h-6 text-violet-400" />
                  Web Engineering Systems
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                  Production web applications engineered with live cloud deployment and interactive previews.
                </p>
              </div>

              <div className="space-y-7 sm:space-y-9">
                {DEV_PROJECTS.map((project, idx) => {
                  const isReversed = idx % 2 === 1
                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55 }}
                    >
                      <HoloCard
                        tiltStrength={3}
                        glowColor={
                          idx % 2 === 0
                            ? 'rgba(34, 211, 238, 0.2)'
                            : 'rgba(139, 92, 246, 0.22)'
                        }
                        className="group shadow-[0_24px_70px_rgba(0,0,0,0.58)]"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-4 sm:p-6">
                          {/* Browser Preview Deck (7 cols) */}
                          <div
                            onClick={() => handleOpenProject(project, 'live')}
                            data-cursor="view"
                            className={`lg:col-span-7 relative h-60 sm:h-80 w-full cursor-pointer overflow-hidden rounded-2xl border border-cyan-400/20 shadow-inner ${
                              isReversed ? 'lg:order-2' : 'lg:order-1'
                            }`}
                          >
                            <ProjectBrowserFrame project={project} />
                            <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-[#04060c]/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleOpenProject(project, 'live')
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.5)] hover:brightness-110 transition-all"
                              >
                                <Globe className="w-3.5 h-3.5" />
                                Live Preview
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleOpenProject(project, 'overview')
                                }}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/75 px-4 py-2 text-xs font-bold text-white backdrop-blur-md hover:border-cyan-300 transition-colors"
                              >
                                <Monitor className="w-3.5 h-3.5 text-cyan-300" />
                                Details
                              </button>
                            </div>
                          </div>

                          {/* Details Column (5 cols) */}
                          <div
                            className={`lg:col-span-5 flex flex-col justify-between px-1 ${
                              isReversed ? 'lg:order-1' : 'lg:order-2'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-200">
                                  {project.category}
                                </span>
                                <span className="font-mono text-[11px] text-slate-400">
                                  {project.hostBadge} · {project.year}
                                </span>
                              </div>

                              <h4 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-200 transition-colors">
                                {project.title}
                              </h4>
                              <p className="mt-1 text-xs font-mono text-violet-300">
                                {project.subtitle}
                              </p>
                              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {project.shortDescription}
                              </p>

                              <ul className="mt-4 space-y-1.5">
                                {project.highlights.slice(0, 2).map((h) => (
                                  <li
                                    key={h}
                                    className="flex items-start gap-2 text-xs text-slate-400"
                                  >
                                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-cyan-400" />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {project.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                              <Magnetic strength={0.18}>
                                <button
                                  type="button"
                                  onClick={() => handleOpenProject(project, 'live')}
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.38)] transition-all hover:brightness-110 active:scale-95"
                                >
                                  <Globe className="w-3.5 h-3.5" />
                                  Live Preview
                                </button>
                              </Magnetic>
                              <button
                                type="button"
                                onClick={() => handleOpenProject(project, 'overview')}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                              >
                                Details
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-xl border border-white/10 px-3 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white hover:border-white/25"
                              >
                                Visit
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </HoloCard>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}

          {/* SECTION C: CAPABILITIES REACTOR GRID */}
          {showSkills && (
            <div>
              <div className="mb-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
                  <Layers className="w-6 h-6 text-cyan-400" />
                  Core Capabilities
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {CAPABILITY_CARDS.map((card, idx) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="h-full"
                  >
                    <HoloCard
                      tiltStrength={4.5}
                      glowColor={
                        idx % 2 === 0
                          ? 'rgba(34, 211, 238, 0.2)'
                          : 'rgba(139, 92, 246, 0.22)'
                      }
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-200">
                            {card.category}
                          </span>
                          <span className="font-mono text-[11px] text-violet-300">
                            {card.level}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-xl font-bold text-white">
                          {card.name}
                        </h4>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                          {card.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {card.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </HoloCard>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* WEB PROJECT DETAIL & LIVE INTERACTIVE PREVIEW MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02040a]/85 p-3 sm:p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#080d1a] text-white shadow-[0_30px_100px_rgba(0,0,0,0.75),0_0_40px_rgba(34,211,238,0.12)] border border-cyan-400/25"
            >
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080d1a]/95 px-4 sm:px-6 py-3.5 sm:py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl bg-white/[0.06] p-1 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setModalMode('overview')}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        modalMode === 'overview'
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('live')}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        modalMode === 'live'
                          ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-sm'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      Live Preview
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close modal"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                {modalMode === 'overview' ? (
                  <>
                    <div className="h-56 sm:h-80 w-full overflow-hidden rounded-2xl border border-cyan-400/20">
                      <ProjectBrowserFrame project={selectedProject} />
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
                      {selectedProject.fullDescription}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                        Key Highlights
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-300">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedProject.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="relative h-[300px] sm:h-[430px] w-full overflow-hidden rounded-2xl border border-cyan-400/25 bg-slate-950">
                      <iframe
                        src={selectedProject.url}
                        title={selectedProject.title}
                        className="h-full w-full bg-white"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-xs text-slate-400">
                      If the embedded preview is restricted by your browser, use{' '}
                      <strong className="text-white">Visit Live Website</strong> below to open it directly in a new tab.
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 min-w-0 sm:max-w-[60%]">
                    <span className="font-mono text-xs text-slate-300 truncate min-w-0">
                      {selectedProject.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(selectedProject.url)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-cyan-400 hover:text-slate-950 transition-colors"
                    >
                      {copiedUrl ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.4)] hover:brightness-110 transition-all"
                  >
                    Visit Live Website
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOTION VFX VIDEO PLAYER OVERLAY MODAL */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02040a]/85 p-3 sm:p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#080d1a] text-white shadow-[0_30px_100px_rgba(0,0,0,0.75),0_0_40px_rgba(139,92,246,0.16)] border border-cyan-400/25"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#080d1a]/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    {selectedVideo.category}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {selectedVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5">
                <div className="relative h-[470px] sm:h-[520px] w-full overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#04060c]">
                  <iframe
                    src={selectedVideo.embedUrl}
                    title={selectedVideo.title}
                    className="h-full w-full bg-white"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {selectedVideo.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedVideo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex justify-end">
                  <a
                    href={selectedVideo.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.4)] hover:brightness-110 transition-all"
                  >
                    Watch Full Resolution on Instagram
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
