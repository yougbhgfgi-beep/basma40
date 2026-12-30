import { useEffect, useState } from 'react'

type Props = { active: boolean; reduced: boolean }
type Particle = { id: number; x: number; y: number; tx: number; ty: number; color: string; delay: number; glyph: string; size: number }
const COLORS = ['#F7E3AF', '#D4A853', '#B81D38', '#FFFDF8', '#FFD166']
const GLYPHS = ['•', '✦', '❄', '♥']

export default function Fireworks({ active, reduced }: Props) {
  const [bursts, setBursts] = useState<Particle[][]>([])

  useEffect(() => {
    if (!active || reduced) return
    let wave = 0
    const make = (): Particle[] => {
      const cx = 15 + Math.random() * 70
      const cy = 12 + Math.random() * 38
      const n = 20 + Math.floor(Math.random() * 8)
      return Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * Math.PI * 2 + Math.random() * 0.18
        const dist = 40 + Math.random() * 75
        const glyph = i % 7 === 0 ? GLYPHS[3] : i % 5 === 0 ? GLYPHS[2] : i % 3 === 0 ? GLYPHS[1] : GLYPHS[0]
        return {
          id: wave * 100 + i, x: cx, y: cy,
          tx: cx + Math.cos(ang) * dist, ty: cy + Math.sin(ang) * dist + 8,
          color: glyph === '♥' ? '#B81D38' : glyph === '❄' ? '#FFFDF8' : COLORS[(wave + i) % COLORS.length],
          delay: Math.random() * 0.25,
          glyph,
          size: glyph === '•' ? 16 : 18,
        }
      })
    }
    const spawn = () => { wave += 1; setBursts((prev) => [...prev.slice(-4), make()]) }
    spawn()
    const id = window.setInterval(spawn, 1300)
    return () => clearInterval(id)
  }, [active, reduced])

  if (!active || reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {bursts.map((burst, bi) => (
        <div key={bi} className="absolute inset-0">
          {burst.map((p) => (
            <span key={p.id} className="absolute" style={{
              left: `${p.x}%`, top: `${p.y}%`, color: p.color, fontSize: p.size,
              animation: `refinedFirework 1.7s cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}s forwards`,
              ['--tx' as string]: `${p.tx - p.x}vw`, ['--ty' as string]: `${p.ty - p.y}vh`,
            }}>{p.glyph}</span>
          ))}
        </div>
      ))}
      <style>{`@keyframes refinedFirework {
        0% { transform: translate(0,0) scale(0.3); opacity: 0; }
        15% { opacity: 0.95; }
        100% { transform: translate(var(--tx), var(--ty)) scale(1); opacity: 0; }
      }`}</style>
    </div>
  )
}
