import { useEffect, useRef, type CSSProperties } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Code2, Film, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { SocialIcon } from './SocialIcon'

interface HeroParallaxProps {
  onExploreProjects: () => void
  onExploreAbout: () => void
}

const EVENING_STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${((i * 29) % 94) + 3}%`,
  top: `${((i * 13) % 34) + 3}%`,
  size: i % 5 === 0 ? 2.5 : 1.5,
  delay: `${((i % 7) * 0.55).toFixed(2)}s`,
  duration: `${(2.8 + (i % 4) * 0.85).toFixed(2)}s`,
}))

const SUNSET_EMBERS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${10 + ((i * 19) % 80)}%`,
  top: `${44 + ((i * 13) % 44)}%`,
  size: 2.5 + (i % 3) * 1.5,
  delay: `${(i * 0.38).toFixed(2)}s`,
  duration: `${(4.2 + (i % 4) * 1.1).toFixed(2)}s`,
}))

export function HeroParallax({
  onExploreProjects,
  onExploreAbout,
}: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Zero-rerender GPU mouse parallax via MotionValues + Springs!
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

  // Multi-layer scroll parallax: beach sunset zooms gently while palm silhouettes part wide open!
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  const leftPalmX = useTransform(scrollYProgress, [0, 0.78], ['0%', '-56%'])
  const rightPalmX = useTransform(scrollYProgress, [0, 0.78], ['0%', '56%'])
  const palmScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.35])
  const palmOpacity = useTransform(scrollYProgress, [0.46, 0.9], [1, 0])

  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const subjectScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  const identityY = useTransform(scrollYProgress, [0, 0.75], ['0%', '-42%'])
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
      className="relative h-[165vh] w-full bg-[#060913]"
    >
      {/* Sticky full-viewport beach sunset cinema canvas */}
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
          {/* Subtle twilight navy top tint + deep shore fade into #060913 */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f24]/60 via-orange-950/10 to-[#060913]" />

          {/* Breathing golden-amber sun flare right at the ocean horizon */}
          <div className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-[340px] w-[520px] rounded-full bg-gradient-to-t from-orange-500/30 via-amber-300/25 to-rose-400/10 blur-[95px] animate-pulse-glow" />
        </motion.div>

        {/* LAYER 2: GPU-Accelerated Early Evening Stars */}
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
              className="animate-twinkle absolute rounded-full bg-amber-50 shadow-[0_0_8px_rgba(255,237,213,0.85)]"
            />
          ))}
        </div>

        {/* LAYER 3: Riefky's REAL Back-View Silhouette facing the Sunset Ocean! */}
        <motion.div
          style={{ y: subjectY, scale: subjectScale, x: subjectMouseX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end will-change-transform"
        >
          <div className="relative h-[37vh] sm:h-[49vh] w-auto flex items-end justify-center">
            {/* Golden sunset backlight rim halo behind head & shoulders */}
            <div className="pointer-events-none absolute bottom-[34%] left-1/2 -translate-x-1/2 h-48 w-64 rounded-full bg-gradient-to-t from-orange-500/25 via-amber-300/35 to-transparent blur-3xl" />

            <img
              src={PROFILE.images.heroSubject}
              alt="Muhammad Riefky Rahmana looking at the sunset beach"
              className="relative h-full w-auto max-w-[90vw] object-contain object-bottom drop-shadow-[0_-6px_30px_rgba(251,146,60,0.28)]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
              }}
            />
          </div>
        </motion.div>

        {/* LAYER 4: Parting Tropical Beach Palm Trees (Framing Left & Right cleanly without covering center text!) */}
        <motion.div
          style={{ x: leftPalmX, scale: palmScale, opacity: palmOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[26vw] sm:w-[25vw] max-w-[360px] origin-left will-change-transform"
        >
          <svg
            viewBox="0 0 420 900"
            preserveAspectRatio="none"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Leaning Left Coconut Palm Trunk */}
            <path
              d="M-30 900 C20 710 68 525 108 320 C116 275 122 245 128 215 L162 224 C152 262 142 300 132 348 C98 538 56 725 22 900 Z"
              fill="#070812"
            />
            {/* Sweeping Tropical Palm Fronds */}
            <path
              d="M140 220 C85 135 20 92 -30 80 C34 58 106 88 156 178 C196 96 262 56 336 42 C282 90 228 134 172 200 C236 172 298 168 368 196 C304 208 236 220 168 236 C228 248 286 280 338 336 C272 310 212 284 156 254 C178 312 186 385 176 462 C152 394 138 328 134 256 C86 310 34 340 -30 354 C18 298 76 256 140 220 Z"
              fill="#070812"
            />
            <path
              d="M156 178 C196 96 262 56 336 42 M172 200 C236 172 298 168 368 196 M168 236 C228 248 286 280 338 336"
              stroke="#fb923c"
              strokeOpacity="0.28"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M-20 675 C42 662 96 690 144 748 C192 762 238 808 278 900 H-20 Z"
              fill="#060812"
            />
          </svg>
        </motion.div>

        <motion.div
          style={{ x: rightPalmX, scale: palmScale, opacity: palmOpacity }}
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[26vw] sm:w-[25vw] max-w-[360px] origin-right will-change-transform"
        >
          <svg
            viewBox="0 0 420 900"
            preserveAspectRatio="none"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Leaning Right Coconut Palm Trunk */}
            <path
              d="M450 900 C400 710 352 525 312 320 C304 275 298 245 292 215 L258 224 C268 262 278 300 288 348 C322 538 364 725 398 900 Z"
              fill="#070812"
            />
            {/* Sweeping Tropical Palm Fronds */}
            <path
              d="M280 220 C335 135 400 92 450 80 C386 58 314 88 264 178 C224 96 158 56 84 42 C138 90 192 134 248 200 C184 172 122 168 52 196 C116 208 184 220 252 236 C192 248 134 280 82 336 C148 310 208 284 264 254 C242 312 234 385 244 462 C268 394 282 328 286 256 C334 310 386 340 450 354 C402 298 344 256 280 220 Z"
              fill="#070812"
            />
            <path
              d="M264 178 C224 96 158 56 84 42 M248 200 C184 172 122 168 52 196 M252 236 C192 248 134 280 82 336"
              stroke="#fb923c"
              strokeOpacity="0.28"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M440 675 C378 662 324 690 276 748 C228 762 182 808 142 900 H440 Z"
              fill="#060812"
            />
          </svg>
        </motion.div>

        {/* LAYER 5: Opening Identity Overlay (z-30 cleanly above palms so 100% legible!) */}
        <motion.div
          style={{ y: identityY, opacity: identityOpacity }}
          className="relative z-30 flex h-full flex-col items-center justify-start pt-[88px] sm:pt-28 px-4 sm:px-5 text-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-amber-200/25 bg-[#090d1b]/55 px-4 py-1.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          >
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_12px_#fbbf24]" />
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-amber-50">
              <Film className="w-3.5 h-3.5 text-amber-300" />
              Video Editor
              <span className="text-white/40">&amp;</span>
              <Code2 className="w-3.5 h-3.5 text-sky-300" />
              Developer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
          >
            Muhammad{' '}
            <span className="bg-gradient-to-r from-white via-amber-100 to-orange-300 bg-clip-text text-transparent">
              Riefky Rahmana
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52 }}
            className="mt-3 max-w-xl text-xs sm:text-sm md:text-base text-amber-50/90 leading-relaxed drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]"
          >
            {PROFILE.heroTagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <button
              type="button"
              onClick={onExploreProjects}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-orange-500 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_30px_rgba(249,115,22,0.35)] transition-all hover:scale-[1.03] hover:brightness-110"
            >
              <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
              Lihat Dev Projects
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#090d1b]/60 p-1 backdrop-blur-md">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  title={`${s.name} (${s.handle})`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-all hover:bg-amber-500 hover:text-slate-950 hover:scale-110"
                >
                  <SocialIcon id={s.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* GPU-Accelerated Floating Golden Sunset Embers */}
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
              className="animate-ember absolute rounded-full bg-amber-200/85 shadow-[0_0_10px_rgba(251,191,36,0.85)]"
            />
          ))}
        </div>

        {/* Bottom seamless shoreline fade into #060913 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#060913] via-[#060913]/50 to-transparent" />

        {/* Clean Scroll Cue placed at bottom-right so hoodie text stays 100% clear! */}
        <motion.button
          type="button"
          onClick={onExploreAbout}
          style={{ opacity: identityOpacity }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-5 right-4 sm:bottom-7 sm:right-10 z-30 flex items-center gap-2 rounded-full border border-amber-200/25 bg-[#060913]/65 px-3 py-1.5 sm:px-3.5 sm:py-2 text-amber-100/90 backdrop-blur-md hover:border-amber-300/60 hover:text-white transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            Scroll
          </span>
          <ArrowDown className="w-3.5 h-3.5 text-amber-300" />
        </motion.button>

        {/* Scroll-linked dark veil transitioning cleanly into About Me */}
        <motion.div
          style={{ opacity: darkCurtainOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#060913]"
        />
      </div>
    </section>
  )
}
