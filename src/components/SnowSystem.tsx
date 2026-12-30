import { useEffect, useRef } from 'react'

type Props = { reduced: boolean; intensity?: 'lush' | 'normal' }
type Flake = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  alpha: number
  sway: number
  swaySpeed: number
  phase: number
  rot: number
  rotSpeed: number
  kind: 'crystal' | 'snow' | 'gold'
}

const rand = (a: number, b: number) => Math.random() * (b - a) + a

function drawCrystalFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`
  ctx.lineWidth = Math.max(0.8, r * 0.14)
  ctx.lineCap = 'round'

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -r)
    ctx.moveTo(0, -r * 0.52)
    ctx.lineTo(-r * 0.28, -r * 0.76)
    ctx.moveTo(0, -r * 0.52)
    ctx.lineTo(r * 0.28, -r * 0.76)
    ctx.stroke()
  }
  ctx.restore()
}

export default function SnowSystem({ reduced, intensity = 'normal' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let flakes: Flake[] = []

    const build = () => {
      w = window.innerWidth
      h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const base = intensity === 'lush' ? 105 : 78
      const count = Math.min(130, Math.max(55, Math.floor((w * h) / 14500) * (base / 70)))
      const crystals = Math.max(12, Math.floor(count * 0.2))
      const gold = Math.max(10, Math.floor(count * 0.15))

      flakes = Array.from({ length: count }, (_, i) => {
        const layer = Math.random()
        const kind: Flake['kind'] =
          i < crystals ? 'crystal' : i < crystals + gold ? 'gold' : 'snow'
        return {
          x: rand(0, w),
          y: rand(0, h),
          r:
            kind === 'crystal'
              ? rand(4.5, 8.5)
              : kind === 'gold'
                ? rand(1.3, 2.8)
                : layer < 0.45
                  ? rand(1.2, 2.2)
                  : rand(2.4, 4.4),
          vy:
            kind === 'crystal'
              ? rand(0.35, 0.72)
              : layer < 0.45
                ? rand(0.28, 0.55)
                : rand(0.55, 1.15),
          vx: rand(-0.16, 0.16),
          alpha:
            kind === 'crystal'
              ? rand(0.45, 0.85)
              : kind === 'gold'
                ? rand(0.45, 0.8)
                : layer < 0.45
                  ? 0.42
                  : 0.82,
          sway: rand(0.25, 0.9),
          swaySpeed: rand(0.004, 0.012),
          phase: rand(0, Math.PI * 2),
          rot: rand(0, Math.PI * 2),
          rotSpeed: rand(-0.012, 0.012),
          kind,
        }
      })
    }

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        if (!reduced) {
          f.phase += f.swaySpeed
          f.rot += f.rotSpeed
          f.x += Math.sin(f.phase) * f.sway + f.vx
          f.y += f.vy
          if (f.y > h + 14) {
            f.y = -14
            f.x = rand(0, w)
          }
          if (f.x > w + 14) f.x = -14
          if (f.x < -14) f.x = w + 14
        }

        if (f.kind === 'crystal') {
          drawCrystalFlake(ctx, f.x, f.y, f.r, f.rot, f.alpha)
        } else {
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fillStyle =
            f.kind === 'gold'
              ? `rgba(247, 227, 175, ${f.alpha})`
              : `rgba(255, 255, 255, ${f.alpha})`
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
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [reduced, intensity])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]" />
}
