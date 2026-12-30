import { useEffect, useRef } from 'react'
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Play } from 'lucide-react'
import { VIDEO_EDITS } from '../data/portfolioData'
import { Magnetic } from './Magnetic'
import { RollingText } from './RollingText'
import type { PortfolioTab } from './AboutSection'

interface ShowreelBannerProps {
  onSelectWork: (tab: PortfolioTab) => void
}

/**
 * Full-width CinemaScope showreel banner playing a real montage of Riefky's edits
 * with scroll-linked scale expansion and converging Syne kinetic typography.
 */
export function ShowreelBanner({ onSelectWork }: ShowreelBannerProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.2 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  })

  const frameScale = useTransform(smooth, [0, 0.45, 1], [0.91, 1, 0.96])
  const leftWordX = useTransform(smooth, [0.05, 0.46], ['-38%', '0%'])
  const rightWordX = useTransform(smooth, [0.14, 0.54], ['38%', '0%'])
  const wordsOpacity = useTransform(smooth, [0.05, 0.36], [0, 1])

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    if (isInView) {
      vid.play().catch(() => {})
    } else {
      vid.pause()
    }
  }, [isInView])

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 overflow-hidden"
    >
      <motion.div
        style={{ scale: frameScale }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] sm:rounded-[34px] border border-purple-300/20 bg-[#0d0818] shadow-[0_30px_90px_rgba(0,0,0,0.6)] will-change-transform"
      >
        {/* Full-Bleed Real Motion Edit Montage */}
        <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden">
          <video
            ref={videoRef}
            src="/videos/showreel-banner.mp4"
            poster="/images/video-edit-1.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center brightness-[0.68] contrast-[1.08]"
          />

          {/* Velvet Purple Cinema Vignette Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08060e]/92 via-[#120926]/45 to-[#08060e]/65" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-950/55 via-transparent to-fuchsia-950/45" />

          {/* Top Cinema Bar */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-7 right-4 sm:right-7 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-black/45 px-3.5 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-purple-100 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
              Showreel Montage
            </span>

            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 pl-1.5 pr-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <img
                  src="/images/logo-after-effects.png"
                  alt="Adobe After Effects"
                  className="h-4 w-4 rounded object-contain"
                />
                After Effects
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 pl-1.5 pr-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <img
                  src="/images/logo-alight-motion.png"
                  alt="Alight Motion"
                  className="h-4 w-4 rounded object-contain"
                />
                Alight Motion
              </span>
            </div>
          </div>

          {/* Center Converging Syne Typography + Actions */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <div className="overflow-hidden">
              <motion.h3
                style={{ x: leftWordX, opacity: wordsOpacity }}
                className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)] will-change-transform"
              >
                MOTION &amp; VFX
              </motion.h3>
            </div>
            <div className="overflow-hidden -mt-1">
              <motion.p
                style={{ x: rightWordX, opacity: wordsOpacity }}
                className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-amethyst will-change-transform"
              >
                REEL SHOWCASE
              </motion.p>
            </div>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => onSelectWork('videos')}
                  className="group/roll inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_30px_rgba(147,51,234,0.45)] transition-all hover:brightness-110"
                >
                  <RollingText>
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Explore {VIDEO_EDITS.length} Video Edits
                  </RollingText>
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => onSelectWork('projects')}
                  className="group/roll inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-purple-300/70 hover:bg-purple-500/25"
                >
                  <RollingText>
                    <Code2 className="w-3.5 h-3.5 text-purple-300" />
                    Web Projects
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </RollingText>
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
