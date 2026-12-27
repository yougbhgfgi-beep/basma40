import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Snowflake } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, RoseFlourish } from './RomanticDecor'
import { PineGarland, PineSprig } from './FestiveDecor'

type Props = { onDone: () => void; reduced: boolean }

export default function LoadingScreen({ onDone, reduced }: Props) {
  const [progress, setProgress] = useState(0)
  const [showQuote, setShowQuote] = useState(false)

  useEffect(() => {
    const total = reduced ? 1100 : 3800
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total)
      setProgress(Math.round((1 - Math.pow(1 - t, 2)) * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else window.setTimeout(onDone, reduced ? 80 : 550)
    }
    raf = requestAnimationFrame(tick)
    const q = window.setTimeout(() => setShowQuote(true), reduced ? 80 : 900)
    return () => { cancelAnimationFrame(raf); clearTimeout(q) }
  }, [onDone, reduced])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-end overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, pointerEvents: 'none' }}
      transition={{ duration: reduced ? 0.2 : 0.9, ease: 'easeInOut' }}
      role="status"
      aria-label="جاري تحميل الحكاية"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1624] via-[#6B304A] to-[#D98CA3]" />
      <div className="absolute inset-0 vignette-soft pointer-events-none" />
      <BokehGlow count={10} />
      <RoseFlourish className="absolute top-[6%] start-[4%] w-32 sm:w-44 text-[#F6E3C2]/40 pointer-events-none" />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-20 sm:h-28 opacity-55 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-[24%] start-[3%] w-28 sm:w-40 opacity-45 pointer-events-none" />

      {/* Delicate stars */}
      <div className="absolute inset-0" aria-hidden="true">
        {Array.from({ length: 34 }).map((_, i) => (
          <span key={i} className="absolute text-[#F6E3C2]"
            style={{
              left: `${(i * 41 + 5) % 100}%`, top: `${(i * 17 + 2) % 46}%`,
              fontSize: i % 5 === 0 ? 13 : 8, opacity: 0.75,
              animation: reduced ? 'none' : `twinkle ${2.8 + (i % 4) * 0.6}s ease-in-out ${i * 0.1}s infinite`,
            }}>✦</span>
        ))}
      </div>

      {/* Crescent moon */}
      <div className="absolute top-[8%] end-[12%] w-16 h-16 sm:w-20 sm:h-20" aria-hidden="true">
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_0_28px_rgba(243,226,200,0.55)]">
          <path d="M52,12 A30,30 0 1,0 68,58 A24,24 0 1,1 52,12 Z" fill="#F6E3C2" />
        </svg>
      </div>

      {/* Serene winter village silhouette */}
      <div className="absolute inset-x-0 bottom-[26%] sm:bottom-[24%] h-[48%] pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1200 460" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
          <path d="M0,230 C170,175 340,245 520,195 C700,145 880,235 1050,180 C1120,160 1160,175 1200,165 L1200,460 L0,460 Z" fill="#8A5C70" opacity="0.65" />
          <path d="M0,290 C190,245 370,315 570,260 C770,205 960,295 1200,245 L1200,460 L0,460 Z" fill="#E9D4DA" opacity="0.92" />

          {/* Minimal houses with warm windows */}
          {[
            { x: 230, y: 255, w: 110, h: 84, roof: '#A63E5D', body: '#FBE4EB' },
            { x: 530, y: 220, w: 150, h: 115, roof: '#8FA593', body: '#FFFBF9' },
            { x: 875, y: 255, w: 108, h: 82, roof: '#A63E5D', body: '#FBE4EB' },
          ].map((h, i) => (
            <g key={i} transform={`translate(${h.x},${h.y})`}>
              <rect x="0" y="34" width={h.w} height={h.h} rx="4" fill={h.body} />
              <polygon points={`-12,38 ${h.w/2},-18 ${h.w+12},38`} fill={h.roof} />
              <rect x={h.w/2 - 12} y={34 + h.h*0.45} width="24" height={h.h*0.55} rx="11" fill="#8A5C70" opacity="0.55" />
              <rect x="18" y="54" width="20" height="22" rx="2" fill="#F6E3C2" />
              <rect x={h.w - 38} y="54" width="20" height="22" rx="2" fill="#F6E3C2" />
              <path d={`M-8,38 Q${h.w/2},-14 ${h.w+8},38 L${h.w+2},41 Q${h.w/2},-6 -2,41 Z`} fill="#FFFBF9" />
            </g>
          ))}

          {/* Festive string lights between rooftops */}
          <path d="M230,275 Q380,320 530,240 Q700,320 875,275" fill="none" stroke="#F6E3C2" strokeWidth="1.2" opacity="0.7" />
          {[280, 330, 380, 430, 480, 580, 640, 700, 760, 820].map((x, i) => (
            <circle key={i} cx={x} cy={275 + (i < 5 ? 20 : 14) - (i % 2) * 8} r="3.2"
              fill={['#F6E3C2', '#DF97AD', '#FFFBF9'][i % 3]} />
          ))}

          {/* Village square Christmas tree with star & heart baubles */}
          <g transform="translate(720,190)">
            <rect x="-6" y="152" width="12" height="28" fill="#8A5C70" />
            <polygon points="0,-52 -38,42 38,42" fill="#6F8C7B" />
            <polygon points="0,-12 -54,92 54,92" fill="#5E7B6A" />
            <polygon points="0,34 -72,152 72,152" fill="#4F6C5C" />
            <path d="M0,-74 L5,-59 L21,-59 L8,-49 L13,-34 L0,-44 L-13,-34 L-8,-49 L-21,-59 L-5,-59 Z" fill="#F6E3C2" />
            {[[-20, 28, '#C97A93'], [24, 62, '#D8B076'], [-36, 112, '#A63E5D'], [38, 118, '#DF97AD'], [0, 88, '#F6E3C2']].map(([bx, by, bc], i) => (
              <circle key={i} cx={bx as number} cy={by as number} r="5" fill={bc as string} stroke="#FFFBF9" strokeWidth="1" />
            ))}
            <path d="M0,150 C-6,142 -16,146 -13,154 C-10,160 -3,163 0,166 C3,163 10,160 13,154 C16,146 6,142 0,150 Z" fill="#A63E5D" />
          </g>

          {/* Slender pine trees */}
          {[110, 420, 990, 1120].map((x, i) => (
            <g key={i} transform={`translate(${x},${250 + (i % 2) * 18})`}>
              <rect x="-3" y="90" width="6" height="20" fill="#8A5C70" opacity="0.7" />
              <polygon points="0,-45 -28,30 28,30" fill="#7A9483" />
              <polygon points="0,-5 -38,65 38,65" fill="#6B8877" />
              <polygon points="0,30 -46,100 46,100" fill="#5E7B6A" />
              <path d="M-22,30 Q0,22 22,30 L18,34 Q0,27 -18,34 Z" fill="#FFFBF9" opacity="0.85" />
              <path d="M-30,65 Q0,56 30,65 L25,69 Q0,61 -25,69 Z" fill="#FFFBF9" opacity="0.85" />
            </g>
          ))}

          <path d="M0,375 C180,350 360,395 560,370 C760,345 980,390 1200,365 L1200,460 L0,460 Z" fill="#FFFBF9" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 pb-10 sm:pb-14 flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-3">
          <Heart className="w-3.5 h-3.5 text-[#EBC8D0]" />
          <span className="font-display font-medium text-xs tracking-wide text-white/90">جاري تجهيز الحكاية…</span>
          <Heart className="w-3.5 h-3.5 text-[#EBC8D0]" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.2 : 0.8 }}
          className="font-cute text-4xl sm:text-6xl text-[#FFFBF9] mb-3"
        >
          {siteConfig.siteTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: showQuote ? 1 : 0 }}
          transition={{ duration: 0.9 }}
          className="font-hand text-lg sm:text-2xl text-[#FBE4EB] min-h-[36px]"
        >
          {siteConfig.loadingQuote}
        </motion.p>
        <HeartDivider className="mt-3" />

        {/* Fine gold progress line */}
        <div className="mt-8 w-full max-w-xs">
          <div className="h-[3px] w-full rounded-full bg-white/25 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-l from-[#F6E3C2] via-[#D8B076] to-[#DF97AD]"
              style={{ width: `${progress}%`, transition: 'width 0.1s linear' }} />
          </div>
          <div className="mt-2 flex items-center justify-between font-display text-[11px] text-white/75">
            <span className="flex items-center gap-1"><Snowflake className="w-3 h-3" /> لحظات وقلوب</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
        </div>

        <p className="mt-7 font-display text-[11px] tracking-widest text-white/65">{siteConfig.brandName}</p>
      </div>
    </motion.div>
  )
}
