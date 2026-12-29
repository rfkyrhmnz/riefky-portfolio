import { useEffect, useRef } from 'react'

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

// Organic velvet purple-black liquid silk waves (PS5 / macOS Pro style, zero neon grid/particles)
const FRAG_SRC = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);

  // Gentle scroll & cursor silk drift
  vec2 m = (u_mouse - 0.5) * 0.45;
  p += vec2(m.x * 0.35, -m.y * 0.35 - u_scroll * 0.32);

  float t = u_time * 0.24;

  // Multi-layered domain-warped sine folds for flowing velvet fabric creases
  vec2 q = p;
  for (int i = 1; i <= 4; i++) {
    float fi = float(i);
    q.x += 0.34 / fi * sin(fi * 2.1 * q.y + t * (1.1 + fi * 0.18) + m.x * 1.4);
    q.y += 0.34 / fi * cos(fi * 1.9 * q.x - t * (0.95 + fi * 0.15) - m.y * 1.4);
  }

  float foldA = 0.5 + 0.5 * sin(q.x * 2.8 + q.y * 1.9 + t);
  float foldB = 0.5 + 0.5 * cos(q.y * 3.1 - q.x * 1.6 - t * 0.8);
  float ribbon = pow(foldA * foldB, 1.35);
  float sheen = smoothstep(0.58, 0.96, foldA * 0.65 + foldB * 0.35);

  // Rich Velvet Purple & Obsidian palette
  vec3 cVoid    = vec3(0.031, 0.020, 0.055);  // #08050e
  vec3 cPlum    = vec3(0.145, 0.055, 0.275);  // deep velvet plum
  vec3 cRoyal   = vec3(0.420, 0.135, 0.720);  // rich royal violet
  vec3 cOrchid  = vec3(0.680, 0.290, 0.880);  // luminous orchid highlight

  vec3 col = mix(cVoid, cPlum, smoothstep(0.08, 0.65, foldA));
  col = mix(col, cRoyal, ribbon * 0.78);
  col += cOrchid * sheen * 0.24;

  // Soft outer vignette so text contrast stays razor sharp
  float vig = smoothstep(1.35, 0.22, length(uv - 0.5));
  col *= (0.58 + 0.42 * vig);

  gl_FragColor = vec4(col, 1.0);
}
`

export function LiquidSilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)
      if (!sh) return null
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh)
        return null
      }
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    if (!prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')
    const uScroll = gl.getUniformLocation(prog, 'u_scroll')

    const resize = () => {
      // Smooth low-res internal buffer stretched cleanly -> ultra-silky 60fps & tiny GPU cost
      const scale = Math.min(window.devicePixelRatio || 1, 1.2) * 0.6
      canvas.width = Math.max(2, Math.floor(window.innerWidth * scale))
      canvas.height = Math.max(2, Math.floor(window.innerHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth)
      mouse.ty = e.clientY / Math.max(1, window.innerHeight)
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })

    let rafId = 0
    const start = performance.now()

    const render = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.045
      mouse.y += (mouse.ty - mouse.y) * 0.045

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const scrollNorm = window.scrollY / maxScroll
      const elapsed = reducedMotion ? 12.0 : (now - start) / 1000

      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, elapsed)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uScroll, scrollNorm)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-95"
    />
  )
}
