import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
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
  PROGRAMMING_LANGUAGES,
  VIDEO_EDITS,
  type DevProject,
  type VideoEditItem,
} from '../data/portfolioData'
import type { PortfolioTab } from './AboutSection'
import { LanguageIcon } from './LanguageIcon'
import { Magnetic } from './Magnetic'
import { MotionReveal, MOTION_EASE, ParallaxMedia } from './MotionReveal'
import { RollingText } from './RollingText'
import { ScrollBackdropText } from './ScrollBackdropText'
import { SurfaceCard } from './SurfaceCard'

interface PortfolioSectionProps {
  activeTab: PortfolioTab
  onTabChange: (tab: PortfolioTab) => void
}

type VideoSubFilter = 'all' | 'amv-gmv' | 'motion'

function ProjectBrowserFrame({ project }: { project: DevProject }) {
  const shortHost = project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#090612] flex flex-col">
      <div className="relative z-10 flex items-center justify-between gap-2 bg-[#140e24] px-3.5 py-2.5 border-b border-purple-300/12">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-purple-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </div>
        <span className="truncate rounded-md bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-purple-100/80 max-w-[68%]">
          {shortHost}
        </span>
        <span className="font-mono text-[10px] text-emerald-400 shrink-0">
          Live
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#08060e]">
        <ParallaxMedia intensity={5}>
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </ParallaxMedia>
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
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isInView = useInView(frameRef, { amount: 0.35 })
  const [shouldLoadVideo, setShouldLoadVideo] = useState(featured)
  const [isHovered, setIsHovered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  // Featured edit auto-plays muted loop whenever visible (Desktop & Mobile);
  // other cards play cleanly on hover.
  const shouldPlay = Boolean(edit.previewVideo) && (featured ? isInView : isHovered)

  useEffect(() => {
    if (shouldPlay) {
      if (!shouldLoadVideo) setShouldLoadVideo(true)
      const vid = videoRef.current
      if (vid) {
        vid.play().catch(() => {})
      }
    } else {
      setIsPlaying(false)
      const vid = videoRef.current
      if (vid) {
        vid.pause()
        if (!featured) vid.currentTime = 0
      }
    }
  }, [shouldPlay, shouldLoadVideo, featured])

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (edit.previewVideo && !shouldLoadVideo) {
      setShouldLoadVideo(true)
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  const mediaFrame = (
    <div
      ref={frameRef}
      onClick={() => onSelect(edit)}
      className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-purple-300/15 bg-[#090612]"
    >
      <ParallaxMedia intensity={5}>
        {edit.thumbnail && (
          <img
            src={edit.thumbnail}
            alt={edit.title}
            loading="lazy"
            className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.04] ${
              shouldPlay && isPlaying ? 'opacity-0' : 'opacity-100'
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
            autoPlay={shouldPlay}
            onPlaying={() => {
              if (shouldPlay) setIsPlaying(true)
            }}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
              shouldPlay && isPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </ParallaxMedia>

      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08060e]/75 via-[#08060e]/10 to-black/25 transition-opacity duration-300 ${
          shouldPlay && isPlaying ? 'opacity-25' : 'opacity-100'
        }`}
      />

      {/* Top Meta Pills */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white">
        <span className="rounded-full bg-purple-600/85 px-2.5 py-1 backdrop-blur-md font-medium">
          {edit.category}
        </span>
        <span className="rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md border border-white/15">
          {edit.format}
        </span>
      </div>

      {/* Live Preview Playing Indicator */}
      {edit.previewVideo && (
        <div
          className={`pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-purple-600/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 ${
            shouldPlay && isPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          {featured && !isHovered ? 'Auto Preview' : 'Playing Preview'}
        </div>
      )}

      {/* Center Play Button */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          shouldPlay && isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-purple-200/40 bg-black/50 text-white backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-purple-600 group-hover:border-purple-400">
          <Play className="w-5 h-5 fill-white ml-0.5" />
        </div>
      </div>
    </div>
  )

  if (featured) {
    return (
      <MotionReveal delay={0.03}>
        <SurfaceCard
          tilt={2.5}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="group shadow-[0_22px_60px_rgba(0,0,0,0.45)]"
        >
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center p-4 sm:p-6">
            <div className="lg:col-span-7">{mediaFrame}</div>

            <div className="lg:col-span-5 flex flex-col justify-between px-1">
              <div>
                <span className="inline-block rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-200">
                  Featured Edit
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {edit.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                  {edit.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {edit.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={() => onSelect(edit)}
                    className="group/roll inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_rgba(147,51,234,0.4)] transition-all hover:brightness-110"
                  >
                    <RollingText>
                      <Play className="w-3.5 h-3.5 fill-white" />
                      Watch Edit
                    </RollingText>
                  </button>
                </Magnetic>
                <a
                  href={edit.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-purple-400 hover:text-purple-200"
                >
                  {edit.platform}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        </SurfaceCard>
      </MotionReveal>
    )
  }

  return (
    <MotionReveal delay={(idx % 2) * 0.06} className="h-full">
      <SurfaceCard
        tilt={3.5}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group shadow-[0_18px_48px_rgba(0,0,0,0.4)]"
      >
        <article className="flex h-full flex-col p-4">
          {mediaFrame}

          <div className="flex flex-1 flex-col pt-4 px-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-purple-300 transition-colors">
                {edit.title}
              </h3>
              <a
                href={edit.sourceUrl}
                target="_blank"
                rel="noreferrer"
                title={`Open on ${edit.platform}`}
                className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-400 transition-all hover:border-purple-400 hover:bg-purple-600 hover:text-white"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed flex-1">
              {edit.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {edit.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelect(edit)}
                className="group/roll inline-flex items-center gap-1.5 rounded-full bg-purple-600/90 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-purple-500"
              >
                <RollingText>
                  <Play className="w-3 h-3 fill-white" />
                  Watch Edit
                </RollingText>
              </button>
              <a
                href={edit.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-zinc-400 hover:text-purple-300 transition-colors"
              >
                {edit.platform === 'TikTok' ? 'Open TikTok →' : 'Open Reel →'}
              </a>
            </div>
          </div>
        </article>
      </SurfaceCard>
    </MotionReveal>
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

  const amvGmvCount = VIDEO_EDITS.filter(
    (v) => v.category.includes('GMV') || v.category.includes('AMV')
  ).length
  const motionCount = VIDEO_EDITS.length - amvGmvCount

  const filteredVideos = VIDEO_EDITS.filter((v) => {
    if (videoFilter === 'all') return true
    if (videoFilter === 'amv-gmv') {
      return v.category.includes('GMV') || v.category.includes('AMV')
    }
    return !v.category.includes('GMV') && !v.category.includes('AMV')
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
      className="relative bg-[#08060e]/30 text-white py-20 sm:py-28 border-t border-purple-300/12 overflow-hidden"
    >
      {/* Scroll-Converging Giant Syne Backdrop Typography */}
      <ScrollBackdropText
        topLine="SELECTED"
        bottomLine="SHOWCASE"
        className="absolute top-6 inset-x-0"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Strictly Grouped Discipline Switcher: Dev Projects vs Video Edits */}
        <MotionReveal className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-10 border-b border-purple-300/12">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-purple-300">
              {activeTab === 'projects'
                ? 'Development Projects'
                : activeTab === 'videos'
                  ? 'Motion & VFX Archive'
                  : 'Core Skills'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold tracking-tight text-white">
              {activeTab === 'projects'
                ? 'Web Development'
                : activeTab === 'videos'
                  ? 'Motion & Video Edits'
                  : 'Capabilities'}
            </h2>
          </div>

          <div className="inline-flex w-full sm:w-auto shrink-0 self-start xl:self-end items-center justify-between sm:justify-start gap-1 sm:gap-1.5 rounded-2xl border border-purple-300/15 bg-[#110c1d]/90 p-1.5 backdrop-blur-xl">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex-1 sm:flex-none inline-flex items-center justify-center whitespace-nowrap rounded-xl px-2 sm:px-4 py-2.5 text-[11px] sm:text-sm font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workGroupTabBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-[0_8px_24px_rgba(147,51,234,0.4)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2">
                    {tab.icon === 'code' && <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />}
                    {tab.icon === 'film' && <Film className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />}
                    {tab.icon === 'layers' && <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />}
                    {tab.id === 'projects' ? (
                      <>
                        <span className="sm:hidden">Web Dev</span>
                        <span className="hidden sm:inline">{tab.label}</span>
                      </>
                    ) : (
                      <span>{tab.label}</span>
                    )}
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white/[0.06] text-zinc-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </MotionReveal>

        {/* STRICTLY SEPARATED CONTENT PER GROUP */}
        <div className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            {/* GROUP 1: WEB DEVELOPMENT PROJECTS ONLY */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: MOTION_EASE }}
                className="space-y-8"
              >
                {/* Programming Languages Bar (Mirrors "Edited In" in Video Edits!) */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    Languages
                  </span>
                  {PROGRAMMING_LANGUAGES.map((lang) => (
                    <span
                      key={lang.id}
                      className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-[#140e24] pl-1.5 pr-3.5 py-1 text-xs font-semibold text-white"
                    >
                      <LanguageIcon id={lang.id} className="h-5 w-5 shrink-0" />
                      {lang.name}
                    </span>
                  ))}
                </div>

                {DEV_PROJECTS.map((project, idx) => {
                  const isReversed = idx % 2 === 1
                  return (
                    <MotionReveal key={project.id} delay={idx * 0.05}>
                      <SurfaceCard
                        tilt={2.5}
                        className="group shadow-[0_22px_60px_rgba(0,0,0,0.45)]"
                      >
                        <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center p-4 sm:p-6">
                          {/* Real Browser Preview (7 cols) */}
                          <div
                            onClick={() => handleOpenProject(project, 'live')}
                            className={`lg:col-span-7 relative h-60 sm:h-80 w-full cursor-pointer overflow-hidden rounded-2xl border border-purple-300/15 ${
                              isReversed ? 'lg:order-2' : 'lg:order-1'
                            }`}
                          >
                            <ProjectBrowserFrame project={project} />
                            <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-[#08060e]/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleOpenProject(project, 'live')
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:bg-purple-500 transition-colors"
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
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-xs font-semibold text-white hover:border-purple-300 transition-colors"
                              >
                                <Monitor className="w-3.5 h-3.5 text-purple-300" />
                                Overview
                              </button>
                            </div>
                          </div>

                          {/* Project Details (5 cols) */}
                          <div
                            className={`lg:col-span-5 flex flex-col justify-between px-1 ${
                              isReversed ? 'lg:order-1' : 'lg:order-2'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-0.5 text-[11px] font-semibold text-purple-200">
                                  {project.category}
                                </span>
                                <span className="font-mono text-[11px] text-zinc-400">
                                  {project.hostBadge} · {project.year}
                                </span>
                              </div>

                              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white group-hover:text-purple-200 transition-colors">
                                {project.title}
                              </h3>
                              <p className="mt-1 text-xs sm:text-sm font-medium text-purple-300/85">
                                {project.subtitle}
                              </p>

                              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                                {project.shortDescription}
                              </p>

                              <ul className="mt-4 space-y-2">
                                {project.highlights.slice(0, 2).map((h) => (
                                  <li
                                    key={h}
                                    className="flex items-start gap-2 text-xs text-zinc-300"
                                  >
                                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-purple-400" />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-5 flex flex-wrap gap-1.5">
                                {project.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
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
                                  className="group/roll inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_rgba(147,51,234,0.38)] transition-all hover:brightness-110"
                                >
                                  <RollingText>
                                    <Globe className="w-3.5 h-3.5" />
                                    Live Preview
                                  </RollingText>
                                </button>
                              </Magnetic>
                              <button
                                type="button"
                                onClick={() => handleOpenProject(project, 'overview')}
                                className="group/roll inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-purple-400 hover:text-purple-200"
                              >
                                <RollingText>Details</RollingText>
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
                      </SurfaceCard>
                    </MotionReveal>
                  )
                })}
              </motion.div>
            )}

            {/* GROUP 2: MOTION & VIDEO EDITS ONLY */}
            {activeTab === 'videos' && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: MOTION_EASE }}
                className="space-y-8"
              >
                {/* Official Software & Sub-Filter Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      Edited In
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-[#140e24] pl-1.5 pr-3.5 py-1 text-xs font-semibold text-white">
                      <img
                        src="/images/logo-after-effects.png"
                        alt="Adobe After Effects"
                        className="h-5 w-5 rounded object-contain"
                      />
                      Adobe After Effects
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-[#140e24] pl-1.5 pr-3.5 py-1 text-xs font-semibold text-white">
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
                        { id: 'amv-gmv', label: `AMV & GMV (${amvGmvCount})` },
                        { id: 'motion', label: `Motion & Beat-Sync (${motionCount})` },
                      ] as { id: VideoSubFilter; label: string }[]
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setVideoFilter(f.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          videoFilter === f.id
                            ? 'bg-purple-600 text-white shadow-[0_6px_18px_rgba(147,51,234,0.4)]'
                            : 'border border-white/12 bg-white/[0.03] text-zinc-300 hover:border-purple-400/50 hover:text-white'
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
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: MOTION_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {CAPABILITY_CARDS.map((card, idx) => (
                  <MotionReveal key={card.id} delay={idx * 0.05} className="h-full">
                    <SurfaceCard tilt={3.5}>
                      <div className="p-6 sm:p-8">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200">
                            {card.category}
                          </span>
                          <span className="font-mono text-xs text-zinc-400">
                            {card.level}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white">
                          {card.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                          {card.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {card.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SurfaceCard>
                  </MotionReveal>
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#110c1d] text-white shadow-2xl border border-purple-300/20"
            >
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#110c1d]/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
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
                          ? 'bg-white text-slate-950'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('live')}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        modalMode === 'live'
                          ? 'bg-purple-600 text-white'
                          : 'text-zinc-300 hover:text-white'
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-400 hover:border-purple-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {modalMode === 'overview' ? (
                  <>
                    <div className="h-56 sm:h-80 w-full overflow-hidden rounded-2xl border border-purple-300/15">
                      <ProjectBrowserFrame project={selectedProject} />
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {selectedProject.fullDescription}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
                        Key Highlights
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-zinc-200"
                          >
                            <Check className="w-4 h-4 shrink-0 mt-0.5 text-purple-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedProject.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="relative h-[300px] sm:h-[430px] w-full overflow-hidden rounded-2xl border border-purple-300/20 bg-black">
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
                    <span className="font-mono text-xs text-zinc-300 truncate min-w-0">
                      {selectedProject.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(selectedProject.url)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-purple-600 transition-colors"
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className={`relative w-full ${
                selectedVideo.platform === 'TikTok' ? 'max-w-2xl' : 'max-w-lg'
              } max-h-[90vh] overflow-y-auto rounded-3xl bg-[#110c1d] text-white shadow-2xl border border-purple-300/20`}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#110c1d]/95 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-purple-300">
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-400 hover:border-purple-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5">
                <div
                  className={`relative w-full overflow-hidden rounded-2xl border border-purple-300/20 bg-black ${
                    selectedVideo.platform === 'TikTok'
                      ? 'aspect-video min-h-[260px]'
                      : 'h-[470px] sm:h-[520px]'
                  }`}
                >
                  <iframe
                    src={selectedVideo.embedUrl}
                    title={selectedVideo.title}
                    className={`h-full w-full ${
                      selectedVideo.platform === 'TikTok' ? 'bg-black' : 'bg-white'
                    }`}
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
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex justify-end">
                  <a
                    href={selectedVideo.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                  >
                    Watch Full Resolution on {selectedVideo.platform}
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
