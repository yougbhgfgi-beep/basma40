import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Gift, Sparkles, Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, LoveSparkles, RoseFlourish } from './RomanticDecor'
import { PineGarland, PineSprig, SnowDrift } from './FestiveDecor'

type Props = { reduced: boolean }
type Ornament = { id: string; cx: number; cy: number; r: number; color: string; data?: any }

const POS = [
  { cx: 500, cy: 248, r: 13, color: '#C97A93' },
  { cx: 436, cy: 344, r: 14, color: '#D8B076' },
  { cx: 566, cy: 354, r: 13, color: '#ECC5D0' },
  { cx: 392, cy: 452, r: 14, color: '#C3A0AE' },
  { cx: 608, cy: 458, r: 14, color: '#D8B076' },
  { cx: 500, cy: 486, r: 13, color: '#C97A93' },
]

const ORNAMENT_COLORS: Record<string, string> = {
  rose: '#C97A93', gold: '#D8B076', blush: '#ECC5D0', sage: '#C3A0AE',
}

export default function ChristmasTree({ reduced }: Props) {
  const [treeOpen, setTreeOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [hintIndex, setHintIndex] = useState<number | null>(null)
  const [burst, setBurst] = useState(0)

  const ornaments: Ornament[] = useMemo(() => POS.map((p, i) => ({
    ...p,
    id: siteConfig.hiddenOrnaments[i]?.id || `o${i}`,
    data: siteConfig.hiddenOrnaments[i],
  })), [])

  const active = ornaments.find((o) => o.id === activeId)?.data
  const close = () => { setTreeOpen(false); setActiveId(null); setHintIndex(null) }
  const burstIt = () => setBurst((b) => b + 1)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-12 sm:pt-14 pb-6 px-4 overflow-hidden" id="tree-section">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1624] via-[#6B304A] to-[#D98CA3]" />
      <div className="absolute inset-0 candle-ambient pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 vignette-soft pointer-events-none" aria-hidden="true" />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-65 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-[10%] start-[2%] w-28 sm:w-40 opacity-45 pointer-events-none" />
      <div className="absolute top-[12%] start-1/2 -translate-x-1/2 w-[460px] h-[460px] rounded-full bg-[#F6E3C2]/10 blur-[100px] pointer-events-none" />
      <BokehGlow count={10} />
      <LoveSparkles count={16} reduced={reduced} />
      <RoseFlourish className="absolute bottom-[7%] end-[3%] w-36 sm:w-48 text-[#F6E3C2]/35 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center mb-2">
        <span className="tag-cute">كريسماسنا… بحب</span>
        <h1 className="font-cute text-4xl sm:text-6xl text-[#FFFBF9] mt-4">
          {siteConfig.siteTitle}
        </h1>
        <p className="font-hand text-lg sm:text-2xl text-[#FBE4EB]/90 mt-1">سحر ذكرياتنا الصغيرة</p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#F6E3C2]/35 bg-[#FFFBF9]/10 px-5 py-1.5 backdrop-blur-sm">
          <Heart className="w-3.5 h-3.5 fill-[#DF97AD] text-[#DF97AD]" strokeWidth={1} />
          <span className="font-display text-xs text-[#F6E3C2]">أجمل هدية في الكريسماس… إنك معايا</span>
        </div>
      </div>

      {/* Tree */}
      <div className="relative z-10 w-full max-w-[660px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.2 : 1 }} className="relative">
          <svg viewBox="0 0 1000 900" className="w-full h-auto drop-shadow-[0_18px_40px_rgba(51,40,58,0.3)]">
            <defs>
              <filter id="softGlow"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              <linearGradient id="pineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7A9483" />
                <stop offset="100%" stopColor="#557063" />
              </linearGradient>
            </defs>

            {/* Snow ground */}
            <ellipse cx="500" cy="812" rx="340" ry="38" fill="#FFFBF9" opacity="0.35" />
            <path d="M120,810 C280,780 420,825 580,800 C740,775 840,818 900,800 L900,875 L120,875 Z" fill="#FFFBF9" opacity="0.92" />
            <path d="M160,835 C320,812 460,848 620,825 C760,805 840,838 880,825 L880,880 L160,880 Z" fill="#FBE4EB" opacity="0.8" />

            {/* Clickable tree body */}
            <g onClick={() => { setTreeOpen(true); burstIt() }} style={{ cursor: 'pointer' }}>
              <rect x="474" y="700" width="52" height="105" rx="5" fill="#8A6D5C" />
              {[
                { y: 170, w: 155, h: 130, c: '#7A9483' },
                { y: 260, w: 220, h: 150, c: '#6E8979' },
                { y: 368, w: 285, h: 160, c: '#617C6D' },
                { y: 480, w: 350, h: 170, c: '#557063' },
              ].map((L, i) => (
                <g key={i}>
                  <path
                    d={`M500,${L.y} Q${500 - L.w * 0.32},${L.y + L.h * 0.62} ${500 - L.w},${L.y + L.h} Q500,${L.y + L.h + 28} ${500 + L.w},${L.y + L.h} Q${500 + L.w * 0.32},${L.y + L.h * 0.62} 500,${L.y} Z`}
                    fill={L.c}
                  />
                  <path
                    d={`M${500 - L.w + 18},${L.y + L.h - 10} Q${500 - L.w / 2},${L.y + L.h - 24} 500,${L.y + L.h - 8} Q${500 + L.w / 2},${L.y + L.h - 26} ${500 + L.w - 18},${L.y + L.h - 10}`}
                    fill="none" stroke="#FFFBF9" strokeWidth="7" strokeLinecap="round" opacity="0.85"
                  />
                </g>
              ))}
            </g>

            {/* Warm fairy lights */}
            {[
              [[340, 365], [420, 410], [580, 410], [660, 365]],
              [[285, 480], [390, 535], [610, 535], [715, 480]],
              [[225, 610], [370, 670], [630, 670], [775, 610]],
            ].map((p, i) => (
              <g key={`g-${i}`}>
                <path d={`M${p[0][0]},${p[0][1]} C${p[1][0]},${p[1][1]} ${p[2][0]},${p[2][1]} ${p[3][0]},${p[3][1]}`}
                  fill="none" stroke="#F0D9B5" strokeWidth="1.5" opacity="0.65" />
                {Array.from({ length: 9 }).map((_, j) => {
                  const t = j / 8, mt = 1 - t
                  const x = mt**3*p[0][0] + 3*mt**2*t*p[1][0] + 3*mt*t**2*p[2][0] + t**3*p[3][0]
                  const y = mt**3*p[0][1] + 3*mt**2*t*p[1][1] + 3*mt*t**2*p[2][1] + t**3*p[3][1] + 7
                  return (
                    <g key={j}>
                      <circle cx={x} cy={y} r="9" fill="#F6E3C2" opacity={burst % 2 ? 0.25 : 0.16} filter="url(#softGlow)" />
                      <circle cx={x} cy={y} r="3.2" fill="#F6E3C2">
                        {!reduced && <animate attributeName="opacity" values="0.5;1;0.5" dur={`${2 + ((i+j)%4)*0.4}s`} begin={`${(i*3+j)*0.1}s`} repeatCount="indefinite" />}
                      </circle>
                    </g>
                  )
                })}
              </g>
            ))}

            {/* Refined champagne-gold star topper with halo & heart */}
            <g transform="translate(500,142)">
              <circle r="42" fill="#F6E3C2" opacity="0.14" filter="url(#softGlow)">
                {!reduced && <animate attributeName="r" values="36;46;36" dur="3.4s" repeatCount="indefinite" />}
              </circle>
              <g stroke="#F6E3C2" strokeWidth="0.9" opacity="0.55" strokeLinecap="round">
                <line x1="0" y1="-54" x2="0" y2="-44" />
                <line x1="0" y1="44" x2="0" y2="52" />
                <line x1="-52" y1="0" x2="-43" y2="0" />
                <line x1="43" y1="0" x2="52" y2="0" />
                <line x1="-36" y1="-36" x2="-30" y2="-30" />
                <line x1="30" y1="30" x2="36" y2="36" />
                <line x1="36" y1="-36" x2="30" y2="-30" />
                <line x1="-30" y1="30" x2="-36" y2="36" />
              </g>
              <path d="M0,-44 L6,-14 L36,-31 L17,-6 L44,-2 L17,6 L36,31 L6,14 L0,44 L-6,14 L-36,31 L-17,6 L-44,-2 L-17,-6 L-36,-31 L-6,-14 Z"
                fill="#F0D9B5" />
              <path d="M0,-34 L5,-11 L28,-24 L13,-5 L34,-2 L13,5 L28,24 L5,11 L0,34 L-5,11 L-28,24 L-13,5 L-34,-2 L-13,-5 L-28,-24 L-5,-11 Z"
                fill="#D8B076" />
              <path d="M0,7 C-4,3 -9,0 -9,-4 C-9,-7 -6,-9 -3,-7 C-1,-6 0,-4 0,-3 C0,-4 1,-6 3,-7 C6,-9 9,-7 9,-4 C9,0 4,3 0,7 Z"
                fill="#A63E5D" stroke="#FFFBF9" strokeWidth="0.8" />
              <circle cx="-24" cy="-22" r="1.6" fill="#FFFBF9" opacity="0.85" />
              <circle cx="26" cy="18" r="1.3" fill="#FFFBF9" opacity="0.7" />
            </g>

            {/* Clickable baubles — slender, metallic, no faces */}
            {ornaments.map((o) => (
              <g key={o.id} onClick={(e) => { e.stopPropagation(); setActiveId(o.id); burstIt() }} style={{ cursor: 'pointer' }}>
                <circle cx={o.cx} cy={o.cy} r={o.r + 22} fill="transparent" />
                <rect x={o.cx - 2} y={o.cy - o.r - 10} width="4" height="10" fill="#F0D9B5" />
                <circle cx={o.cx} cy={o.cy} r={o.r} fill={o.color} stroke="#F6E3C2" strokeWidth="1.5" />
                <path d={`M${o.cx - o.r + 3},${o.cy - o.r + 5} Q${o.cx},${o.cy - o.r - 2} ${o.cx + o.r - 3},${o.cy - o.r + 5}`}
                  fill="none" stroke="#FFFBF9" strokeWidth="1.4" opacity="0.7" />
              </g>
            ))}

            {/* Heart ornament — love at the heart of Christmas */}
            <g onClick={(e) => { e.stopPropagation(); setActiveId(siteConfig.hiddenOrnaments[5]?.id || 'o6'); burstIt() }} style={{ cursor: 'pointer' }}>
              <circle cx="500" cy="405" r="34" fill="transparent" />
              <line x1="500" y1="380" x2="500" y2="394" stroke="#F0D9B5" strokeWidth="2" />
              <path d="M500,424 C490,414 478,407 478,398 C478,391 484,388 490,390 C495,391 498,395 500,398 C502,395 505,391 510,390 C516,388 522,391 522,398 C522,407 510,414 500,424 Z"
                fill="#A63E5D" stroke="#F6E3C2" strokeWidth="1.6" />
            </g>

            {/* Elegant gifts */}
            {[
              { x: 305, y: 770, w: 92, h: 64, c: '#DF97AD', r: '#D8B076', i: 0 },
              { x: 428, y: 782, w: 72, h: 52, c: '#C3A0AE', r: '#F0D9B5', i: 1 },
              { x: 540, y: 772, w: 96, h: 66, c: '#FBE4EB', r: '#C97A93', i: 2 },
              { x: 665, y: 786, w: 70, h: 50, c: '#D8B076', r: '#FFFBF9', i: 0 },
            ].map((g, idx) => (
              <g key={idx} onClick={(e) => { e.stopPropagation(); setHintIndex(g.i); burstIt() }} style={{ cursor: 'pointer' }}>
                <rect x={g.x - 10} y={g.y - 20} width={g.w + 20} height={g.h + 26} fill="transparent" />
                <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="5" fill={g.c} />
                <rect x={g.x + g.w/2 - 6} y={g.y} width="12" height={g.h} fill={g.r} opacity="0.85" />
                <rect x={g.x} y={g.y + g.h/2 - 6} width={g.w} height="12" fill={g.r} opacity="0.85" />
                <path d={`M${g.x + g.w/2},${g.y} C${g.x + g.w/2 - 24},${g.y - 18} ${g.x + g.w/2 - 24},${g.y + 2} ${g.x + g.w/2},${g.y} C${g.x + g.w/2 + 24},${g.y - 18} ${g.x + g.w/2 + 24},${g.y + 2} ${g.x + g.w/2},${g.y} Z`}
                  fill={g.r} />
              </g>
            ))}
          </svg>

          <p className="text-center font-display text-[11px] text-white/75 -mt-2">
            اضغط على الشجرة أو الزينة أو الهدايا
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 mt-6 text-center">
        <span className="bg-[#FFFBF9]/92 text-[#A63E5D] font-display text-xs font-medium px-5 py-2 rounded-full shadow-soft">
          كل نور في الشجرة يحكي ذكرى ♥
        </span>
      </div>

      <SnowDrift className="relative z-10 mt-8 -mb-6" />

      {/* Message card */}
      <AnimatePresence>
        {(treeOpen || active || hintIndex !== null) && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center px-5 bg-[#2C1624]/55 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: reduced ? 0.1 : 0.3 }}
              className="relative max-w-sm w-full paper-card px-8 py-10 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-3 rounded-[18px] border border-[#F0D9B5]/60 pointer-events-none" />
              <button onClick={close} className="absolute top-4 end-4 w-8 h-8 rounded-full bg-[#FBE4EB] text-[#A63E5D] flex items-center justify-center hover:bg-[#F3D3DC] transition focus-cute" aria-label="إغلاق">
                <X className="w-4 h-4" />
              </button>
              <div className="relative mx-auto mb-4 w-12 h-12 rounded-full bg-[#FBE4EB] flex items-center justify-center text-[#A63E5D]">
                {hintIndex !== null ? <Gift className="w-5 h-5" strokeWidth={1.5} />
                  : active ? <Heart className="w-5 h-5" strokeWidth={1.5} />
                  : <Sparkles className="w-5 h-5" strokeWidth={1.5} />}
              </div>
              <p className="relative font-display text-[11px] tracking-wide text-[#A63E5D] mb-2">
                {hintIndex !== null ? 'تلميح' : active ? active.label : 'من القلب'}
              </p>
              <h3 className="relative font-cute text-2xl text-[#4A2436] mb-4">
                {hintIndex !== null ? 'مفاجأةٌ تنتظرك' : active ? 'ليك أنتِ…' : 'أحبك'}
              </h3>
              <p className="relative font-hand text-xl text-[#7A4B60] leading-relaxed" dir="auto">
                {hintIndex !== null
                  ? siteConfig.giftHints[hintIndex % siteConfig.giftHints.length]
                  : active ? active.message : siteConfig.treeMessage}
              </p>
              <HeartDivider className="relative mt-7" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
