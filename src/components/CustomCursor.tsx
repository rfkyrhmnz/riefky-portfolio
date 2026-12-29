import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'

type CursorVariant = 'default' | 'link' | 'play' | 'view'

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

  const x = useSpring(rawX, { stiffness: 380, damping: 32, mass: 0.35 })
  const y = useSpring(rawY, { stiffness: 380, damping: 32, mass: 0.35 })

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
        if (val === 'play' || val === 'view' || val === 'link') {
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

  const isPill = variant === 'play' || variant === 'view'

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      <motion.div
        style={{ x, y }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.9 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        {isPill ? (
          <motion.div
            key={variant}
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-[0_12px_28px_rgba(15,23,42,0.28)] ${
              variant === 'play' ? 'bg-orange-500' : 'bg-blue-600'
            }`}
          >
            {variant === 'play' ? (
              <>
                <Play className="w-3 h-3 fill-white" />
                Play
              </>
            ) : (
              <>
                Preview
                <ArrowUpRight className="w-3.5 h-3.5" />
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            animate={{
              width: variant === 'link' ? 32 : 10,
              height: variant === 'link' ? 32 : 10,
              backgroundColor:
                variant === 'link'
                  ? 'rgba(249, 115, 22, 0.16)'
                  : isLightTheme
                    ? 'rgba(15, 23, 42, 0.85)'
                    : 'rgba(255, 255, 255, 0.9)',
              borderWidth: variant === 'link' ? 1.5 : 0,
              borderColor: 'rgba(249, 115, 22, 0.75)',
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="rounded-full"
          />
        )}
      </motion.div>
    </div>
  )
}
