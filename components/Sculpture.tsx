'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Sparkles } from 'lucide-react'

const TAU = Math.PI * 2
// Sample a closed ring once. The animated cross section twists around its centre line.
const ring = Array.from({ length: 160 }, (_, i) => {
  const angle = (TAU * i) / 160
  return { x: Math.cos(angle), y: Math.sin(angle), angle }
})

function render(
  ctx: CanvasRenderingContext2D,
  size: number,
  time: number,
  shape: number,
  x: number,
  y: number,
) {
  const radius = size * 0.295
  ctx.clearRect(0, 0, size, size)
  ctx.save()
  ctx.translate(size / 2, size / 2)
  ctx.rotate(-0.48 + 0.22 * Math.sin(time * 0.65) + x * 0.35)
  ctx.globalCompositeOperation = 'lighter'
  const ink = ctx.createLinearGradient(-radius, -radius, radius, radius)
  const colors = ['#533afa', '#70baff', '#753bfc', '#e543be', '#ff8053']
  colors.forEach((color, i) => ink.addColorStop(i / 4, color))
  ctx.strokeStyle = ink
  const tilt = 0.53 + 0.24 * Math.cos(time) + y * 0.38
  const sin = Math.sin(tilt),
    cos = Math.cos(tilt)
  const strands = size < 480 ? 70 : 100
  const phase = time * 0.72
  const surface = ring.map(({ x, y, angle }) => {
    const u = angle * 2 + phase
    const v = angle * 3 - phase
    return {
      x,
      y,
      wave: Math.cos(u) * (1 - shape) + Math.cos(v) * shape,
      depth: Math.sin(u) * (1 - shape) + Math.sin(v) * shape,
      c: Math.cos(angle * 2 + time * 0.48),
      s: Math.sin(angle * 2 + time * 0.48),
    }
  })
  for (let j = 0; j < strands; j++) {
    const t = j / strands
    const a = t * TAU
    const width = 0.32 * Math.cos(a)
    const thick = 0.145 * Math.sin(a)
    ctx.beginPath()
    for (const p of surface) {
      const r = 1 + 0.16 * p.wave + width * p.c - thick * p.s
      const z = 0.55 * p.depth + width * p.s + thick * p.c
      const scale = radius / (1 - (r * p.y * sin + z * cos) * 0.095)
      ctx.lineTo(scale * (p.x * r + 0.16 * z), scale * (p.y * r * cos - z * sin))
    }
    ctx.closePath()
    ctx.globalAlpha = j % 12 === 0 ? 0.68 : 0.35
    ctx.lineWidth = j % 12 === 0 ? 1 : 0.66
    ctx.stroke()
    if (j % 10 === 0) {
      ctx.globalAlpha = 0.06
      ctx.lineWidth = 14
      ctx.stroke()
    }
  }
  ctx.fillStyle = '#dfcaff'
  for (let i = 0; i < 180; i++) {
    const a = i * 2.4 + time * 0.18
    const r = radius * (1.22 + 0.38 * Math.sin(i * 134))
    ctx.globalAlpha = 0.26 + 0.23 * Math.sin(i + time * 3)
    ctx.fillRect(r * Math.cos(a), r * Math.sin(a), i % 5 ? 1 : 2, 1.5)
  }
  ctx.restore()
}

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [alternate, setAlternate] = useState(false)
  const controls = useRef({ paused: false, alternate: false })
  const requestDraw = useRef<() => void>(() => {})

  useEffect(() => {
    const el = canvas.current!
    const context = el.getContext('2d')
    if (!context) return
    const ctx = context
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      last = 0,
      time = 0,
      shape = 0,
      size = 0
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      visible = false
    function tick(now: number) {
      frame = 0
      if (!visible || document.hidden || !size) return
      const { paused, alternate } = controls.current
      const step = paused ? 1 : 0.09
      shape += (Number(alternate) - shape) * step
      x += (targetX - x) * step
      y += (targetY - y) * step
      if (!paused) {
        frame = requestAnimationFrame(tick)
        if (now - last < 1000 / 30) return
        time += Math.min(80, now - last) / 2600
      }
      last = now
      render(ctx, size, time, shape, x, y)
    }
    const redraw = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(() => {
      size = el.clientWidth
      const ratio = Math.min(2, devicePixelRatio, 1152 / size)
      el.width = el.height = Math.round(size * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      redraw()
    })
    resize.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      redraw()
    })
    observer.observe(el)
    const preference = () => {
      controls.current.paused = reduced.matches
      setPaused(reduced.matches)
      redraw()
    }
    preference()
    function point(e: PointerEvent) {
      if (!visible || e.pointerType !== 'mouse' || controls.current.paused) return
      targetX = e.clientX / innerWidth - 0.5
      targetY = e.clientY / innerHeight - 0.5
    }
    window.addEventListener('pointermove', point)
    document.addEventListener('visibilitychange', redraw)
    requestDraw.current = redraw
    reduced.addEventListener('change', preference)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      window.removeEventListener('pointermove', point)
      document.removeEventListener('visibilitychange', redraw)
      requestDraw.current = () => {}
      reduced.removeEventListener('change', preference)
    }
  }, [])

  function update(stop: boolean, change: boolean) {
    controls.current = { paused: stop, alternate: change }
    setPaused(stop)
    setAlternate(change)
    requestDraw.current()
  }
  return (
    <div className="sculpture">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="art-controls">
        <button onClick={() => update(paused, !alternate)} aria-pressed={alternate}>
          <Sparkles size={16} />
          Reshape
        </button>
        <button
          aria-label={paused ? 'Play sculpture' : 'Pause sculpture'}
          onClick={() => update(!paused, alternate)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </div>
  )
}
