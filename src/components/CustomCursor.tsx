import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'

type CursorVariant = 'default' | 'link' | 'play' | 'view' | 'open'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>('default')

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const dotX = useSpring(rawX, { stiffness: 780, damping: 42, mass: 0.22 })
  const dotY = useSpring(rawY, { stiffness: 780, damping: 42, mass: 0.22 })

  const ringX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.45 })
  const ringY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.45 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default'
      if (target.closest('iframe')) return 'default'
      const tagged = target.closest('[data-cursor]')
      if (tagged) {
        const val = tagged.getAttribute('data-cursor')
        if (val === 'play' || val === 'view' || val === 'open' || val === 'link') {
          return val
        }
      }
      if (target.closest('a, button, input, textarea, select, [role="button"]')) {
        return 'link'
      }
      return 'default'
    }

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      const isOverIframe = e.target instanceof Element && Boolean(e.target.closest('iframe'))
      setVisible(!isOverIframe)
      setVariant(resolveVariant(e.target))
    }

    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [enabled, rawX, rawY])

  if (!enabled) return null

  const isPill = variant === 'play' || variant === 'view' || variant === 'open'
  const ringSize = variant === 'link' ? 46 : 32

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      {/* Futuristic Outer Reticle / Action Pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : 1,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        {isPill ? (
          <motion.div
            key={variant}
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 440, damping: 26 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase backdrop-blur-xl border ${
              variant === 'play'
                ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 border-cyan-200/80 shadow-[0_0_28px_rgba(34,211,238,0.65)]'
                : variant === 'view'
                  ? 'bg-[#070b16]/92 text-cyan-200 border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.45)]'
                  : 'bg-violet-500/90 text-white border-violet-300/70 shadow-[0_0_24px_rgba(139,92,246,0.55)]'
            }`}
          >
            {variant === 'play' && (
              <>
                <Play className="w-3 h-3 fill-slate-950" />
                Play
              </>
            )}
            {variant === 'view' && (
              <>
                Preview
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
              </>
            )}
            {variant === 'open' && <>Inspect</>}
          </motion.div>
        ) : (
          <motion.div
            animate={{
              width: ringSize,
              height: ringSize,
              borderColor:
                variant === 'link'
                  ? 'rgba(34, 211, 238, 0.85)'
                  : 'rgba(103, 232, 249, 0.35)',
              backgroundColor:
                variant === 'link'
                  ? 'rgba(34, 211, 238, 0.12)'
                  : 'rgba(34, 211, 238, 0)',
              boxShadow:
                variant === 'link'
                  ? '0 0 20px rgba(34, 211, 238, 0.35)'
                  : '0 0 0px rgba(34, 211, 238, 0)',
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="rounded-full border-[1.5px]"
          />
        )}
      </motion.div>

      {/* Neon Precision Dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: pressed ? 1.6 : variant === 'link' ? 0.6 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.95)] will-change-transform"
      />
    </div>
  )
}
