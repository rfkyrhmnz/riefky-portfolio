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
    <div className="relative h-full w-full overflow-hidden bg-slate-900 flex flex-col">
      <div className="relative z-10 flex items-center justify-between gap-2 bg-slate-950 px-3.5 py-2.5 border-b border-white/10">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="truncate rounded-md bg-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 max-w-[68%]">
          {shortHost}
        </span>
        <span className="font-mono text-[10px] text-emerald-400 shrink-0">
          Live
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-slate-950">
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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

  const isEvent = edit.category.includes('Event') || edit.category.includes('Documentary')

  const mediaFrame = (
    <div
      onClick={() => onSelect(edit)}
      data-cursor="play"
      className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-950 shadow-[0_12px_32px_rgba(15,23,42,0.1)]"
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
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-black/20 transition-opacity duration-300 ${
          isHovered && isPlaying ? 'opacity-20' : 'opacity-100'
        }`}
      />

      {/* Crisp Top Category & Format Tags */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white">
        <span
          className={`rounded-full px-2.5 py-1 backdrop-blur-md font-semibold ${
            isEvent ? 'bg-emerald-600/85' : 'bg-orange-500/90'
          }`}
        >
          {edit.category}
        </span>
        <span className="rounded-full bg-black/55 px-2.5 py-1 backdrop-blur-md border border-white/15">
          {edit.format}
        </span>
      </div>

      {/* Live Preview Playing Badge */}
      {edit.previewVideo && (
        <div
          className={`pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950 shadow-md transition-all duration-300 ${
            isHovered && isPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
          Playing Preview
        </div>
      )}

      {/* Vibrant Center Play Button */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isHovered && isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-[0_12px_30px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white">
          <Play className="w-5 h-5 fill-current ml-0.5" />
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
          className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-3xl border border-slate-900/[0.08] bg-white p-4 sm:p-6 shadow-[0_16px_45px_rgba(15,23,42,0.06)]"
        >
          <div className="lg:col-span-7">{mediaFrame}</div>

          <div className="lg:col-span-5 flex flex-col justify-between px-1">
            <div>
              <span className="inline-block rounded-full bg-orange-100 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-orange-700">
                Featured Edit
              </span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                {edit.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {edit.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {edit.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => onSelect(edit)}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_22px_rgba(249,115,22,0.3)] transition-colors hover:bg-orange-600"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  Watch Edit
                </button>
              </Magnetic>
              <a
                href={edit.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-orange-300 hover:text-orange-600"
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
        className="group flex h-full flex-col rounded-3xl border border-slate-900/[0.08] bg-white p-4 shadow-[0_12px_36px_rgba(15,23,42,0.05)] transition-all hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)]"
      >
        {mediaFrame}

        <div className="flex flex-1 flex-col pt-4 px-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-950 group-hover:text-orange-600 transition-colors">
              {edit.title}
            </h3>
            <a
              href={edit.instagramUrl}
              target="_blank"
              rel="noreferrer"
              title="Open on Instagram"
              className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-orange-500 hover:bg-orange-500 hover:text-white"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
            {edit.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {edit.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSelect(edit)}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange-500"
            >
              <Play className="w-3 h-3 fill-white" />
              Watch Edit
            </button>
            <a
              href={edit.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-slate-500 hover:text-orange-600 transition-colors"
            >
              Open Reel →
            </a>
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
    activeClass: string
  }[] = [
    {
      id: 'projects',
      label: 'Web Development',
      count: String(DEV_PROJECTS.length),
      icon: 'code',
      activeClass: 'bg-blue-600 text-white border-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.28)]',
    },
    {
      id: 'videos',
      label: 'Video Edits',
      count: String(VIDEO_EDITS.length),
      icon: 'film',
      activeClass: 'bg-orange-500 text-white border-orange-500 shadow-[0_8px_24px_rgba(249,115,22,0.28)]',
    },
    {
      id: 'skills',
      label: 'Capabilities',
      count: String(CAPABILITY_CARDS.length),
      icon: 'layers',
      activeClass: 'bg-slate-950 text-white border-slate-950 shadow-[0_8px_24px_rgba(15,23,42,0.2)]',
    },
  ]

  return (
    <section
      id="portfolio"
      className="relative bg-motion-studio text-slate-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Discipline Group Switcher (Dev strictly separate from Video Edits!) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-900/10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              {activeTab === 'projects'
                ? 'Development Showcase'
                : activeTab === 'videos'
                  ? 'Motion & VFX Archive'
                  : 'Skills & Focus'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-slate-950">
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
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? tab.activeClass
                      : 'border-slate-900/12 bg-white text-slate-700 hover:border-slate-900/35 hover:text-slate-950'
                  }`}
                >
                  {tab.icon === 'code' && <Code2 className="w-3.5 h-3.5" />}
                  {tab.icon === 'film' && <Film className="w-3.5 h-3.5" />}
                  {tab.icon === 'layers' && <Layers className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* STRICTLY GROUPED CONTENT */}
        <div className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            {/* GROUP 1: WEB DEVELOPMENT PROJECTS ONLY */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="space-y-8"
              >
                {DEV_PROJECTS.map((project, idx) => {
                  const isReversed = idx % 2 === 1
                  return (
                    <ClipReveal key={project.id} delay={idx * 0.06}>
                      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-3xl border border-slate-900/[0.08] bg-white p-4 sm:p-6 shadow-[0_14px_45px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)]">
                        {/* Real Browser Preview (7 cols) */}
                        <div
                          onClick={() => handleOpenProject(project, 'live')}
                          data-cursor="view"
                          className={`lg:col-span-7 relative h-60 sm:h-80 w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 ${
                            isReversed ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <ProjectBrowserFrame project={project} />
                          <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-slate-950/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleOpenProject(project, 'live')
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg hover:bg-blue-500 transition-colors"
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
                              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-950 shadow-lg hover:bg-slate-100 transition-colors"
                            >
                              <Monitor className="w-3.5 h-3.5 text-blue-600" />
                              Overview
                            </button>
                          </div>
                        </div>

                        {/* Project Case Study Details (5 cols) */}
                        <div
                          className={`lg:col-span-5 flex flex-col justify-between px-1 ${
                            isReversed ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full bg-blue-50 border border-blue-100 px-3 py-0.5 text-[11px] font-bold text-blue-700">
                                {project.category}
                              </span>
                              <span className="font-mono text-[11px] text-slate-400">
                                {project.hostBadge} · {project.year}
                              </span>
                            </div>

                            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 group-hover:text-blue-600 transition-colors">
                              {project.title}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm font-semibold text-blue-600/85">
                              {project.subtitle}
                            </p>

                            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                              {project.shortDescription}
                            </p>

                            <ul className="mt-4 space-y-2">
                              {project.highlights.slice(0, 2).map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2 text-xs text-slate-600"
                                >
                                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                    <Check className="w-2.5 h-2.5" />
                                  </span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {project.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                            <Magnetic strength={0.18}>
                              <button
                                type="button"
                                onClick={() => handleOpenProject(project, 'live')}
                                className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.28)] transition-colors hover:bg-blue-700"
                              >
                                <Globe className="w-3.5 h-3.5" />
                                Live Preview
                              </button>
                            </Magnetic>
                            <button
                              type="button"
                              onClick={() => handleOpenProject(project, 'overview')}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
                            >
                              Details
                            </button>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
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
                className="space-y-8"
              >
                {/* Official Software & Sub-Filter Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Edited In
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white pl-1.5 pr-3.5 py-1 text-xs font-bold text-indigo-950 shadow-sm">
                      <img
                        src="/images/logo-after-effects.png"
                        alt="Adobe After Effects"
                        className="h-5 w-5 rounded object-contain"
                      />
                      Adobe After Effects
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white pl-1.5 pr-3.5 py-1 text-xs font-bold text-emerald-950 shadow-sm">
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
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                          videoFilter === f.id
                            ? 'bg-orange-500 text-white shadow-sm'
                            : 'border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-600'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Featured Lead Edit */}
                {videoFilter === 'all' && filteredVideos.length > 0 && (
                  <VideoFrameCard
                    edit={filteredVideos[0]}
                    idx={0}
                    featured
                    onSelect={setSelectedVideo}
                  />
                )}

                {/* 2-Column Cinema Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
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

            {/* GROUP 3: CAPABILITIES */}
            {activeTab === 'skills' && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {CAPABILITY_CARDS.map((card) => {
                  const isMotion = card.category === 'Motion & VFX'
                  return (
                    <div
                      key={card.id}
                      className="rounded-3xl border border-slate-900/[0.08] bg-white p-7 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(15,23,42,0.09)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            isMotion
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {card.category}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {card.level}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                        {card.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {card.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white text-slate-950 shadow-2xl border border-slate-200"
            >
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-full bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setModalMode('overview')}
                      className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                        modalMode === 'overview'
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('live')}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                        modalMode === 'live'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {modalMode === 'overview' ? (
                  <>
                    <div className="h-56 sm:h-80 w-full overflow-hidden rounded-2xl border border-slate-200">
                      <ProjectBrowserFrame project={selectedProject} />
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {selectedProject.fullDescription}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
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
                      If the embedded preview is restricted by your browser, use{' '}
                      <strong className="text-slate-900">Visit Live Website</strong> below to open it directly in a new tab.
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center justify-between gap-2 rounded-full bg-slate-50 border border-slate-200 px-3.5 py-1.5 min-w-0 sm:max-w-[60%]">
                    <span className="font-mono text-xs text-slate-600 truncate min-w-0">
                      {selectedProject.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(selectedProject.url)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-600 transition-colors"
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-slate-950 shadow-2xl border border-slate-200"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-500">
                    {selectedVideo.category}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                    {selectedVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-950 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5">
                <div className="relative h-[470px] sm:h-[520px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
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
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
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
