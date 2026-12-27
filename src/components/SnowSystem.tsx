import { useEffect, useRef } from 'react'

type Props = { reduced: boolean; intensity?: 'lush' | 'normal' }
type Flake = {
  x: number; y: number; r: number; vy: number; vx: number; alpha: number;
  sway: number; swaySpeed: number; phase: number; kind: 'snow' | 'gold' | 'heart'
}
const rand = (a: number, b: number) => Math.random() * (b - a) + a

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, alpha: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(r / 6, r / 6)
  ctx.beginPath()
  ctx.moveTo(0, 2)
  ctx.bezierCurveTo(-5, -3, -10, 1, 0, 8)
  ctx.bezierCurveTo(10, 1, 5, -3, 0, 2)
  ctx.closePath()
  ctx.fillStyle = `rgba(223, 151, 173, ${alpha})`
  ctx.fill()
  ctx.restore()
}

export default function SnowSystem({ reduced, intensity = 'normal' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0, h = 0, raf = 0, flakes: Flake[] = []

    const build = () => {
      w = window.innerWidth
      h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const base = intensity === 'lush' ? 76 : 58
      const count = Math.min(96, Math.max(44, Math.floor((w * h) / 18000) * (base / 54)))
      const gold = Math.max(6, Math.floor(count * 0.16))
      const hearts = Math.max(4, Math.floor(count * 0.08))
      flakes = Array.from({ length: count }, (_, i) => {
        const layer = Math.random()
        const kind: Flake['kind'] = i < gold ? 'gold' : i < gold + hearts ? 'heart' : 'snow'
        return {
          x: rand(0, w),
          y: rand(0, h),
          r: kind === 'heart' ? rand(3.5, 5.5) : kind === 'snow' ? (layer < 0.5 ? rand(1, 2) : rand(2, 3.6)) : rand(1.2, 2.4),
          vy: kind === 'heart' ? rand(0.28, 0.55) : layer < 0.5 ? rand(0.22, 0.45) : rand(0.45, 0.9),
          vx: rand(-0.12, 0.12),
          alpha: kind === 'heart' ? rand(0.22, 0.4) : kind === 'snow' ? (layer < 0.5 ? 0.35 : 0.72) : 0.58,
          sway: rand(0.2, 0.8),
          swaySpeed: rand(0.003, 0.01),
          phase: rand(0, Math.PI * 2),
          kind,
        }
      })
    }

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        if (!reduced) {
          f.phase += f.swaySpeed
          f.x += Math.sin(f.phase) * f.sway + f.vx
          f.y += f.vy
          if (f.y > h + 10) { f.y = -10; f.x = rand(0, w) }
          if (f.x > w + 10) f.x = -10
          if (f.x < -10) f.x = w + 10
        }
        if (f.kind === 'heart') {
          drawHeart(ctx, f.x, f.y, f.r, f.alpha)
        } else {
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fillStyle = f.kind === 'gold'
            ? `rgba(216, 176, 118, ${f.alpha})`
            : `rgba(255, 251, 249, ${f.alpha})`
          ctx.fill()
        }
      }
      if (!reduced) raf = requestAnimationFrame(tick)
    }

    build()
    if (reduced) tick()
    else raf = requestAnimationFrame(tick)

    const onResize = () => {
      cancelAnimationFrame(raf)
      build()
      if (reduced) tick()
      else raf = requestAnimationFrame(tick)
    }
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(raf) }
  }, [reduced, intensity])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]" />
}
