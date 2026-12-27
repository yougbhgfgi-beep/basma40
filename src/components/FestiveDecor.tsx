import { Heart } from 'lucide-react'

/** منحنى الإكليل بدقة: قوسان متناظران يبدأان وينتهيان عند y=16 */
const ropeY = (x: number) => {
  const t = x <= 600 ? x / 600 : (x - 600) / 600
  return 16 + 136 * t * (1 - t)
}

/** إكليل صنوبر راقٍ: حبل ذهبي + أغصان رفيعة ملتصقة به + كرات معلّقة + أضواء شموع */
export function PineGarland({ className = '', reduced = false }: { className?: string; reduced?: boolean }) {
  const baubles = [
    { x: 135, r: 8, c: '#A63E5D', drop: 22 },
    { x: 295, r: 6.5, c: '#D8B076', drop: 17 },
    { x: 455, r: 8.5, c: '#C97A93', drop: 24 },
    { x: 745, r: 8.5, c: '#A63E5D', drop: 24 },
    { x: 905, r: 6.5, c: '#D8B076', drop: 17 },
    { x: 1065, r: 8, c: '#C97A93', drop: 22 },
  ]

  return (
    <svg viewBox="0 0 1200 110" className={className} fill="none" aria-hidden="true">
      {/* Fine gold rope */}
      <path d="M-10,16 Q300,84 600,16 Q900,84 1210,16" stroke="#D8B076" strokeWidth="1.1" opacity="0.7" />
      <path d="M-10,16 Q300,84 600,16 Q900,84 1210,16" stroke="#F6E3C2" strokeWidth="0.5" opacity="0.5" transform="translate(0,2)" />

      {/* Slender curved pine fronds attached exactly on the rope */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = 20 + i * 40
        const y = ropeY(Math.min(x, 1200))
        const dir = i % 2 === 0 ? -1 : 1
        const tilt = (x % 120) / 120 * 20 - 10
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${tilt})`}>
            {/* Main curved stem */}
            <path d={`M0,0 Q${dir * 16},${dir * 7} ${dir * 30},${dir * 15}`}
              stroke="#5E7B6A" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
            {/* Fine needles fanning from the stem */}
            {[0.35, 0.62, 0.88].map((t, j) => {
              const nx = dir * 30 * t
              const ny = dir * 15 * t
              const len = 8 - j * 1.2
              return (
                <g key={j} stroke={j % 2 ? '#6F8C7B' : '#7A9483'} strokeWidth="0.9" strokeLinecap="round" opacity="0.85">
                  <path d={`M${nx},${ny} q${dir * 3},${-len} ${dir * 8},${-len - 1}`} />
                  <path d={`M${nx},${ny} q${dir * 6},${len * 0.6} ${dir * 10},${len * 0.5}`} />
                </g>
              )
            })}
          </g>
        )
      })}

      {/* Warm candlelight fairy lights on the rope */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = 40 + i * 66
        const y = ropeY(Math.min(x, 1200)) + 3
        return (
          <g key={`l-${i}`}>
            <circle cx={x} cy={y} r="6" fill="#F6E3C2" opacity="0.18" />
            <circle cx={x} cy={y} r="2" fill="#F6E3C2">
              {!reduced && <animate attributeName="opacity" values="0.45;1;0.45" dur={`${2.6 + (i % 4) * 0.4}s`} repeatCount="indefinite" />}
            </circle>
          </g>
        )
      })}

      {/* Hanging glass baubles with gold caps & tiny highlights */}
      {baubles.map((b, i) => {
        const y = ropeY(b.x)
        return (
          <g key={`b-${i}`}>
            <line x1={b.x} y1={y + 2} x2={b.x} y2={y + b.drop} stroke="#F0D9B5" strokeWidth="0.9" />
            <rect x={b.x - 2.5} y={y + b.drop - 1} width="5" height="3" rx="0.8" fill="#D8B076" />
            <circle cx={b.x} cy={y + b.drop + b.r} r={b.r} fill={b.c} stroke="#F6E3C2" strokeWidth="0.9" />
            <path d={`M${b.x - b.r * 0.45},${y + b.drop + b.r * 0.55} q${b.r * 0.35},${-b.r * 0.45} ${b.r * 0.7},${-b.r * 0.35}`}
              stroke="#FFFBF9" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
          </g>
        )
      })}
    </svg>
  )
}

/** غصن صنوبر أنيق بتفاصيل رفيعة وتوت وردي — لزخرفة الأركان */
export function PineSprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 90" className={className} fill="none" aria-hidden="true">
      <path d="M8,82 C48,68 98,45 166,14" stroke="#C8A46B" strokeWidth="1" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 28 + i * 22
        const y = 74 - i * 10.5
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${-28 + i * 2})`}>
            <path d="M0,0 Q-8,-9 -20,-11" stroke="#5E7B6A" strokeWidth="1" strokeLinecap="round" />
            <path d="M0,0 Q8,-11 20,-13" stroke="#6F8C7B" strokeWidth="1" strokeLinecap="round" />
            <path d="M-7,-5 l-4,-6 M-13,-8 l-3,-6 M7,-6 l3,-7 M13,-9 l4,-6" stroke="#7A9483" strokeWidth="0.7" strokeLinecap="round" />
          </g>
        )
      })}
      <circle cx="136" cy="35" r="3.2" fill="#A63E5D" />
      <circle cx="145" cy="29" r="2.6" fill="#C97A93" />
      <circle cx="128" cy="40" r="2.4" fill="#D8B076" />
    </svg>
  )
}

/** موجة ثلج ناعمة تفصل بين الأقسام */
export function SnowDrift({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none"
      className={`w-full h-[54px] sm:h-[86px] block pointer-events-none ${flip ? 'scale-y-[-1]' : ''} ${className}`} aria-hidden="true">
      <path d="M0,62 C180,20 340,88 540,54 C760,18 940,86 1140,48 C1280,24 1370,44 1440,34 L1440,110 L0,110 Z" fill="#FFFBF9" />
      <path d="M0,84 C220,54 400,104 640,76 C880,48 1080,98 1440,68 L1440,110 L0,110 Z" fill="#FBE4EB" opacity="0.5" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={90 + i * 118} cy={36 + (i % 3) * 12} r={i % 2 ? 1.8 : 2.6} fill="#D8B076" opacity="0.55" />
      ))}
    </svg>
  )
}

/** ختم شمعي بالقلب — لمسة حب فاخرة */
export function WaxSealHeart({ className = '' }: { className?: string }) {
  return (
    <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-soft ${className}`}
      style={{ background: 'radial-gradient(circle at 32% 28%, #D97E9B, #A63E5D 72%)', border: '2px solid #F0D9B5' }} aria-hidden="true">
      <Heart className="w-5 h-5 fill-[#FFFBF9] text-[#FFFBF9]" strokeWidth={1} />
    </div>
  )
}

/** عنوان قسم موحّد: تاج كريسماس صغير + خط Amiri + فاصل قلب */
export function FestiveHeading({ eyebrow, title, subtitle, light = false }: {
  eyebrow: string; title: string; subtitle?: string; light?: boolean
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="tag-cute">{eyebrow}</span>
      <h2 className={`font-cute text-3xl sm:text-5xl mt-4 ${light ? 'text-[#FFFBF9]' : 'text-[#A63E5D]'}`}>{title}</h2>
      {subtitle && <p className={`font-hand text-xl mt-2 ${light ? 'text-[#FBE4EB]/90' : 'text-[#8A5C70]'}`}>{subtitle}</p>}
      <div className="flex items-center justify-center gap-2 mt-5">
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D8B076]" />
        <Heart className="w-3 h-3 fill-[#C97A93] text-[#C97A93]" strokeWidth={1} />
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D8B076]" />
      </div>
    </div>
  )
}
