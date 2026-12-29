import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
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
import type { PortfolioTab } from './FolderShowcase3D'
import { Magnetic } from './Magnetic'

interface PortfolioSectionProps {
  activeTab: PortfolioTab
  onTabChange: (tab: PortfolioTab) => void
}

function ProjectRealPreview({ project }: { project: DevProject }) {
  const shortHost = project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-950 flex flex-col">
      <div className="relative z-10 flex items-center justify-between gap-2 bg-[#0b1020] px-3 py-2 border-b border-white/10">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="truncate rounded-md bg-white/[0.07] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 max-w-[70%]">
          {shortHost}
        </span>
        <span className="flex items-center gap-1 shrink-0 font-mono text-[9px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#060913]">
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" />
      </div>
    </div>
  )
}

function VideoEditCard({
  edit,
  idx,
  onSelect,
}: {
  edit: VideoEditItem
  idx: number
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

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: idx * 0.06 }}
      whileHover={{ y: -6 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col rounded-3xl bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80 transition-shadow hover:shadow-[0_24px_60px_rgba(37,99,235,0.16)]"
    >
      {/* Widescreen Video Thumbnail + Live Silent Hover-Preview */}
      <div
        onClick={() => onSelect(edit)}
        data-cursor="play"
        className={`relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br ${edit.accent}`}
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
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-[#060913]/15 to-black/25 transition-opacity duration-300 ${
                isHovered && isPlaying ? 'opacity-45' : 'opacity-100'
              }`}
            />
          </>
        ) : (
          <div className="relative h-full w-full flex flex-col items-center justify-center p-6 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-sky-200 backdrop-blur-md">
              <Sparkles className="w-3 h-3" />
              Motion VFX Edit
            </span>
            <p className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {edit.title}
            </p>
          </div>
        )}

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white">
          <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-md border border-white/15">
            {edit.category}
          </span>
          <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-md border border-white/15">
            Instagram {edit.format}
          </span>
        </div>

        {/* Live Preview Active Indicator */}
        {edit.previewVideo && (
          <div
            className={`pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 ${
              isHovered && isPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Preview
          </div>
        )}

        {/* Centered Play Overlay Button (fades softly when live clip plays) */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovered && isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:border-blue-400">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Card Details */}
      <div className="flex flex-1 flex-col pt-4 px-1">
        <h3 className="font-display text-xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
          {edit.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
          {edit.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {edit.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => onSelect(edit)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.35)] transition-all hover:brightness-110 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Watch Edit
            </button>
          </Magnetic>

          <a
            href={edit.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
          >
            Instagram
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function PortfolioSection({
  activeTab,
  onTabChange,
}: PortfolioSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [selectedProject, setSelectedProject] = useState<DevProject | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<VideoEditItem | null>(null)
  const [modalMode, setModalMode] = useState<'overview' | 'live'>('overview')
  const [copiedUrl, setCopiedUrl] = useState(false)

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return
    const offset = dir === 'left' ? -380 : 380
    carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' })
  }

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
      // Ignore clipboard failures in restricted contexts
    }
  }

  const tabs: { id: PortfolioTab; label: string; shortLabel: string; badge: string }[] = [
    { id: 'projects', label: 'Web Projects', shortLabel: 'Web', badge: String(DEV_PROJECTS.length) },
    { id: 'videos', label: 'Motion & VFX', shortLabel: 'VFX', badge: String(VIDEO_EDITS.length) },
    { id: 'skills', label: 'Capabilities', shortLabel: 'Skills', badge: String(CAPABILITY_CARDS.length) },
  ]

  return (
    <section
      id="portfolio"
      className="relative bg-topo-light text-slate-900 pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-blue-600">
            Featured Work
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Portfolio
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600">
            A curated showcase of deployed web applications, Motion VFX AMV/GMV edits, and core capabilities.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="mt-9 flex justify-center">
          <div className="grid grid-cols-3 w-full max-w-2xl rounded-2xl bg-white p-2 shadow-[0_14px_45px_rgba(15,23,42,0.09)] border border-slate-200/80">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex flex-col items-center justify-center gap-1 rounded-xl py-3 px-2 text-xs sm:text-sm font-bold transition-colors ${
                    isActive ? 'text-white' : 'text-slate-700 hover:text-blue-600'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="portfolioActiveTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] shadow-[0_8px_24px_rgba(37,99,235,0.38)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.id === 'projects' && <Code2 className="w-4 h-4" />}
                    {tab.id === 'videos' && <Film className="w-4 h-4" />}
                    {tab.id === 'skills' && <Layers className="w-4 h-4" />}
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </span>
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Panels */}
        <div className="relative mt-12">
          <AnimatePresence mode="wait">
            {/* TAB 1: WEB PROJECTS */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  aria-label="Previous project"
                  className="hidden lg:flex absolute -left-5 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition-transform hover:scale-110 active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  aria-label="Next project"
                  className="hidden lg:flex absolute -right-5 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition-transform hover:scale-110 active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div
                  ref={carouselRef}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
                >
                  {DEV_PROJECTS.map((project, idx) => (
                    <motion.article
                      key={project.id}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      whileHover={{ y: -8 }}
                      className="group relative flex flex-col rounded-3xl bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.08)] border border-slate-200/80 transition-shadow hover:shadow-[0_24px_60px_rgba(37,99,235,0.16)]"
                    >
                      <div
                        onClick={() => handleOpenProject(project, 'overview')}
                        data-cursor="view"
                        className="relative h-56 w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200/90 shadow-inner"
                      >
                        <ProjectRealPreview project={project} />

                        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-[#060913]/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleOpenProject(project, 'live')
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg hover:bg-blue-500 transition-colors"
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
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-slate-900 shadow-lg hover:bg-slate-100 transition-colors"
                          >
                            <Monitor className="w-3.5 h-3.5 text-blue-600" />
                            Details
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col pt-4 px-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600">
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            {project.hostBadge}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {project.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Magnetic strength={0.18}>
                              <button
                                type="button"
                                onClick={() => handleOpenProject(project, 'overview')}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.35)] transition-all hover:brightness-110 active:scale-95"
                              >
                                Details
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </Magnetic>
                            <button
                              type="button"
                              onClick={() => handleOpenProject(project, 'live')}
                              title="Open interactive website preview"
                              className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50/70 px-2.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Preview</span>
                            </button>
                          </div>

                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                          >
                            Visit
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 2: MOTION & VFX (REAL AMV / GMV EDITS!) */}
            {activeTab === 'videos' && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs">
                  <span className="font-mono uppercase tracking-[0.18em] text-slate-400">
                    Primary Tools
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/90 pl-1.5 pr-3.5 py-1 font-semibold text-indigo-900 shadow-sm">
                    <img
                      src="/images/logo-after-effects.png"
                      alt="Adobe After Effects"
                      className="h-5 w-5 rounded-md object-contain"
                    />
                    Adobe After Effects
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 pl-1.5 pr-3.5 py-1 font-semibold text-emerald-900 shadow-sm">
                    <img
                      src="/images/logo-alight-motion.png"
                      alt="Alight Motion"
                      className="h-5 w-5 rounded-md object-contain"
                    />
                    Alight Motion
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
                  {VIDEO_EDITS.map((edit, idx) => (
                    <VideoEditCard
                      key={edit.id}
                      edit={edit}
                      idx={idx}
                      onSelect={setSelectedVideo}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 3: CAPABILITIES */}
            {activeTab === 'skills' && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {CAPABILITY_CARDS.map((card, idx) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -5 }}
                    className="rounded-3xl bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.07)] border border-slate-200/80"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                        {card.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {card.level}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-extrabold text-slate-900">
                      {card.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060913]/75 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-[0_30px_90px_rgba(0,0,0,0.45)] border border-slate-200"
            >
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-4 sm:px-6 py-3.5 sm:py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600">
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setModalMode('overview')}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        modalMode === 'overview'
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('live')}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        modalMode === 'live'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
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
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                {modalMode === 'overview' ? (
                  <>
                    <div className="h-56 sm:h-80 w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                      <ProjectRealPreview project={selectedProject} />
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {selectedProject.fullDescription}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Key Highlights
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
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
                          className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="relative h-[300px] sm:h-[430px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
                      <iframe
                        src={selectedProject.url}
                        title={selectedProject.title}
                        className="h-full w-full bg-white"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      If the embedded preview is restricted by your browser, use <strong>Visit Live Website</strong> below to open it directly in a new tab.
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 min-w-0 sm:max-w-[60%]">
                    <span className="font-mono text-xs text-slate-600 truncate min-w-0">
                      {selectedProject.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(selectedProject.url)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-600 transition-colors"
                    >
                      {copiedUrl ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] hover:brightness-110 transition-all"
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

      {/* MOTION VFX VIDEO PLAYER OVERLAY MODAL (OFFICIAL INSTAGRAM EMBED) */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060913]/80 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-[0_30px_90px_rgba(0,0,0,0.5)] border border-slate-200"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600">
                    {selectedVideo.category}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                    {selectedVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5">
                <div className="relative h-[470px] sm:h-[520px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#060913]">
                  <iframe
                    src={selectedVideo.embedUrl}
                    title={selectedVideo.title}
                    className="h-full w-full bg-white"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {selectedVideo.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedVideo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
                  <a
                    href={selectedVideo.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] hover:brightness-110 transition-all"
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
