import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'

type CursorVariant = 'default' | 'link' | 'play' | 'view' | 'open'

interface CustomCursorProps {
  isLightTheme: boolean
}

export function CustomCursor({ isLightTheme }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>('default')

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const dotX = useSpring(rawX, { stiffness: 750, damping: 42, mass: 0.25 })
  const dotY = useSpring(rawY, { stiffness: 750, damping: 42, mass: 0.25 })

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
  const ringSize = variant === 'link' ? 44 : 30

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      {/* Outer Follower Ring / Contextual Action Pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        {isPill ? (
          <motion.div
            key={variant}
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-white backdrop-blur-md shadow-[0_12px_32px_rgba(37,99,235,0.45)] border ${
              variant === 'play'
                ? 'bg-blue-600/90 border-sky-300/60'
                : variant === 'view'
                  ? 'bg-slate-900/90 border-blue-400/50'
                  : 'bg-indigo-600/90 border-cyan-300/50'
            }`}
          >
            {variant === 'play' && (
              <>
                <Play className="w-3 h-3 fill-white" />
                Play
              </>
            )}
            {variant === 'view' && (
              <>
                Preview
                <ArrowUpRight className="w-3.5 h-3.5 text-sky-300" />
              </>
            )}
            {variant === 'open' && <>Explore</>}
          </motion.div>
        ) : (
          <motion.div
            animate={{
              width: ringSize,
              height: ringSize,
              borderColor:
                variant === 'link'
                  ? 'rgba(59, 130, 246, 0.75)'
                  : isLightTheme
                    ? 'rgba(15, 23, 42, 0.28)'
                    : 'rgba(255, 255, 255, 0.32)',
              backgroundColor:
                variant === 'link'
                  ? 'rgba(59, 130, 246, 0.10)'
                  : 'rgba(255, 255, 255, 0)',
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="rounded-full border-[1.5px] backdrop-blur-[1px]"
          />
        )}
      </motion.div>

      {/* Center Precision Dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: pressed ? 1.5 : variant === 'link' ? 0.65 : 1,
        }}
        transition={{ duration: 0.14 }}
        className={`fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform ${
          isLightTheme
            ? 'bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)]'
            : 'bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.85)]'
        }`}
      />
    </div>
  )
}
