'use client'

import { useEffect, useRef } from 'react'

const lifetime = 620

interface Point {
  x: number
  y: number
  time: number
}

export function PointerTrail() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const layer = canvas.current
    const context = layer?.getContext('2d')
    if (!layer || !context) return

    const motion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let points: Point[] = []
    let target: Point | undefined
    let x = 0
    let y = 0
    let vx = 0
    let vy = 0
    let lastFrame = 0
    let raf = 0
    let width = 0
    let height = 0

    const reset = () => {
      cancelAnimationFrame(raf)
      raf = 0
      target = undefined
      points = []
      context.clearRect(0, 0, width, height)
    }

    const resize = () => {
      reset()
      const scale = Math.min(devicePixelRatio || 1, 2)
      width = layer.clientWidth
      height = layer.clientHeight
      layer.width = Math.round(width * scale)
      layer.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.lineCap = 'round'
      context.lineWidth = 1.25
    }

    const frame = (time: number) => {
      raf = 0
      if (!target) return

      const step = Math.min(Math.max((time - lastFrame) / 16.67, 0), 1.5)
      lastFrame = time
      vx = (vx + (target.x - x) * 0.19 * step) * 0.7 ** step
      vy = (vy + (target.y - y) * 0.19 * step) * 0.7 ** step
      x += vx * step
      y += vy * step
      if (time - target.time < 140) points.push({ x, y, time })
      while (points.length && time - points[0].time >= lifetime) points.shift()

      context.clearRect(0, 0, width, height)
      if (!points.length) {
        target = undefined
        return
      }

      context.strokeStyle = getComputedStyle(layer).color
      for (let strand = 0; strand < 6; strand++) {
        let previousX = points[0].x
        let previousY = points[0].y
        for (let i = 1; i < points.length; i++) {
          const point = points[i]
          const dx = point.x - points[i - 1].x
          const dy = point.y - points[i - 1].y
          const distance = Math.hypot(dx, dy)
          const fade = 1 - (time - point.time) / lifetime
          const wave = Math.sin(point.time / 47 + strand * 0.85)
          const spread = Math.min(distance * 0.65, 22) * wave * fade
          const nextX = point.x - dy / (distance || 1) * spread
          const nextY = point.y + dx / (distance || 1) * spread

          context.globalAlpha = 0.34 * fade ** 2
          context.beginPath()
          context.moveTo(previousX, previousY)
          context.lineTo(nextX, nextY)
          context.stroke()
          previousX = nextX
          previousY = nextY
        }
      }

      raf = requestAnimationFrame(frame)
    }

    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === 'touch') return
      const time = performance.now()
      if (!target) {
        x = event.clientX
        y = event.clientY
        vx = 0
        vy = 0
        lastFrame = time
        points = [{ x, y, time }]
      }
      target = { x: event.clientX, y: event.clientY, time }
      if (!raf) raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', reset)
    motion.addEventListener('change', resize)
    return () => {
      reset()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', reset)
      motion.removeEventListener('change', resize)
    }
  }, [])

  return <canvas ref={canvas} className="site-pointer-trail" aria-hidden="true" />
}
