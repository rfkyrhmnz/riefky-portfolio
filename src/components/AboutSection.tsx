import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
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

  // True After Effects-style roto-layer separation: background type & foreground portrait shift at different speeds
  const bgTypeLeft = useTransform(scrollYProgress, [0, 1], ['-6%', '8%'])
  const bgTypeRight = useTransform(scrollYProgress, [0, 1], ['8%', '-6%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['22px', '-26px'])

  return (
    <section
      id="about"
      ref={stageRef}
      className="relative bg-[#050506] text-white pt-24 pb-20 sm:pt-32 sm:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Top Kinetic Split Headline (Masked Line-by-Line Motion Reveal) */}
        <div className="border-b border-white/10 pb-10 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-4xl sm:text-6xl md:text-[68px] font-bold tracking-[-0.03em] leading-[0.98] text-white">
              <MaskReveal delay={0}>Motion VFX Editor</MaskReveal>
              <MaskReveal delay={0.09} className="text-zinc-500">
                &amp; Web Developer.
              </MaskReveal>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.16, ease: MOTION_EASE }}
              className="max-w-sm text-sm text-zinc-400 leading-relaxed"
            >
              Based in {PROFILE.location}. Focused on clean web applications, AMV/GMV motion editing, and kinetic visual craft.
            </motion.p>
          </div>
        </div>

        {/* Main Architectural Composition: Open Roto-Layer Portrait + Structured Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 sm:pt-16 items-center">
          {/* LEFT (5 cols): Open Roto-Layer Parallax Portrait (NO box, NO radar rings, NO neon!) */}
          <div className="lg:col-span-5 relative flex items-end justify-center min-h-[360px] sm:min-h-[430px] overflow-hidden">
            {/* Oversized Kinetic Background Type Layer behind Cutout Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-1 select-none overflow-hidden"
            >
              <motion.span
                style={{ x: bgTypeLeft }}
                className="font-display text-[84px] sm:text-[106px] font-bold leading-[0.86] tracking-[-0.04em] text-white/[0.045] whitespace-nowrap will-change-transform"
              >
                ZRFKYYY
              </motion.span>
              <motion.span
                style={{ x: bgTypeRight }}
                className="font-display text-[84px] sm:text-[106px] font-bold leading-[0.86] tracking-[-0.04em] text-transparent whitespace-nowrap will-change-transform"
              >
                <span style={{ WebkitTextStroke: '1px rgba(255,255,255,0.09)' }}>
                  MOTION
                </span>
              </motion.span>
              <motion.span
                style={{ x: bgTypeLeft }}
                className="font-display text-[84px] sm:text-[106px] font-bold leading-[0.86] tracking-[-0.04em] text-white/[0.035] whitespace-nowrap will-change-transform"
              >
                DEV · VFX
              </motion.span>
            </div>

            {/* Clean Single Cutout Portrait moving on Foreground Depth Layer */}
            <motion.div
              style={{ y: portraitY }}
              className="relative z-10 flex items-end justify-center will-change-transform"
            >
              <img
                src={PROFILE.images.portraitMain}
                alt="Muhammad Riefky Rahmana"
                className="h-[340px] sm:h-[410px] w-auto object-contain object-bottom portrait-fade-mask select-none"
              />
            </motion.div>
          </div>

          {/* RIGHT (7 cols): Editorial Bio, Education & Software Index */}
          <div className="lg:col-span-7 space-y-10">
            {/* Name & Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: MOTION_EASE }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                {PROFILE.fullName}
              </p>
              <p className="mt-4 text-base sm:text-lg text-zinc-200 leading-relaxed">
                {PROFILE.aboutBio}
              </p>

              {/* Actions + Social Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onGoToWork('projects')}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-zinc-200 active:scale-[0.98]"
                  >
                    Web Projects
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.06]"
                  >
                    Video Edits
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </Magnetic>

                <div className="flex items-center gap-1.5 sm:ml-2">
                  {PROFILE.socials.map((s) => (
                    <Magnetic key={s.id} strength={0.25}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        title={`${s.name} (${s.handle})`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-zinc-300 transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        <SocialIcon id={s.id} className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Clean Architectural 2-Column Index: Education & Editing Tools */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
              {/* Education List */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                  Education
                </p>
                <div className="space-y-4">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.id} className="group">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-sm sm:text-base font-semibold text-white">
                          {edu.org}
                        </h3>
                        <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-400 leading-relaxed">
                        {edu.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary Editing & Dev Stack */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                  Primary Tools
                </p>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#0d0d10] px-3.5 py-2.5 text-left transition-colors hover:border-white/25"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/logo-after-effects.png"
                        alt="Adobe After Effects"
                        className="h-7 w-7 rounded-md object-contain"
                      />
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-white">
                          Adobe After Effects
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Motion Graphics &amp; VFX
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onGoToWork('videos')}
                    className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#0d0d10] px-3.5 py-2.5 text-left transition-colors hover:border-white/25"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/logo-alight-motion.png"
                        alt="Alight Motion"
                        className="h-7 w-7 rounded-md object-contain"
                      />
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-white">
                          Alight Motion
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          AMV, GMV &amp; Velocity
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Velocity-Reactive Kinetic Typographic Marquee */}
      <VelocityMarquee />
    </section>
  )
}
