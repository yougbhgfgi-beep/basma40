import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Snowflake } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { ChristmasBells, PineGarland } from './FestiveDecor'

type Props = { onDone: () => void; reduced: boolean }

export default function LoadingScreen({ onDone, reduced }: Props) {
  const [progress, setProgress] = useState(0)
  const [showQuote, setShowQuote] = useState(false)

  useEffect(() => {
    const total = reduced ? 900 : 3200
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total)
      setProgress(Math.round((1 - Math.pow(1 - t, 2)) * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else window.setTimeout(onDone, reduced ? 80 : 450)
    }
    raf = requestAnimationFrame(tick)
    const q = window.setTimeout(() => setShowQuote(true), reduced ? 80 : 700)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(q)
    }
  }, [onDone, reduced])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-end overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, pointerEvents: 'none' }}
      transition={{ duration: reduced ? 0.2 : 0.85, ease: 'easeInOut' }}
      role="status"
      aria-label="جاري تحميل الحكاية"
    >
      {/* Midnight Emerald & Aurora Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04120E] via-[#0B2B22] to-[#154537]" />
      <div
        className="absolute inset-x-0 top-0 h-[55%] pointer-events-none opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 25% 20%, rgba(30, 130, 96, 0.35), transparent 55%), radial-gradient(ellipse at 75% 15%, rgba(212, 168, 83, 0.22), transparent 50%)',
        }}
      />
      <div className="absolute inset-0 vignette-soft pointer-events-none" />
      <BokehGlow count={12} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-85 pointer-events-none" reduced={reduced} />

      {/* Twinkling stars */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-[#F7E3AF]"
            style={{
              left: `${(i * 41 + 5) % 100}%`,
              top: `${(i * 17 + 4) % 48}%`,
              fontSize: i % 5 === 0 ? 14 : 8,
              opacity: 0.85,
              animation: reduced ? 'none' : `twinkle ${2.5 + (i % 4) * 0.5}s ease-in-out ${i * 0.1}s infinite`,
            }}
          >
            {i % 4 === 0 ? '❄' : '✦'}
          </span>
        ))}
      </div>

      {/* Golden Crescent Moon */}
      <div className="absolute top-[11%] end-[12%] w-16 h-16 sm:w-20 sm:h-20" aria-hidden="true">
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_0_32px_rgba(247,227,175,0.65)]">
          <path d="M52,12 A30,30 0 1,0 68,58 A24,24 0 1,1 52,12 Z" fill="#F7E3AF" />
        </svg>
      </div>

      {/* Snowy Christmas Village Silhouette */}
      <div className="absolute inset-x-0 bottom-[26%] sm:bottom-[24%] h-[48%] pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1200 460" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
          <path d="M0,235 C170,175 340,245 520,195 C700,145 880,235 1050,180 C1120,160 1160,175 1200,165 L1200,460 L0,460 Z" fill="#0E362B" opacity="0.85" />
          <path d="M0,295 C190,245 370,315 570,260 C770,205 960,295 1200,245 L1200,460 L0,460 Z" fill="#184C3D" opacity="0.95" />

          {/* Cozy Chalets with Warm Golden Windows */}
          {[
            { x: 210, y: 252, w: 118, h: 86, roof: '#8B1228', body: '#FFF8EC' },
            { x: 520, y: 216, w: 156, h: 118, roof: '#B81D38', body: '#FFFDF8' },
            { x: 875, y: 252, w: 112, h: 84, roof: '#8B1228', body: '#FFF8EC' },
          ].map((h, i) => (
            <g key={i} transform={`translate(${h.x},${h.y})`}>
              <rect x="0" y="34" width={h.w} height={h.h} rx="5" fill={h.body} />
              <polygon points={`-14,38 ${h.w / 2},-20 ${h.w + 14},38`} fill={h.roof} />
              <rect x={h.w / 2 - 12} y={34 + h.h * 0.45} width="24" height={h.h * 0.55} rx="11" fill="#5C0B1B" />
              <rect x="18" y="54" width="22" height="24" rx="3" fill="#FFD97D" />
              <rect x={h.w - 40} y="54" width="22" height="24" rx="3" fill="#FFD97D" />
              <path d={`M-10,38 Q${h.w / 2},-15 ${h.w + 10},38 L${h.w + 4},42 Q${h.w / 2},-6 -4,42 Z`} fill="#FFFFFF" />
            </g>
          ))}

          {/* Village Christmas Tree */}
          <g transform="translate(740,185)">
            <rect x="-7" y="152" width="14" height="30" fill="#5C3A21" />
            <polygon points="0,-54 -40,42 40,42" fill="#1E5E4C" />
            <polygon points="0,-12 -56,92 56,92" fill="#144437" />
            <polygon points="0,34 -74,152 74,152" fill="#0E382C" />
            <path d="M0,-76 L5,-60 L22,-60 L8,-50 L13,-34 L0,-44 L-13,-34 L-8,-50 L-22,-60 L-5,-60 Z" fill="#F7E3AF" />
            {[[-20, 28, '#B81D38'], [24, 62, '#D4A853'], [-36, 112, '#B81D38'], [38, 118, '#F7E3AF'], [0, 88, '#D4A853']].map(([bx, by, bc], i) => (
              <circle key={i} cx={bx as number} cy={by as number} r="5.5" fill={bc as string} stroke="#FFFDF8" strokeWidth="1" />
            ))}
          </g>

          {/* Snow-capped Pine Trees */}
          {[100, 410, 1000, 1125].map((x, i) => (
            <g key={i} transform={`translate(${x},${248 + (i % 2) * 18})`}>
              <rect x="-4" y="90" width="8" height="22" fill="#5C3A21" />
              <polygon points="0,-46 -30,30 30,30" fill="#1E5E4C" />
              <polygon points="0,-5 -40,65 40,65" fill="#144437" />
              <polygon points="0,30 -48,100 48,100" fill="#0E382C" />
              <path d="M-24,30 Q0,21 24,30 L19,35 Q0,27 -19,35 Z" fill="#FFFFFF" opacity="0.9" />
              <path d="M-32,65 Q0,55 32,65 L26,70 Q0,61 -26,70 Z" fill="#FFFFFF" opacity="0.9" />
            </g>
          ))}

          <path d="M0,375 C180,350 360,395 560,370 C760,345 980,390 1200,365 L1200,460 L0,460 Z" fill="#FFFFFF" />
        </svg>
      </div>

      {/* High-contrast Frosted Royal Glass Panel for Title & Progress */}
      <div className="relative z-10 w-full max-w-xl px-5 pb-8 sm:pb-12">
        <div className="royal-card px-6 sm:px-10 py-6 sm:py-8 text-center">
          <ChristmasBells className="w-14 h-11 mx-auto -mt-10 mb-2 drop-shadow-lg" />
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-3.5 h-3.5 fill-[#D42A45] text-[#D42A45]" />
            <span className="font-display font-bold text-xs tracking-wide text-[#F7E3AF]">جاري تجهيز ليلة الكريسماس…</span>
            <Heart className="w-3.5 h-3.5 fill-[#D42A45] text-[#D42A45]" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0.2 : 0.7 }}
            className="font-cute text-3xl sm:text-5xl text-[#FFFDF8] mb-2"
          >
            {siteConfig.siteTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: showQuote ? 1 : 0 }}
            transition={{ duration: 0.7 }}
            className="font-hand text-lg sm:text-xl text-[#F7E3AF] min-h-[32px]"
          >
            {siteConfig.loadingQuote}
          </motion.p>
          <HeartDivider className="mt-3" />

          <div className="mt-6 w-full max-w-xs mx-auto">
            <div className="h-[5px] w-full rounded-full bg-white/15 border border-[#D4A853]/40 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-l from-[#FFF3C4] via-[#D4A853] to-[#B81D38]"
                style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-display text-[11px] text-[#F7E3AF]">
              <span className="flex items-center gap-1">
                <Snowflake className="w-3.5 h-3.5" /> ثلج وأضواء وحب
              </span>
              <span className="tabular-nums font-bold">{progress}%</span>
            </div>
          </div>

          <p className="mt-4 font-display text-[11px] tracking-widest text-white/70">{siteConfig.brandName}</p>
        </div>
      </div>
    </motion.div>
  )
}
