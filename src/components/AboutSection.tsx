import { useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  Camera,
  Code2,
  Film,
  Globe,
  Layers,
  Sliders,
  Sparkles,
  Upload,
} from 'lucide-react'
import {
  DEV_TIMELINE,
  EDITOR_TIMELINE,
  PROFILE,
  type TimelineItem,
} from '../data/portfolioData'
import { FolderShowcase3D, type PortfolioTab } from './FolderShowcase3D'

interface AboutSectionProps {
  onGoToProjects: () => void
  onSelectFolderTab: (tab: PortfolioTab) => void
}

function TimelineIcon({ name }: { name: TimelineItem['icon'] }) {
  const cls = 'w-4 h-4'
  switch (name) {
    case 'code':
      return <Code2 className={cls} />
    case 'globe':
      return <Globe className={cls} />
    case 'layers':
      return <Layers className={cls} />
    case 'film':
      return <Film className={cls} />
    case 'sparkles':
      return <Sparkles className={cls} />
    case 'sliders':
      return <Sliders className={cls} />
  }
}

export function AboutSection({
  onGoToProjects,
  onSelectFolderTab,
}: AboutSectionProps) {
  const introRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isHoveringPortrait, setIsHoveringPortrait] = useState(false)
  const [customPortraitUrl, setCustomPortraitUrl] = useState<string | null>(null)
  const [activeDevNode, setActiveDevNode] = useState<number>(1)
  const [activeEditorNode, setActiveEditorNode] = useState<number>(1)

  // Scroll-driven "About Me" curtain text animation (matches reference frame #02!)
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  })
  const aboutScale = useTransform(introProgress, [0.1, 0.5, 0.9], [0.78, 1.08, 1.32])
  const aboutOpacity = useTransform(introProgress, [0.05, 0.35, 0.68, 0.92], [0, 1, 1, 0])

  // Cursor-following liquid mask spotlight over Portrait (matches reference frames #03-#06!)
  const rawX = useMotionValue(180)
  const rawY = useMotionValue(170)
  const maskX = useSpring(rawX, { stiffness: 260, damping: 26 })
  const maskY = useSpring(rawY, { stiffness: 260, damping: 26 })
  const rawRadius = useMotionValue(0)
  const maskRadius = useSpring(rawRadius, { stiffness: 220, damping: 24 })

  const clipPath = useTransform(
    [maskX, maskY, maskRadius],
    ([x, y, r]) => `circle(${r}px at ${x}px ${y}px)`
  )

  const updateMaskPosition = (clientX: number, clientY: number) => {
    const rect = portraitRef.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set(clientX - rect.left)
    rawY.set(clientY - rect.top)
    rawRadius.set(82)
  }

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateMaskPosition(e.clientX, e.clientY)
  }

  const handlePortraitEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHoveringPortrait(true)
    updateMaskPosition(e.clientX, e.clientY)
  }

  const handlePortraitLeave = () => {
    setIsHoveringPortrait(false)
    rawRadius.set(0)
  }

  const handlePortraitTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0]
    if (!touch) return
    setIsHoveringPortrait(true)
    updateMaskPosition(touch.clientX, touch.clientY)
  }

  const handlePortraitTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0]
    if (!touch) return
    updateMaskPosition(touch.clientX, touch.clientY)
  }

  const handlePortraitTouchEnd = () => {
    window.setTimeout(() => {
      setIsHoveringPortrait(false)
      rawRadius.set(0)
    }, 550)
  }

  const handleCustomPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setCustomPortraitUrl(url)
  }

  return (
    <section
      id="about"
      className="relative bg-topo-dark text-white pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle ambient deep blue glow */}
      <div className="pointer-events-none absolute top-[22%] left-1/2 -translate-x-1/2 h-[540px] w-[780px] rounded-full bg-blue-600/[0.08] blur-[140px]" />

      {/* 1. Dramatic Scroll Curtain Title: "About Me" (Reference #02) */}
      <div
        ref={introRef}
        className="relative flex h-[40vh] sm:h-[66vh] items-center justify-center px-6"
      >
        <motion.div
          style={{ scale: aboutScale, opacity: aboutOpacity }}
          className="text-center will-change-transform"
        >
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-blue-400/90 mb-3">
            01 // IDENTITY
          </p>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white">
            About Me
          </h2>
        </motion.div>
      </div>

      {/* 2. Three-Column Identity + Interactive Alter-Ego Portrait (Reference #03-#06) */}
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT COLUMN: Hi, I'm Muhammad Riefky Rahmana */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-left"
          >
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#3b6cf6]">
              Hi, I&apos;m
            </p>
            <h3 className="mt-1 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
              Muhammad
              <br />
              Riefky
              <br />
              Rahmana
            </h3>

            {/* Role badges */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                <Code2 className="w-3.5 h-3.5" />
                Web Developer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-200">
                <Film className="w-3.5 h-3.5" />
                Video Editor
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onSelectFolderTab('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] hover:brightness-110"
              >
                <Sparkles className="w-4 h-4" />
                Dev Showcase
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-white/[0.08] hover:text-white"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Interactive Cursor-Reveal Mask Portrait! */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[265px] sm:max-w-[340px]">
              {/* Unclipped ambient studio glow floating naturally behind cutout portrait */}
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-orange-500/18 via-blue-500/22 to-sky-400/15 blur-3xl" />

              <div
                ref={portraitRef}
                onMouseEnter={handlePortraitEnter}
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                onTouchStart={handlePortraitTouchStart}
                onTouchMove={handlePortraitTouchMove}
                onTouchEnd={handlePortraitTouchEnd}
                className="group relative w-full aspect-[3/4] cursor-none touch-none select-none overflow-hidden"
              >
                {/* BASE PORTRAIT LAYER */}
                <img
                  src={customPortraitUrl || PROFILE.images.portraitMain}
                  alt="Muhammad Riefky Rahmana"
                  className="portrait-fade-mask relative z-[5] h-full w-full object-contain object-bottom"
                />

                {/* INTERACTIVE ALTER-EGO REVEAL LAYER (follows cursor spotlight!) */}
                <motion.div
                  style={{ clipPath }}
                  className="pointer-events-none absolute inset-0 z-10 will-change-[clip-path]"
                >
                  <img
                    src={customPortraitUrl || PROFILE.images.portraitAlter}
                    alt="Sunset Cyber Editor Alter-Ego Overlay"
                    className={`portrait-fade-mask h-full w-full object-contain object-bottom ${
                      customPortraitUrl
                        ? 'hue-rotate-[175deg] saturate-[2.2] contrast-[1.28]'
                        : ''
                    }`}
                  />
                </motion.div>

                {/* Glowing Cursor Reticle Ring inside Portrait */}
                {isHoveringPortrait && (
                  <motion.div
                    style={{ x: maskX, y: maskY }}
                    className="pointer-events-none absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="relative flex h-[176px] w-[176px] items-center justify-center rounded-full border border-sky-300/60 shadow-[0_0_28px_rgba(59,130,246,0.55),inset_0_0_24px_rgba(249,115,22,0.28)]">
                      <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_12px_#ffffff]" />
                      <span className="absolute -top-5 rounded-full bg-[#060913]/85 border border-sky-400/40 px-2 py-0.5 font-mono text-[9px] tracking-widest text-sky-300">
                        FX_MASK // ON
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* Subtle Interactive Hint Pill */}
                <div
                  className={`pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#060913]/75 px-3 py-1 font-mono text-[9px] sm:text-[10px] tracking-wider text-slate-300 backdrop-blur-md transition-opacity duration-300 ${
                    isHoveringPortrait ? 'opacity-0' : 'opacity-90'
                  }`}
                >
                  ✦ Sentuh / hover untuk efek overlay
                </div>
              </div>
            </div>

            {/* Instant local preview button so Riefky can test his own photo right away */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleCustomPhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-400 hover:border-blue-400/40 hover:text-blue-300 transition-colors"
            >
              {customPortraitUrl ? (
                <>
                  <Camera className="w-3 h-3" />
                  Ganti Foto Preview
                </>
              ) : (
                <>
                  <Upload className="w-3 h-3" />
                  Coba Preview Foto Kamu Disini
                </>
              )}
            </button>
          </motion.div>

          {/* RIGHT COLUMN: Bio Description + View Projects CTA */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-left"
          >
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-sm">
                <p className="font-display text-xl font-bold text-white">3 Live</p>
                <p className="text-xs text-slate-400">Deployed Dev Apps</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-sm">
                <p className="font-display text-xl font-bold text-sky-400">60fps</p>
                <p className="text-xs text-slate-400">Motion & Overlays</p>
              </div>
            </div>

            <div className="mt-6 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onGoToProjects}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] hover:brightness-110"
              >
                <Code2 className="w-4 h-4" />
                View Projects
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. Two-Column Glowing Numbered Craft Timeline (Reference #08-#09) */}
      <div className="relative mx-auto mt-28 sm:mt-36 max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12">
          {/* Left Timeline: Development */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]" />
              Development Craft
            </motion.h3>

            <div className="relative space-y-6">
              <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
              {DEV_TIMELINE.map((item) => {
                const active = activeDevNode === item.id
                return (
                  <motion.div
                    key={item.id}
                    onMouseEnter={() => setActiveDevNode(item.id)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: item.id * 0.08 }}
                    className={`relative pl-12 py-2 transition-all duration-300 cursor-default ${
                      active ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                    }`}
                  >
                    {/* Glowing Numbered Node */}
                    <div
                      className={`absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                        active
                          ? 'bg-white text-[#060913] shadow-[0_0_24px_rgba(255,255,255,0.75)] scale-110'
                          : 'border border-white/20 bg-[#0d1324] text-slate-400'
                      }`}
                    >
                      {item.id}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-blue-400">
                          <TimelineIcon name={item.icon} />
                        </span>
                        <p className="text-sm sm:text-base font-bold text-white">
                          {item.org}
                        </p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-mono text-slate-300">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-blue-200">
                      {item.role}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{item.meta}</span>
                      <span>•</span>
                      <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[11px] text-slate-300">
                        {item.tag}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right Timeline: Video Editing */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              Video Editing &amp; Motion
            </motion.h3>

            <div className="relative space-y-6">
              <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
              {EDITOR_TIMELINE.map((item) => {
                const active = activeEditorNode === item.id
                return (
                  <motion.div
                    key={item.id}
                    onMouseEnter={() => setActiveEditorNode(item.id)}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: item.id * 0.08 }}
                    className={`relative pl-12 py-2 transition-all duration-300 cursor-default ${
                      active ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                    }`}
                  >
                    <div
                      className={`absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                        active
                          ? 'bg-white text-[#060913] shadow-[0_0_24px_rgba(255,255,255,0.75)] scale-110'
                          : 'border border-white/20 bg-[#0d1324] text-slate-400'
                      }`}
                    >
                      {item.id}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-sky-300">
                          <TimelineIcon name={item.icon} />
                        </span>
                        <p className="text-sm sm:text-base font-bold text-white">
                          {item.org}
                        </p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-mono text-slate-300">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-sky-200">
                      {item.role}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{item.meta}</span>
                      <span>•</span>
                      <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[11px] text-slate-300">
                        {item.tag}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 4. 3D Interactive Glassmorphic Folders (Reference #10-#12) */}
      <FolderShowcase3D onSelectTab={onSelectFolderTab} />
    </section>
  )
}
