import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Film,
  Globe,
  Layers,
  Monitor,
  Play,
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
import { ClipReveal, MaskReveal, MOTION_EASE } from './MotionReveal'

interface PortfolioSectionProps {
  activeTab: PortfolioTab
  onTabChange: (tab: PortfolioTab) => void
}

type VideoSubFilter = 'all' | 'amv-gmv' | 'event'

function ProjectBrowserFrame({ project }: { project: DevProject }) {
  const shortHost = project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a0a0d] flex flex-col">
      <div className="relative z-10 flex items-center justify-between gap-2 bg-[#111115] px-3.5 py-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
        <span className="truncate font-mono text-[10px] text-zinc-400 max-w-[70%]">
          {shortHost}
        </span>
        <span className="font-mono text-[10px] text-zinc-500 shrink-0">
          {project.year}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#050506]">
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

function VideoFrameCard({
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
      className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10]"
    >
      {edit.thumbnail && (
        <img
          src={edit.thumbnail}
          alt={edit.title}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.04] ${
            isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}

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
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20 transition-opacity duration-300 ${
          isHovered && isPlaying ? 'opacity-25' : 'opacity-100'
        }`}
      />

      {/* Minimal Top Meta */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90">
        <span className="rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md border border-white/10">
          {edit.category}
        </span>
        <span className="rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md border border-white/10">
          {edit.format}
        </span>
      </div>

      {/* Subtle Bottom Preview Status */}
      {edit.previewVideo && (
        <div
          className={`pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md border border-white/15 transition-all duration-300 ${
            isHovered && isPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
          }`}
        >
          Playing Preview
        </div>
      )}

      {/* Clean Center Play Trigger */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isHovered && isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-black">
          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
        </div>
      </div>
    </div>
  )

  if (featured) {
    return (
      <ClipReveal delay={0.04}>
        <article
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-10 border-b border-white/10"
        >
          <div className="lg:col-span-7">{mediaFrame}</div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Featured Edit
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {edit.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {edit.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {edit.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => onSelect(edit)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  Watch Edit
                </button>
              </Magnetic>
              <a
                href={edit.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
              >
                Instagram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </article>
      </ClipReveal>
    )
  }

  return (
    <ClipReveal delay={(idx % 2) * 0.08}>
      <article
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group flex h-full flex-col"
      >
        {mediaFrame}

        <div className="flex flex-1 flex-col pt-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
              {edit.title}
            </h3>
            <a
              href={edit.instagramUrl}
              target="_blank"
              rel="noreferrer"
              title="Open on Instagram"
              className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-zinc-400 transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed flex-1">
            {edit.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.08]">
            <div className="flex flex-wrap gap-1.5">
              {edit.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] uppercase tracking-wider text-zinc-500"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelect(edit)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 transition-colors"
            >
              <Play className="w-3 h-3 fill-white" />
              Watch
            </button>
          </div>
        </div>
      </article>
    </ClipReveal>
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

  const tabs: {
    id: PortfolioTab
    label: string
    count: string
    icon: 'code' | 'film' | 'layers'
  }[] = [
    { id: 'projects', label: 'Web Development', count: String(DEV_PROJECTS.length), icon: 'code' },
    { id: 'videos', label: 'Video Edits', count: String(VIDEO_EDITS.length), icon: 'film' },
    { id: 'skills', label: 'Capabilities', count: String(CAPABILITY_CARDS.length), icon: 'layers' },
  ]

  return (
    <section
      id="portfolio"
      className="relative bg-[#050506] text-white py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Architectural Discipline Switcher (Strict Dev vs Video Edits Separation) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Archive
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              <MaskReveal>
                {activeTab === 'projects'
                  ? 'Web Development Projects'
                  : activeTab === 'videos'
                    ? 'Motion & Video Edits'
                    : 'Core Capabilities'}
              </MaskReveal>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'border-white bg-white text-black'
                      : 'border-white/12 bg-transparent text-zinc-400 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {tab.icon === 'code' && <Code2 className="w-3.5 h-3.5" />}
                  {tab.icon === 'film' && <Film className="w-3.5 h-3.5" />}
                  {tab.icon === 'layers' && <Layers className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? 'text-black/60' : 'text-zinc-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* STRICTLY GROUPED CONTENT PER DISCIPLINE */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {/* GROUP 1: WEB DEVELOPMENT PROJECTS ONLY */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="divide-y divide-white/10"
              >
                {DEV_PROJECTS.map((project, idx) => {
                  const isReversed = idx % 2 === 1
                  return (
                    <ClipReveal
                      key={project.id}
                      delay={idx * 0.06}
                      className={idx === 0 ? 'pb-14 sm:pb-16' : 'py-14 sm:py-16'}
                    >
                      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Real Browser Preview (7 cols) */}
                        <div
                          onClick={() => handleOpenProject(project, 'live')}
                          data-cursor="view"
                          className={`lg:col-span-7 relative h-60 sm:h-80 w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 ${
                            isReversed ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <ProjectBrowserFrame project={project} />
                          <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleOpenProject(project, 'live')
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-zinc-200 transition-colors"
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
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/70 px-4 py-2 text-xs font-semibold text-white hover:border-white transition-colors"
                            >
                              <Monitor className="w-3.5 h-3.5" />
                              Overview
                            </button>
                          </div>
                        </div>

                        {/* Project Case Study Details (5 cols) */}
                        <div
                          className={`lg:col-span-5 flex flex-col justify-between ${
                            isReversed ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                              <span>{project.category}</span>
                              <span>·</span>
                              <span>{project.hostBadge}</span>
                            </div>

                            <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                              {project.title}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-400">
                              {project.subtitle}
                            </p>

                            <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                              {project.shortDescription}
                            </p>

                            <ul className="mt-4 space-y-2">
                              {project.highlights.slice(0, 2).map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2.5 text-xs text-zinc-400"
                                >
                                  <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {project.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-7 flex flex-wrap items-center gap-2.5">
                            <Magnetic strength={0.18}>
                              <button
                                type="button"
                                onClick={() => handleOpenProject(project, 'live')}
                                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
                              >
                                <Globe className="w-3.5 h-3.5" />
                                Live Preview
                              </button>
                            </Magnetic>
                            <button
                              type="button"
                              onClick={() => handleOpenProject(project, 'overview')}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/40"
                            >
                              Details
                            </button>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                            >
                              Visit
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </article>
                    </ClipReveal>
                  )
                })}
              </motion.div>
            )}

            {/* GROUP 2: MOTION & VIDEO EDITS ONLY */}
            {activeTab === 'videos' && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="space-y-10"
              >
                {/* Clean Software & Sub-Filter Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      Edited In
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0d0d10] pl-1.5 pr-3.5 py-1 text-xs font-medium text-white">
                      <img
                        src="/images/logo-after-effects.png"
                        alt="Adobe After Effects"
                        className="h-5 w-5 rounded object-contain"
                      />
                      Adobe After Effects
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0d0d10] pl-1.5 pr-3.5 py-1 text-xs font-medium text-white">
                      <img
                        src="/images/logo-alight-motion.png"
                        alt="Alight Motion"
                        className="h-5 w-5 rounded object-contain"
                      />
                      Alight Motion
                    </span>
                  </div>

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
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          videoFilter === f.id
                            ? 'bg-white text-black'
                            : 'border border-white/12 text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Featured Lead Edit (when All is active) */}
                {videoFilter === 'all' && filteredVideos.length > 0 && (
                  <VideoFrameCard
                    edit={filteredVideos[0]}
                    idx={0}
                    featured
                    onSelect={setSelectedVideo}
                  />
                )}

                {/* Clean 2-Column Cinema Grid for Remaining Edits */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                  {(videoFilter === 'all' ? filteredVideos.slice(1) : filteredVideos).map(
                    (edit, idx) => (
                      <VideoFrameCard
                        key={edit.id}
                        edit={edit}
                        idx={idx}
                        onSelect={setSelectedVideo}
                      />
                    )
                  )}
                </div>
              </motion.div>
            )}

            {/* GROUP 3: CAPABILITIES (CLEANLY SEPARATED BY DISCIPLINE) */}
            {activeTab === 'skills' && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10"
              >
                {CAPABILITY_CARDS.map((card) => (
                  <div
                    key={card.id}
                    className="bg-[#08080a] p-7 sm:p-9 transition-colors hover:bg-[#0e0e12]"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      <span>{card.category}</span>
                      <span>{card.level}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white">
                      {card.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {card.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0c0c0f] text-white shadow-2xl border border-white/12"
            >
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0c0c0f]/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-full bg-white/[0.06] p-1 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setModalMode('overview')}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        modalMode === 'overview'
                          ? 'bg-white text-black'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('live')}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        modalMode === 'live'
                          ? 'bg-white text-black'
                          : 'text-zinc-400 hover:text-white'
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-zinc-400 hover:border-white hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {modalMode === 'overview' ? (
                  <>
                    <div className="h-56 sm:h-80 w-full overflow-hidden rounded-xl border border-white/10">
                      <ProjectBrowserFrame project={selectedProject} />
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {selectedProject.fullDescription}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Key Highlights
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <Check className="w-4 h-4 shrink-0 mt-0.5 text-white" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedProject.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="relative h-[300px] sm:h-[430px] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                      <iframe
                        src={selectedProject.url}
                        title={selectedProject.title}
                        className="h-full w-full bg-white"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-xs text-zinc-400">
                      If the embedded preview is restricted by your browser, use{' '}
                      <strong className="text-white">Visit Live Website</strong> below to open it directly in a new tab.
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center justify-between gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1.5 min-w-0 sm:max-w-[60%]">
                    <span className="font-mono text-xs text-zinc-400 truncate min-w-0">
                      {selectedProject.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(selectedProject.url)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-white hover:text-black transition-colors"
                    >
                      {copiedUrl ? (
                        <>
                          <Check className="w-3 h-3" />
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-colors"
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0c0c0f] text-white shadow-2xl border border-white/12"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#0c0c0f]/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-zinc-400 hover:border-white hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5">
                <div className="relative h-[470px] sm:h-[520px] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                  <iframe
                    src={selectedVideo.embedUrl}
                    title={selectedVideo.title}
                    className="h-full w-full bg-white"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-zinc-300">
                  {selectedVideo.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedVideo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200 transition-colors"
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
