import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Code2,
  Film,
  GraduationCap,
} from 'lucide-react'
import {
  EDUCATION_TIMELINE,
  EXPERTISE_TIMELINE,
  PROFILE,
  type TimelineItem,
} from '../data/portfolioData'
import { FolderShowcase3D, type PortfolioTab } from './FolderShowcase3D'
import { Magnetic } from './Magnetic'
import { VelocityMarquee } from './VelocityMarquee'

interface AboutSectionProps {
  onGoToProjects: () => void
  onSelectFolderTab: (tab: PortfolioTab) => void
}

function TimelineIcon({ name }: { name: TimelineItem['icon'] }) {
  const cls = 'w-4 h-4'
  switch (name) {
    case 'graduation':
      return <GraduationCap className={cls} />
    case 'school':
      return <BookOpen className={cls} />
    case 'code':
      return <Code2 className={cls} />
    case 'film':
      return <Film className={cls} />
  }
}

export function AboutSection({
  onGoToProjects,
  onSelectFolderTab,
}: AboutSectionProps) {
  const introRef = useRef<HTMLDivElement>(null)

  const [activeEduNode, setActiveEduNode] = useState<number>(1)
  const [activeExpNode, setActiveExpNode] = useState<number>(1)

  // Scroll-driven "About Me" curtain text animation
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  })
  const aboutScale = useTransform(introProgress, [0.1, 0.5, 0.9], [0.8, 1.06, 1.28])
  const aboutOpacity = useTransform(introProgress, [0.05, 0.35, 0.68, 0.92], [0, 1, 1, 0])

  return (
    <section
      id="about"
      className="relative bg-topo-dark text-white pb-24 sm:pb-36 overflow-hidden"
    >
      {/* Subtle ambient deep blue glow */}
      <div className="pointer-events-none absolute top-[20%] left-1/2 -translate-x-1/2 h-[520px] w-[760px] rounded-full bg-blue-600/[0.08] blur-[140px]" />

      {/* 1. Scroll Curtain Title: "About Me" */}
      <div
        ref={introRef}
        className="relative flex h-[38vh] sm:h-[62vh] items-center justify-center px-6"
      >
        <motion.div
          style={{ scale: aboutScale, opacity: aboutOpacity }}
          className="text-center will-change-transform"
        >
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white">
            About Me
          </h2>
        </motion.div>
      </div>

      {/* 2. Three-Column Executive Identity & Clean Studio Portrait */}
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Name, Roles & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-left"
          >
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#3b6cf6]">
              Hello, I&apos;m
            </p>
            <h3 className="mt-1 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
              Muhammad
              <br />
              Riefky
              <br />
              Rahmana
            </h3>

            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                <Code2 className="w-3.5 h-3.5" />
                Web Developer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-200">
                <Film className="w-3.5 h-3.5" />
                Motion VFX Editor
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Magnetic>
                <button
                  type="button"
                  onClick={onGoToProjects}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] hover:brightness-110"
                >
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-white/[0.08] hover:text-white"
                >
                  Get in Touch
                </a>
              </Magnetic>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Single Clean Studio Portrait (No Mask, No Upload, No Gimmick!) */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[330px] aspect-[3/4]">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-blue-600/15 blur-3xl" />
              <img
                src={PROFILE.images.portraitMain}
                alt="Muhammad Riefky Rahmana"
                className="portrait-fade-mask relative z-10 h-full w-full object-contain object-bottom"
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Professional Bio & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-left"
          >
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-sm">
                <p className="font-display text-xl font-bold text-white">3 Live</p>
                <p className="text-xs text-slate-400">Deployed Web Apps</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-sm">
                <p className="font-display text-xl font-bold text-sky-400">Open</p>
                <p className="text-xs text-slate-400">For Client Projects</p>
              </div>
            </div>

            <div className="mt-6 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onSelectFolderTab('projects')}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-500/35 bg-blue-500/10 px-5 py-2.5 text-sm font-semibold text-blue-200 transition-all hover:bg-blue-600 hover:text-white"
              >
                <Code2 className="w-4 h-4" />
                Explore Portfolio
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. Two-Column Glowing Timeline: Real Education & Core Expertise */}
      <div className="relative mx-auto mt-24 sm:mt-32 max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12">
          {/* Left Timeline: Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]" />
              Education
            </motion.h3>

            <div className="relative space-y-6">
              <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
              {EDUCATION_TIMELINE.map((item) => {
                const active = activeEduNode === item.id
                return (
                  <motion.div
                    key={item.id}
                    onMouseEnter={() => setActiveEduNode(item.id)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: item.id * 0.08 }}
                    className={`relative pl-12 py-2 transition-all duration-300 cursor-default ${
                      active ? 'opacity-100' : 'opacity-65 hover:opacity-95'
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

          {/* Right Timeline: Core Expertise */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              Core Expertise
            </motion.h3>

            <div className="relative space-y-6">
              <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
              {EXPERTISE_TIMELINE.map((item) => {
                const active = activeExpNode === item.id
                return (
                  <motion.div
                    key={item.id}
                    onMouseEnter={() => setActiveExpNode(item.id)}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: item.id * 0.08 }}
                    className={`relative pl-12 py-2 transition-all duration-300 cursor-default ${
                      active ? 'opacity-100' : 'opacity-65 hover:opacity-95'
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

      {/* 4. 3D Interactive Glassmorphic Archive Folders */}
      <FolderShowcase3D onSelectTab={onSelectFolderTab} />

      {/* 5. Scroll Velocity-Reactive Tools & Skills Marquee */}
      <VelocityMarquee />
    </section>
  )
}
