import { motion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Cpu,
  Film,
  GraduationCap,
  MapPin,
  School,
  Zap,
} from 'lucide-react'
import { EDUCATION_TIMELINE, PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'
import { Magnetic } from './Magnetic'
import { HoloCard } from './HoloCard'
import { VelocityMarquee } from './VelocityMarquee'

export type PortfolioTab = 'all' | 'videos' | 'projects' | 'skills'

interface AboutSectionProps {
  onGoToWork: (tab?: PortfolioTab) => void
}

export function AboutSection({ onGoToWork }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative z-10 bg-cyber-void/90 text-white pt-24 pb-20 sm:pt-32 sm:pb-28 overflow-hidden"
    >
      {/* Volumetric Plasma Nebula Backlighting */}
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-[440px] w-[440px] rounded-full bg-cyan-500/[0.11] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-10 left-[-10%] h-[460px] w-[460px] rounded-full bg-violet-600/[0.12] blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Futuristic Kinetic Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
            <Zap className="w-3 h-3" />
            Creator Profile
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.04]">
            <span className="text-chrome">Engineering Web Systems.</span>{' '}
            <span className="text-solar-plasma">Directing Motion VFX.</span>
          </h2>
        </motion.div>

        {/* Main Futuristic Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT (5 cols): 3D Holographic Orbital Portrait Chamber */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <HoloCard
              tiltStrength={5}
              glowColor="rgba(34, 211, 238, 0.22)"
              className="shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
            >
              <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                {/* Identity Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {PROFILE.location}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-bold text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.18)]">
                    @zrfkyyy
                  </span>
                </div>

                {/* Single Clean Studio Portrait inside Orbital HUD Rings */}
                <div className="relative my-5 flex-1 flex items-end justify-center min-h-[310px] sm:min-h-[360px] rounded-2xl border border-cyan-400/15 bg-gradient-to-b from-cyan-500/[0.06] via-[#070b15] to-[#04060c] overflow-hidden pt-4">
                  {/* Counter-Rotating Futuristic HUD Rings */}
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[290px] w-[290px] sm:h-[320px] sm:w-[320px]">
                    <div className="h-full w-full rounded-full border border-dashed border-cyan-400/20 animate-orbit-slow" />
                  </div>
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[225px] w-[225px] sm:h-[250px] sm:w-[250px]">
                    <div className="h-full w-full rounded-full border border-violet-400/20 border-t-cyan-300/60 border-r-transparent animate-orbit-reverse" />
                  </div>

                  {/* Volumetric Plasma Halo */}
                  <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 h-48 w-48 rounded-full bg-gradient-to-tr from-cyan-500/20 via-violet-500/18 to-amber-400/12 blur-3xl" />

                  <img
                    src={PROFILE.images.portraitMain}
                    alt="Muhammad Riefky Rahmana"
                    className="relative z-10 h-[300px] sm:h-[345px] w-auto object-contain object-bottom portrait-fade-mask select-none"
                  />
                </div>

                {/* Glowing Social Dock */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                    Direct Channels
                  </span>
                  <div className="flex items-center gap-2">
                    {PROFILE.socials.map((s) => (
                      <Magnetic key={s.id} strength={0.28}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          title={`${s.name} (${s.handle})`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]"
                        >
                          <SocialIcon id={s.id} className="w-4 h-4" />
                        </a>
                      </Magnetic>
                    ))}
                  </div>
                </div>
              </div>
            </HoloCard>
          </motion.div>

          {/* RIGHT (7 cols): Futuristic Identity Deck + Education + VFX Engine Modules */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            {/* Bio Manifesto HoloCard */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <HoloCard
                tiltStrength={3.5}
                glowColor="rgba(139, 92, 246, 0.2)"
                className="shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
                      <Film className="w-3.5 h-3.5" />
                      Motion VFX Editor
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-400/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-200">
                      <Code2 className="w-3.5 h-3.5" />
                      Web Developer
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {PROFILE.aboutBio}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Magnetic strength={0.22}>
                      <button
                        type="button"
                        onClick={() => onGoToWork('all')}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.4)] transition-all hover:brightness-110 active:scale-[0.98]"
                      >
                        Launch Showcase
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </Magnetic>
                    <Magnetic strength={0.22}>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] px-5 py-2.5 text-sm font-semibold text-cyan-100 transition-all hover:border-cyan-300/70 hover:bg-cyan-400/15"
                      >
                        Start a Project
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </HoloCard>
            </motion.div>

            {/* Bottom Split Futuristic Modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 flex-1">
              {/* Academic Track Module */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.14 }}
                className="h-full"
              >
                <HoloCard tiltStrength={4.5} glowColor="rgba(56, 189, 248, 0.2)">
                  <div className="p-5 sm:p-6 flex h-full flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300 mb-4 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" />
                        Education
                      </p>
                      <div className="space-y-3.5">
                        {EDUCATION_TIMELINE.map((edu) => (
                          <div
                            key={edu.id}
                            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:border-cyan-400/40"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                                {edu.icon === 'graduation' ? (
                                  <GraduationCap className="w-3.5 h-3.5" />
                                ) : (
                                  <School className="w-3.5 h-3.5" />
                                )}
                              </span>
                              <span className="font-mono text-[11px] text-cyan-200/80">
                                {edu.period}
                              </span>
                            </div>
                            <h4 className="mt-2.5 font-display text-sm sm:text-base font-bold text-white">
                              {edu.org}
                            </h4>
                            <p className="mt-0.5 text-xs text-slate-300 leading-snug">
                              {edu.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </HoloCard>
              </motion.div>

              {/* VFX Engines & Dev Metrics Module */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="h-full"
              >
                <HoloCard tiltStrength={4.5} glowColor="rgba(168, 85, 247, 0.22)">
                  <div className="p-5 sm:p-6 flex h-full flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300 mb-4 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        Core Engines
                      </p>

                      {/* Official After Effects & Alight Motion Glowing Tiles */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onGoToWork('videos')}
                          data-cursor="open"
                          className="group rounded-2xl border border-indigo-400/25 bg-indigo-500/[0.1] p-3 text-left transition-all hover:border-indigo-300/70 hover:bg-indigo-500/20 hover:shadow-[0_0_24px_rgba(99,102,241,0.3)]"
                        >
                          <img
                            src="/images/logo-after-effects.png"
                            alt="Adobe After Effects"
                            className="h-8 w-8 rounded-lg object-contain"
                          />
                          <p className="mt-2.5 text-xs font-bold text-white">
                            After Effects
                          </p>
                          <p className="text-[10px] font-mono text-indigo-200/85">
                            Motion &amp; VFX
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => onGoToWork('videos')}
                          data-cursor="open"
                          className="group rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.1] p-3 text-left transition-all hover:border-emerald-300/70 hover:bg-emerald-500/20 hover:shadow-[0_0_24px_rgba(16,185,129,0.28)]"
                        >
                          <img
                            src="/images/logo-alight-motion.png"
                            alt="Alight Motion"
                            className="h-8 w-8 rounded-lg object-contain"
                          />
                          <p className="mt-2.5 text-xs font-bold text-white">
                            Alight Motion
                          </p>
                          <p className="text-[10px] font-mono text-emerald-200/85">
                            AMV &amp; GMV
                          </p>
                        </button>
                      </div>

                      <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">
                            Full-Stack Web
                          </span>
                          <span className="font-mono text-[10px] text-cyan-300">
                            3 LIVE APPS
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                          React, TypeScript, Tailwind CSS, Framer Motion, WebGL &amp; Vercel.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => onGoToWork('videos')}
                        className="text-cyan-300 hover:text-white transition-colors font-semibold"
                      >
                        7 Reels →
                      </button>
                      <button
                        type="button"
                        onClick={() => onGoToWork('projects')}
                        className="text-violet-300 hover:text-white transition-colors font-semibold"
                      >
                        3 Web Apps →
                      </button>
                    </div>
                  </div>
                </HoloCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Velocity-Reactive Plasma Marquee */}
      <VelocityMarquee />
    </section>
  )
}
