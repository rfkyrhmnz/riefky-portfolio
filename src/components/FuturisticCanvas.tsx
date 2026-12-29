import { useEffect, useRef } from 'react'

interface NodeParticle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  hue: string
  alpha: number
}

export function FuturisticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const count = width < 768 ? 22 : 44
    const palette = ['34, 211, 238', '139, 92, 246', '56, 189, 248', '245, 158, 11']
    const particles: NodeParticle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.1 + (i % 3) * 0.65,
      hue: palette[i % palette.length],
      alpha: 0.35 + (i % 4) * 0.12,
    }))

    const mouse = { x: -9999, y: -9999 }
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    let rafId = 0
    const maxDist = width < 768 ? 110 : 155

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Subtle mouse-following volumetric aura
      if (mouse.x > 0 && mouse.y > 0) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240)
        g.addColorStop(0, 'rgba(34, 211, 238, 0.08)')
        g.addColorStop(0.5, 'rgba(139, 92, 246, 0.035)')
        g.addColorStop(1, 'rgba(4, 6, 12, 0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, width, height)
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy

          // Gentle attraction/deflection around mouse
          const mdx = mouse.x - p.x
          const mdy = mouse.y - p.y
          const md = Math.hypot(mdx, mdy)
          if (md < 180 && md > 1) {
            p.x -= (mdx / md) * 0.35
            p.y -= (mdy / md) * 0.35
          }

          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          if (p.y > height + 10) p.y = -10
        }

        // Draw constellation links
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.16
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha.toFixed(3)})`
            ctx.lineWidth = 0.75
            ctx.stroke()
          }
        }

        // Link to cursor for cyber-neural feel
        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (mDist < 170) {
          const a = (1 - mDist / 170) * 0.32
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(34, 211, 238, ${a.toFixed(3)})`
          ctx.lineWidth = 0.9
          ctx.stroke()
        }

        // Particle core
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-85"
    />
  )
}
