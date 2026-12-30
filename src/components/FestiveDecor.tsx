import { Heart, Snowflake } from 'lucide-react'

const ropeY = (x: number) => {
  const t = x <= 600 ? x / 600 : (x - 600) / 600
  return 14 + 148 * t * (1 - t)
}

/** إكليل صنوبر ملكي كثيف مع كرات كريسماس لامعة، توت أحمر، وأضواء ذهبية دافئة */
export function PineGarland({ className = '', reduced = false }: { className?: string; reduced?: boolean }) {
  const baubles = [
    { x: 115, r: 10, c: '#B81D38', hi: '#FF8FA3', drop: 24 },
    { x: 255, r: 8, c: '#D4A853', hi: '#FFF5D6', drop: 19 },
    { x: 395, r: 11, c: '#8B1228', hi: '#F28499', drop: 27 },
    { x: 520, r: 8, c: '#D4A853', hi: '#FFF5D6', drop: 18 },
    { x: 680, r: 8, c: '#D4A853', hi: '#FFF5D6', drop: 18 },
    { x: 805, r: 11, c: '#8B1228', hi: '#F28499', drop: 27 },
    { x: 945, r: 8, c: '#D4A853', hi: '#FFF5D6', drop: 19 },
    { x: 1085, r: 10, c: '#B81D38', hi: '#FF8FA3', drop: 24 },
  ]

  return (
    <svg viewBox="0 0 1200 125" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="bulbGlow">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F7E3AF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F7E3AF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Gold braided rope */}
      <path d="M-10,14 Q300,92 600,14 Q900,92 1210,14" stroke="#D4A853" strokeWidth="2.2" opacity="0.9" />
      <path d="M-10,16 Q300,94 600,16 Q900,94 1210,16" stroke="#F7E3AF" strokeWidth="0.9" opacity="0.7" />

      {/* Lush layered pine needles */}
      {Array.from({ length: 42 }).map((_, i) => {
        const x = 14 + i * 28.5
        const y = ropeY(Math.min(x, 1200))
        const dir = i % 2 === 0 ? -1 : 1
        const tilt = ((x % 120) / 120) * 22 - 11
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${tilt})`}>
            <path d={`M0,0 Q${dir * 18},${dir * 8} ${dir * 34},${dir * 16}`} stroke="#0E382C" strokeWidth="2.2" strokeLinecap="round" />
            <path d={`M0,0 Q${dir * 16},${dir * 6} ${dir * 30},${dir * 13}`} stroke="#1E5E4C" strokeWidth="1.4" strokeLinecap="round" />
            {[0.28, 0.54, 0.8].map((t, j) => {
              const nx = dir * 32 * t
              const ny = dir * 15 * t
              const len = 10 - j * 1.3
              return (
                <g key={j} stroke={j % 2 ? '#236B56' : '#154739'} strokeWidth="1.1" strokeLinecap="round">
                  <path d={`M${nx},${ny} q${dir * 4},${-len} ${dir * 9},${-len - 2}`} />
                  <path d={`M${nx},${ny} q${dir * 7},${len * 0.7} ${dir * 11},${len * 0.6}`} />
                </g>
              )
            })}
            {/* Frost snow tip */}
            {i % 3 === 0 && (
              <circle cx={dir * 26} cy={dir * 12} r="1.6" fill="#FFFFFF" opacity="0.8" />
            )}
          </g>
        )
      })}

      {/* Red holly berries along the garland */}
      {[180, 340, 480, 720, 860, 1020].map((x, i) => {
        const y = ropeY(x) + 4
        return (
          <g key={`berry-${i}`}>
            <circle cx={x - 3} cy={y} r="3" fill="#B81D38" />
            <circle cx={x + 3} cy={y + 2} r="2.8" fill="#8B1228" />
            <circle cx={x} cy={y - 2} r="2.6" fill="#D42A45" />
            <circle cx={x - 3.8} cy={y - 0.8} r="0.8" fill="#FFFFFF" opacity="0.7" />
          </g>
        )
      })}

      {/* Warm fairy lights */}
      {Array.from({ length: 22 }).map((_, i) => {
        const x = 28 + i * 54
        const y = ropeY(Math.min(x, 1200)) + 4
        return (
          <g key={`l-${i}`}>
            <circle cx={x} cy={y} r="11" fill="url(#bulbGlow)" />
            <circle cx={x} cy={y} r="2.6" fill="#FFF7D6">
              {!reduced && (
                <animate
                  attributeName="opacity"
                  values="0.5;1;0.5"
                  dur={`${2.2 + (i % 4) * 0.4}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          </g>
        )
      })}

      {/* Glossy 3D-shaded glass baubles */}
      {baubles.map((b, i) => {
        const y = ropeY(b.x)
        return (
          <g key={`b-${i}`}>
            <line x1={b.x} y1={y + 2} x2={b.x} y2={y + b.drop} stroke="#F7E3AF" strokeWidth="1.2" />
            <rect x={b.x - 3.2} y={y + b.drop - 1.5} width="6.4" height="4" rx="1" fill="#D4A853" />
            <circle cx={b.x} cy={y + b.drop + b.r} r={b.r} fill={b.c} stroke="#F7E3AF" strokeWidth="1.1" />
            <circle cx={b.x - b.r * 0.3} cy={y + b.drop + b.r * 0.68} r={b.r * 0.28} fill={b.hi} opacity="0.65" />
            <circle cx={b.x - b.r * 0.38} cy={y + b.drop + b.r * 0.6} r={b.r * 0.12} fill="#FFFFFF" opacity="0.9" />
          </g>
        )
      })}
    </svg>
  )
}

/** غصن صنوبر وتوت أحمر مع لمسة ثلج — لزخرفة الأركان */
export function PineSprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none" aria-hidden="true">
      <path d="M10,90 C54,74 108,48 182,14" stroke="#A67A2E" strokeWidth="1.5" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 28 + i * 22
        const y = 82 - i * 10.5
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${-28 + i * 2})`}>
            <path d="M0,0 Q-10,-11 -24,-13" stroke="#144437" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M0,0 Q10,-13 24,-15" stroke="#1E5E4C" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M-8,-6 l-4,-7 M-15,-9 l-3,-7 M8,-7 l4,-8 M15,-10 l4,-7" stroke="#26735C" strokeWidth="1" strokeLinecap="round" />
          </g>
        )
      })}
      <circle cx="148" cy="36" r="4.2" fill="#B81D38" />
      <circle cx="158" cy="30" r="3.6" fill="#8B1228" />
      <circle cx="139" cy="42" r="3.4" fill="#D42A45" />
      <circle cx="146.5" cy="34.5" r="1.2" fill="#FFFFFF" opacity="0.85" />
      <circle cx="122" cy="48" r="2.8" fill="#D4A853" />
    </svg>
  )
}

/** إطارات ذهبية ملكية للأركان (Ornamental Filigree Corner Frames) */
export function LuxuryCornerFrames({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? '#F7E3AF' : '#D4A853'
  const accent = dark ? '#D42A45' : '#8B1228'
  const corners = [
    'top-2.5 start-2.5',
    'top-2.5 end-2.5 scale-x-[-1]',
    'bottom-2.5 start-2.5 scale-y-[-1]',
    'bottom-2.5 end-2.5 scale-[-1]',
  ]

  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
      {corners.map((pos, idx) => (
        <svg key={idx} viewBox="0 0 64 64" className={`absolute w-10 h-10 sm:w-12 sm:h-12 ${pos}`} fill="none">
          <path d="M4,44 L4,12 Q4,4 12,4 L44,4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M10,36 L10,15 Q10,10 15,10 L36,10" stroke={stroke} strokeWidth="1" strokeOpacity="0.7" strokeLinecap="round" />
          <circle cx="8" cy="8" r="2.5" fill={accent} stroke={stroke} strokeWidth="0.8" />
          <path d="M16,4 Q20,10 14,14 Q10,18 4,16" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
        </svg>
      ))}
    </div>
  )
}

/** أجراس الكريسماس الذهبية مع فيونكة مخملية حمراء */
export function ChristmasBells({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bellGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#996B1F" />
        </linearGradient>
      </defs>
      {/* Holly leaves behind bow */}
      <path d="M60,26 C42,10 22,16 26,30 C36,34 48,32 60,26 Z" fill="#144437" stroke="#F7E3AF" strokeWidth="0.8" />
      <path d="M60,26 C78,10 98,16 94,30 C84,34 72,32 60,26 Z" fill="#1E5E4C" stroke="#F7E3AF" strokeWidth="0.8" />
      {/* Left & Right Bells */}
      <g transform="translate(42,42) rotate(-18)">
        <path d="M-12,26 C-12,8 -7,-4 0,-4 C7,-4 12,8 12,26 L16,32 L-16,32 Z" fill="url(#bellGold)" stroke="#FFF7D6" strokeWidth="0.9" />
        <circle cx="0" cy="34" r="4" fill="#996B1F" />
      </g>
      <g transform="translate(78,42) rotate(18)">
        <path d="M-12,26 C-12,8 -7,-4 0,-4 C7,-4 12,8 12,26 L16,32 L-16,32 Z" fill="url(#bellGold)" stroke="#FFF7D6" strokeWidth="0.9" />
        <circle cx="0" cy="34" r="4" fill="#996B1F" />
      </g>
      {/* Velvet Bow */}
      <path d="M60,28 C44,14 30,22 38,34 C45,40 54,32 60,28 Z" fill="#B81D38" stroke="#F7E3AF" strokeWidth="0.8" />
      <path d="M60,28 C76,14 90,22 82,34 C75,40 66,32 60,28 Z" fill="#B81D38" stroke="#F7E3AF" strokeWidth="0.8" />
      <circle cx="60" cy="28" r="5.5" fill="#8B1228" stroke="#F7E3AF" strokeWidth="1" />
    </svg>
  )
}

/** موجة ثلج متلألئة تفصل بين الأقسام */
export function SnowDrift({ className = '', flip = false, toDark = false }: { className?: string; flip?: boolean; toDark?: boolean }) {
  const mainFill = toDark ? '#071B16' : '#FFFDF8'
  const midFill = toDark ? '#0E382C' : '#EBF5FC'
  return (
    <svg
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      className={`w-full h-[56px] sm:h-[88px] block pointer-events-none ${flip ? 'scale-y-[-1]' : ''} ${className}`}
      aria-hidden="true"
    >
      <path d="M0,58 C180,18 340,88 540,52 C760,16 940,84 1140,46 C1280,22 1370,42 1440,32 L1440,110 L0,110 Z" fill={mainFill} />
      <path d="M0,84 C220,52 400,104 640,74 C880,46 1080,96 1440,66 L1440,110 L0,110 Z" fill={midFill} opacity="0.55" />
      {!toDark &&
        Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={80 + i * 102} cy={38 + (i % 3) * 12} r={i % 2 ? 1.8 : 2.5} fill="#D4A853" opacity="0.55" />
        ))}
    </svg>
  )
}

/** ختم شمعي ملكي بالقلب — لمسة حب فاخرة */
export function WaxSealHeart({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-12 h-12 rounded-full flex items-center justify-center shadow-crimsonGlow ${className}`}
      style={{
        background: 'radial-gradient(circle at 32% 28%, #D42A45, #8B1228 75%)',
        border: '2px solid #F7E3AF',
        boxShadow: '0 8px 22px rgba(139, 18, 40, 0.35), inset 0 1px 2px rgba(255,255,255,0.4)',
      }}
      aria-hidden="true"
    >
      <Heart className="w-5 h-5 fill-[#FFFDF8] text-[#FFFDF8]" strokeWidth={1} />
    </div>
  )
}

/** عنوان قسم موحّد بتباين عالٍ وتصميم ملكي */
export function FestiveHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  light?: boolean
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className={light ? 'tag-dark' : 'tag-cute'}>
        <Snowflake className="w-3.5 h-3.5" />
        {eyebrow}
      </span>
      <h2
        className={`font-cute text-3xl sm:text-5xl mt-6 leading-snug ${
          light ? 'text-[#FFFDF8] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]' : 'text-[#8B1228]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`font-hand text-xl sm:text-2xl mt-2 ${light ? 'text-[#F7E3AF]' : 'text-[#144437]'}`}>
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-5">
        <span className="h-[1.5px] w-14 bg-gradient-to-l from-[#D4A853] to-transparent" />
        <Heart className={`w-3.5 h-3.5 ${light ? 'fill-[#F7E3AF] text-[#F7E3AF]' : 'fill-[#8B1228] text-[#8B1228]'}`} strokeWidth={1} />
        <span className="h-[1.5px] w-14 bg-gradient-to-r from-[#D4A853] to-transparent" />
      </div>
    </div>
  )
}
