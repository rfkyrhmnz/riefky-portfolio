import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Film, GraduationCap, MapPin, School } from 'lucide-react'
import { EDUCATION_TIMELINE, PROFILE, PROGRAMMING_LANGUAGES } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'
import { LanguageIcon } from './LanguageIcon'
import { Magnetic } from './Magnetic'
import { MotionReveal } from './MotionReveal'
import { RollingText } from './RollingText'
import { SurfaceCard } from './SurfaceCard'

export type PortfolioTab = 'projects' | 'videos' | 'skills'

interface AboutSectionProps {
  onGoToWork: (tab?: PortfolioTab) => void
}

export function AboutSection({ onGoToWork }: AboutSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const portraitStageRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  // Dedicated scroll tracker for staggered Left -> Center / Right -> Center convergence behind portrait
  const { scrollYProgress: rawPortraitProgress } = useScroll({
    target: portraitStageRef,
    offset: ['start 96%', 'center 52%'],
  })
  const smoothPortraitProgress = useSpring(rawPortraitProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.45,
  })

  // Line 1 (ZRFKYYY): enters from LEFT -> CENTER
  const line1X = useTransform(smoothPortraitProgress, [0, 0.52], ['-70%', '0%'])
  const line1Opacity = useTransform(smoothPortraitProgress, [0, 0.34], [0, 1])

  // Line 2 (MOTION): enters from RIGHT -> CENTER
  const line2X = useTransform(smoothPortraitProgress, [0.2, 0.74], ['70%', '0%'])
  const line2Opacity = useTransform(smoothPortraitProgress, [0.2, 0.56], [0, 1])

  // Line 3 (DEV · VFX): enters from LEFT -> CENTER
  const line3X = useTransform(smoothPortraitProgress, [0.38, 0.94], ['-70%', '0%'])
  const line3Opacity = useTransform(smoothPortraitProgress, [0.38, 0.78], [0, 1])

  const portraitY = useTransform(scrollYProgress, [0, 1], ['22px', '-24px'])

  return (
    <section
      id="about"
      ref={stageRef}
      className="relative bg-gradient-to-b from-[#08060e] via-[#08060e]/40 to-[#08060e]/25 text-white pt-24 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Living Drifting Velvet Purple Aurora Washes */}
      <div className="pointer-events-none absolute -top-20 right-[-6%] h-[460px] w-[460px] rounded-full bg-purple-600/20 blur-[140px] animate-aurora-drift" />
      <div className="pointer-events-none absolute bottom-10 left-[-8%] h-[440px] w-[440px] rounded-full bg-fuchsia-600/15 blur-[150px] animate-aurora-drift-alt" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Expressive Syne Display Header */}
        <MotionReveal className="border-b border-purple-300/12 pb-10 sm:pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-xs font-semibold text-purple-200">
                  <Film className="w-3.5 h-3.5 text-purple-300" />
                  Motion VFX Editor
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-zinc-200">
                  <Code2 className="w-3.5 h-3.5 text-purple-300" />
                  Web Developer
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02]">
                <span className="text-white">Muhammad Riefky</span>{' '}
                <span className="text-amethyst">Rahmana</span>
              </h2>
            </div>

            <div className="max-w-sm space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-200/85">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                {PROFILE.location}
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Crafting responsive web applications alongside rhythmic AMV, GMV, and motion graphics edits.
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Main 2-Column Living Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 sm:pt-16 items-center">
          {/* LEFT (5 cols): Open Roto-Layer Parallax Portrait Stage */}
          <div
            ref={portraitStageRef}
            className="lg:col-span-5 relative flex items-end justify-center min-h-[370px] sm:min-h-[440px] overflow-hidden"
          >
            {/* Soft Volumetric Purple-Magenta Keylight behind subject */}
            <div className="pointer-events-none absolute top-[35%] left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-gradient-to-tr from-purple-600/35 via-fuchsia-500/25 to-violet-400/20 blur-3xl animate-pulse-glow" />

            {/* Scroll-Converging Staggered Kinetic Type Layer behind Cutout Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center gap-2 select-none overflow-hidden"
            >
              <motion.span
                style={{ x: line1X, opacity: line1Opacity }}
                className="font-display text-[56px] sm:text-[72px] lg:text-[76px] font-extrabold leading-[0.88] tracking-tight text-purple-200/[0.11] whitespace-nowrap will-change-transform"
              >
                ZRFKYYY
              </motion.span>
              <motion.span
                style={{ x: line2X, opacity: line2Opacity }}
                className="font-display text-[56px] sm:text-[72px] lg:text-[76px] font-extrabold leading-[0.88] tracking-tight text-transparent whitespace-nowrap will-change-transform"
              >
                <span style={{ WebkitTextStroke: '1.35px rgba(192,132,252,0.34)' }}>
                  MOTION
                </span>
              </motion.span>
              <motion.span
                style={{ x: line3X, opacity: line3Opacity }}
                className="font-display text-[56px] sm:text-[72px] lg:text-[76px] font-extrabold leading-[0.88] tracking-tight text-purple-200/[0.1] whitespace-nowrap will-change-transform"
              >
                DEV · VFX
              </motion.span>
            </div>

            {/* Clean Single Studio Portrait */}
            <motion.div
              style={{ y: portraitY }}
              className="relative z-10 flex items-end justify-center will-change-transform"
            >
              <img
                src={PROFILE.images.portraitMain}
                alt="Muhammad Riefky Rahmana"
                className="h-[345px] sm:h-[415px] w-auto object-contain object-bottom portrait-fade-mask select-none drop-shadow-[0_24px_38px_rgba(88,28,135,0.35)]"
              />
            </motion.div>
          </div>

          {/* RIGHT (7 cols): Bio, Actions, Education & Official Editing Software */}
          <div className="lg:col-span-7 space-y-8">
            <MotionReveal delay={0.05}>
              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
                {PROFILE.aboutBio}
              </p>

              {/* Discipline Jump Buttons + Social Icons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onGoToWork('projects')}
                    className="group/roll inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(147,51,234,0.42)] transition-all hover:brightness-110 active:scale-[0.98]"
                  >
                    <RollingText>
                      Web Projects
                      <ArrowUpRight className="w-4 h-4" />
                    </RollingText>
                  </button>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="group/roll inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-500/12 px-5 py-2.5 text-sm font-semibold text-purple-100 transition-all hover:border-purple-300/60 hover:bg-purple-500/25"
                  >
                    <RollingText>
                      Video Edits
                      <ArrowUpRight className="w-4 h-4" />
                    </RollingText>
                  </button>
                </Magnetic>

                <div className="flex items-center gap-2 sm:ml-1">
                  {PROFILE.socials.map((s) => (
                    <Magnetic key={s.id} strength={0.25}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        title={`${s.name} (${s.handle})`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-300/20 bg-white/[0.04] text-zinc-200 transition-all hover:border-purple-400 hover:bg-purple-600 hover:text-white"
                      >
                        <SocialIcon id={s.id} className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </MotionReveal>

            {/* Tactile 2-Column Education & Motion Software Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {/* Education SurfaceCard */}
              <MotionReveal delay={0.1} className="h-full">
                <SurfaceCard tilt={3.5}>
                  <div className="p-5 sm:p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300 mb-4">
                      Education
                    </p>
                    <div className="space-y-4">
                      {EDUCATION_TIMELINE.map((edu) => (
                        <div
                          key={edu.id}
                          className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300">
                              {edu.icon === 'graduation' ? (
                                <GraduationCap className="w-4 h-4" />
                              ) : (
                                <School className="w-4 h-4" />
                              )}
                            </span>
                            <span className="font-mono text-[11px] text-purple-200/75">
                              {edu.period}
                            </span>
                          </div>
                          <h3 className="mt-2.5 font-display text-sm sm:text-base font-bold text-white">
                            {edu.org}
                          </h3>
                          <p className="mt-0.5 text-xs text-zinc-300 leading-relaxed">
                            {edu.role}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </SurfaceCard>
              </MotionReveal>

              {/* Official Editing Tools & Programming Languages SurfaceCard */}
              <MotionReveal delay={0.15} className="h-full">
                <SurfaceCard tilt={3.5}>
                  <div className="p-5 sm:p-6 flex h-full flex-col justify-between gap-5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300 mb-3">
                        Programming Languages
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {PROGRAMMING_LANGUAGES.map((lang) => (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => onGoToWork('projects')}
                            title={`${lang.name} · ${lang.focus}`}
                            className="inline-flex items-center gap-2 rounded-xl border border-purple-300/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-white transition-all hover:border-purple-400/55 hover:bg-purple-500/15"
                          >
                            <LanguageIcon id={lang.id} className="h-4 w-4 shrink-0" />
                            <span>{lang.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300 mb-3">
                        Motion Software
                      </p>
                      <div className="space-y-2.5">
                        <button
                          type="button"
                          onClick={() => onGoToWork('videos')}
                          className="group flex w-full items-center justify-between rounded-xl border border-purple-300/15 bg-white/[0.04] px-3 py-2.5 text-left transition-all hover:border-purple-400/55 hover:bg-purple-500/15"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src="/images/logo-after-effects.png"
                              alt="Adobe After Effects"
                              className="h-7 w-7 rounded-lg object-contain"
                            />
                            <div>
                              <p className="text-xs sm:text-sm font-semibold text-white">
                                Adobe After Effects
                              </p>
                              <p className="text-[11px] text-zinc-400">
                                Motion Graphics &amp; VFX
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onGoToWork('videos')}
                          className="group flex w-full items-center justify-between rounded-xl border border-purple-300/15 bg-white/[0.04] px-3 py-2.5 text-left transition-all hover:border-purple-400/55 hover:bg-purple-500/15"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src="/images/logo-alight-motion.png"
                              alt="Alight Motion"
                              className="h-7 w-7 rounded-lg object-contain"
                            />
                            <div>
                              <p className="text-xs sm:text-sm font-semibold text-white">
                                Alight Motion
                              </p>
                              <p className="text-[11px] text-zinc-400">
                                AMV, GMV &amp; Velocity
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SurfaceCard>
              </MotionReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
