import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Film, GraduationCap, MapPin, School } from 'lucide-react'
import { EDUCATION_TIMELINE, PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'
import { Magnetic } from './Magnetic'
import { MaskReveal, MOTION_EASE } from './MotionReveal'
import { VelocityMarquee } from './VelocityMarquee'

export type PortfolioTab = 'projects' | 'videos' | 'skills'

interface AboutSectionProps {
  onGoToWork: (tab?: PortfolioTab) => void
}

export function AboutSection({ onGoToWork }: AboutSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  // Motion-Graphics Roto-Layer Parallax: giant warm type & cutout portrait glide at distinct depths
  const bgTypeLeft = useTransform(scrollYProgress, [0, 1], ['-5%', '7%'])
  const bgTypeRight = useTransform(scrollYProgress, [0, 1], ['7%', '-5%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['22px', '-24px'])

  return (
    <section
      id="about"
      ref={stageRef}
      className="relative bg-motion-studio text-slate-950 pt-24 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Warm Sunlit Ambient Blushes (Alive, never gloomy!) */}
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-full bg-orange-400/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Bold Masked Kinetic Intro Headline */}
        <div className="border-b border-slate-900/10 pb-10 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 border border-orange-200 px-3 py-1 text-xs font-bold text-orange-700">
                  <Film className="w-3.5 h-3.5" />
                  Motion VFX Editor
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700">
                  <Code2 className="w-3.5 h-3.5" />
                  Web Developer
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-6xl md:text-[66px] font-bold tracking-[-0.03em] leading-[0.98] text-slate-950">
                <MaskReveal delay={0}>Muhammad Riefky</MaskReveal>
                <MaskReveal delay={0.08} className="text-orange-500">
                  Rahmana.
                </MaskReveal>
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.14, ease: MOTION_EASE }}
              className="max-w-sm space-y-2"
            >
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                {PROFILE.location}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Combining modern web engineering with high-energy AMV, GMV, and motion graphics editing.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Open Sunlit Roto-Layer Portrait + Energetic Profile Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 sm:pt-16 items-center">
          {/* LEFT (5 cols): Open Roto-Layer Parallax Portrait (Clean, bright, zero box/rings!) */}
          <div className="lg:col-span-5 relative flex items-end justify-center min-h-[360px] sm:min-h-[430px] rounded-3xl bg-gradient-to-b from-orange-100/70 via-amber-50/50 to-transparent overflow-hidden pt-6">
            {/* Warm Golden Sunlit Halo behind subject */}
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-gradient-to-tr from-orange-300/45 via-amber-200/40 to-sky-200/35 blur-3xl" />

            {/* Oversized Sliding Kinetic Background Type behind Cutout Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-1 select-none overflow-hidden"
            >
              <motion.span
                style={{ x: bgTypeLeft }}
                className="font-display text-[84px] sm:text-[104px] font-bold leading-[0.86] tracking-[-0.04em] text-slate-900/[0.06] whitespace-nowrap will-change-transform"
              >
                ZRFKYYY
              </motion.span>
              <motion.span
                style={{ x: bgTypeRight }}
                className="font-display text-[84px] sm:text-[104px] font-bold leading-[0.86] tracking-[-0.04em] text-transparent whitespace-nowrap will-change-transform"
              >
                <span style={{ WebkitTextStroke: '1.25px rgba(249,115,22,0.24)' }}>
                  MOTION
                </span>
              </motion.span>
              <motion.span
                style={{ x: bgTypeLeft }}
                className="font-display text-[84px] sm:text-[104px] font-bold leading-[0.86] tracking-[-0.04em] text-slate-900/[0.05] whitespace-nowrap will-change-transform"
              >
                DEV · VFX
              </motion.span>
            </div>

            {/* Clean Single Cutout Portrait moving on Foreground Layer */}
            <motion.div
              style={{ y: portraitY }}
              className="relative z-10 flex items-end justify-center will-change-transform"
            >
              <img
                src={PROFILE.images.portraitMain}
                alt="Muhammad Riefky Rahmana"
                className="h-[340px] sm:h-[405px] w-auto object-contain object-bottom portrait-fade-mask select-none drop-shadow-[0_18px_28px_rgba(15,23,42,0.12)]"
              />
            </motion.div>
          </div>

          {/* RIGHT (7 cols): Bio, Actions, Education & Official Tools */}
          <div className="lg:col-span-7 space-y-9">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: MOTION_EASE }}
            >
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {PROFILE.aboutBio}
              </p>

              {/* Direct Discipline Jump Actions + Social Icons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onGoToWork('projects')}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] transition-all hover:bg-blue-700 active:scale-[0.98]"
                  >
                    Web Projects
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-all hover:bg-orange-600 active:scale-[0.98]"
                  >
                    Video Edits
                    <ArrowUpRight className="w-4 h-4" />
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
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/12 bg-white text-slate-700 shadow-sm transition-all hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                      >
                        <SocialIcon id={s.id} className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Clean 2-Column Education & Software Stack */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-900/10">
              {/* Education */}
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">
                  Education
                </p>
                <div className="space-y-3.5">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-2xl border border-slate-900/[0.08] bg-white p-4 shadow-[0_6px_20px_rgba(15,23,42,0.04)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          {edu.icon === 'graduation' ? (
                            <GraduationCap className="w-4 h-4" />
                          ) : (
                            <School className="w-4 h-4" />
                          )}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-slate-500">
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-sm sm:text-base font-bold text-slate-950">
                        {edu.org}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                        {edu.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Editing Software Stack */}
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">
                  Motion Software
                </p>
                <div className="space-y-3.5">
                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="group flex w-full items-center justify-between rounded-2xl border border-indigo-200/80 bg-white p-4 text-left shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-all hover:border-indigo-400 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src="/images/logo-after-effects.png"
                        alt="Adobe After Effects"
                        className="h-9 w-9 rounded-xl object-contain"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-950">
                          Adobe After Effects
                        </p>
                        <p className="text-xs text-slate-500">
                          Motion Graphics &amp; VFX
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="group flex w-full items-center justify-between rounded-2xl border border-emerald-200/80 bg-white p-4 text-left shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-all hover:border-emerald-400 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src="/images/logo-alight-motion.png"
                        alt="Alight Motion"
                        className="h-9 w-9 rounded-xl object-contain"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-950">
                          Alight Motion
                        </p>
                        <p className="text-xs text-slate-500">
                          AMV, GMV &amp; Velocity
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Energy Velocity-Reactive Marquee Ribbon */}
      <VelocityMarquee />
    </section>
  )
}
