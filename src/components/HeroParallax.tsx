import { useEffect, useRef, type CSSProperties } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2, Film } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'

interface HeroParallaxProps {
  onExploreProjects: () => void
  onExploreAbout: () => void
}

const EVENING_STARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${((i * 29) % 94) + 3}%`,
  top: `${((i * 13) % 32) + 3}%`,
  size: i % 5 === 0 ? 2.2 : 1.4,
  delay: `${((i % 7) * 0.55).toFixed(2)}s`,
  duration: `${(3.0 + (i % 4) * 0.85).toFixed(2)}s`,
}))

const SUNSET_EMBERS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 19) % 76)}%`,
  top: `${46 + ((i * 13) % 40)}%`,
  size: 2 + (i % 3) * 1.2,
  delay: `${(i * 0.42).toFixed(2)}s`,
  duration: `${(4.5 + (i % 4) * 1.1).toFixed(2)}s`,
}))

/** Realistic natural-aspect palm frond cluster (never stretches on mobile or desktop!) */
function PalmCanopySvg({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 360 360"
      preserveAspectRatio="xMinYMin meet"
      className={`h-full w-full ${flip ? '-scale-x-100' : ''}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Natural arched coastal palm fronds entering gracefully from top-left corner */}
      <g fill="#060812">
        {/* Frond 1 — sweeping upper arc */}
        <path d="M-20 45 C48 16 142 12 248 48 C186 44 128 52 72 72 C136 62 192 66 254 88 C182 84 114 90 54 108 C110 100 162 106 218 128 C148 122 86 124 30 138 L-20 112 Z" />
        {/* Frond 2 — mid-diagonal sweeping palm frond with organic feathered leaf blades */}
        <path d="M-25 88 C62 84 156 106 268 168 C210 154 162 148 112 148 C166 164 212 184 254 212 C196 196 144 186 92 182 C138 202 178 224 212 252 C156 230 108 214 58 206 C96 228 128 252 154 278 C102 252 56 232 8 222 L-25 170 Z" />
        {/* Frond 3 — lower drooping coastal palm frond */}
        <path d="M-20 148 C34 176 86 218 134 282 C96 256 64 238 32 226 C64 260 90 296 112 338 C76 306 46 278 16 256 C34 288 46 318 54 352 C26 316 4 282 -20 248 Z" />
        {/* Frond 4 — top-edge silhouette */}
        <path d="M-15 -10 C75 -10 178 4 295 36 C224 28 162 28 104 38 C166 38 222 46 280 68 C206 58 138 56 76 66 L-15 36 Z" />
      </g>
      {/* Subtle warm golden sunset rim light tracing frond spines */}
      <g stroke="#fb923c" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round">
        <path d="M-10 46 C64 24 150 24 238 48" />
        <path d="M-10 92 C78 92 162 114 252 166" />
        <path d="M-10 154 C42 184 86 224 124 274" />
      </g>
    </svg>
  )
}

export function HeroParallax({
  onExploreProjects,
  onExploreAbout,
}: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { stiffness: 70, damping: 24 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 70, damping: 24 })

  const bgMouseX = useTransform(smoothMouseX, [-1, 1], [10, -10])
  const bgMouseY = useTransform(smoothMouseY, [-1, 1], [6, -6])
  const subjectMouseX = useTransform(smoothMouseX, [-1, 1], [-8, 8])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Smooth scroll-linked parallax
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.16])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  const leftPalmX = useTransform(scrollYProgress, [0, 0.78], ['0%', '-62%'])
  const rightPalmX = useTransform(scrollYProgress, [0, 0.78], ['0%', '62%'])
  const palmScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.3])
  const palmOpacity = useTransform(scrollYProgress, [0.46, 0.88], [1, 0])

  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const subjectScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])

  const identityY = useTransform(scrollYProgress, [0, 0.75], ['0%', '-40%'])
  const identityOpacity = useTransform(scrollYProgress, [0, 0.52], [1, 0])

  const darkCurtainOpacity = useTransform(scrollYProgress, [0.56, 0.98], [0, 1])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[155vh] w-full bg-[#060913]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* LAYER 1: Golden-Hour Beach Sunset Horizon Backdrop */}
        <motion.div
          style={{ scale: bgScale, y: bgY, x: bgMouseX }}
          className="absolute -inset-6 will-change-transform"
        >
          <motion.div style={{ y: bgMouseY }} className="h-full w-full">
            <img
              src={PROFILE.images.heroBackground}
              alt="Golden sunset beach horizon"
              className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.06]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#080d1f]/65 via-orange-950/10 to-[#060913]" />

          {/* Soft golden horizon sun glow */}
          <div className="pointer-events-none absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 h-[320px] w-[480px] rounded-full bg-gradient-to-t from-orange-500/28 via-amber-300/22 to-rose-400/10 blur-[95px] animate-pulse-glow" />
        </motion.div>

        {/* LAYER 2: Subtle Evening Stars */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {EVENING_STARS.map((s) => (
            <span
              key={s.id}
              style={
                {
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  '--dur': s.duration,
                  '--delay': s.delay,
                } as CSSProperties
              }
              className="animate-twinkle absolute rounded-full bg-amber-50 shadow-[0_0_8px_rgba(255,237,213,0.8)]"
            />
          ))}
        </div>

        {/* LAYER 3: Clean Back-View Silhouette facing the Sunset Ocean */}
        <motion.div
          style={{ y: subjectY, scale: subjectScale, x: subjectMouseX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end will-change-transform"
        >
          <div className="relative h-[40vh] sm:h-[49vh] w-auto flex items-end justify-center">
            {/* Soft warm sunset backlight halo */}
            <div className="pointer-events-none absolute bottom-[36%] left-1/2 -translate-x-1/2 h-44 w-60 rounded-full bg-gradient-to-t from-orange-500/22 via-amber-300/28 to-transparent blur-3xl" />

            <img
              src={PROFILE.images.heroSubject}
              alt="Muhammad Riefky Rahmana overlooking the sunset ocean"
              className="relative h-full w-auto max-w-[90vw] object-contain object-bottom"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
              }}
            />
          </div>
        </motion.div>

        {/* LAYER 4: Natural-Proportion Parting Palm Fronds (Zero stretching on mobile or desktop!) */}
        <motion.div
          style={{ x: leftPalmX, scale: palmScale, opacity: palmOpacity }}
          className="pointer-events-none absolute top-0 left-0 z-20 w-[165px] h-[165px] sm:w-[300px] sm:h-[300px] lg:w-[380px] lg:h-[380px] origin-top-left will-change-transform"
        >
          <PalmCanopySvg />
        </motion.div>

        <motion.div
          style={{ x: rightPalmX, scale: palmScale, opacity: palmOpacity }}
          className="pointer-events-none absolute top-0 right-0 z-20 w-[165px] h-[165px] sm:w-[300px] sm:h-[300px] lg:w-[380px] lg:h-[380px] origin-top-right will-change-transform"
        >
          <PalmCanopySvg flip />
        </motion.div>

        {/* LAYER 5: Executive Identity Header */}
        <motion.div
          style={{ y: identityY, opacity: identityOpacity }}
          className="relative z-30 flex h-full flex-col items-center justify-start pt-20 sm:pt-28 px-5 text-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-[#090d1b]/60 px-4 py-1.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-amber-50">
              <Film className="w-3.5 h-3.5 text-amber-300" />
              Video Editor
              <span className="text-white/40">&amp;</span>
              <Code2 className="w-3.5 h-3.5 text-sky-300" />
              Web Developer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
          >
            Muhammad{' '}
            <span className="bg-gradient-to-r from-white via-amber-100 to-orange-300 bg-clip-text text-transparent">
              Riefky Rahmana
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-3 max-w-xl text-xs sm:text-sm md:text-base text-amber-50/90 leading-relaxed drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]"
          >
            {PROFILE.heroTagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <button
              type="button"
              onClick={onExploreProjects}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] hover:brightness-110"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#090d1b]/60 p-1 backdrop-blur-md">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  title={`${s.name} (${s.handle})`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-all hover:bg-white hover:text-slate-950 hover:scale-110"
                >
                  <SocialIcon id={s.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Golden Embers */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {SUNSET_EMBERS.map((f) => (
            <span
              key={f.id}
              style={
                {
                  left: f.left,
                  top: f.top,
                  width: f.size,
                  height: f.size,
                  '--dur': f.duration,
                  '--delay': f.delay,
                } as CSSProperties
              }
              className="animate-ember absolute rounded-full bg-amber-200/80 shadow-[0_0_10px_rgba(251,191,36,0.8)]"
            />
          ))}
        </div>

        {/* Bottom seamless vignette into #060913 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#060913] via-[#060913]/50 to-transparent" />

        {/* Clean Scroll Indicator */}
        <motion.button
          type="button"
          onClick={onExploreAbout}
          style={{ opacity: identityOpacity }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-5 right-4 sm:bottom-7 sm:right-10 z-30 flex items-center gap-2 rounded-full border border-amber-200/25 bg-[#060913]/65 px-3.5 py-2 text-amber-100/90 backdrop-blur-md hover:border-amber-300/60 hover:text-white transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            Scroll
          </span>
          <ArrowDown className="w-3.5 h-3.5 text-amber-300" />
        </motion.button>

        {/* Scroll-linked dark transition veil */}
        <motion.div
          style={{ opacity: darkCurtainOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#060913]"
        />
      </div>
    </section>
  )
}
