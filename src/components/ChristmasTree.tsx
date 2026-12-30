import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Gift, Sparkles, Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, LoveSparkles } from './RomanticDecor'
import { ChristmasBells, LuxuryCornerFrames, PineGarland, PineSprig, SnowDrift } from './FestiveDecor'

type Props = { reduced: boolean }
type Ornament = { id: string; cx: number; cy: number; r: number; color: string; hi: string; data?: any }

const POS = [
  { cx: 500, cy: 238, r: 15, color: '#B81D38', hi: '#FF8FA3' },
  { cx: 432, cy: 342, r: 16, color: '#D4A853', hi: '#FFF5D6' },
  { cx: 568, cy: 350, r: 15, color: '#8B1228', hi: '#F28499' },
  { cx: 386, cy: 454, r: 16, color: '#D4A853', hi: '#FFF5D6' },
  { cx: 614, cy: 458, r: 16, color: '#B81D38', hi: '#FF8FA3' },
  { cx: 500, cy: 492, r: 15, color: '#E8F4FC', hi: '#FFFFFF' },
]

export default function ChristmasTree({ reduced }: Props) {
  const [treeOpen, setTreeOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [hintIndex, setHintIndex] = useState<number | null>(null)
  const [burst, setBurst] = useState(0)

  const ornaments: Ornament[] = useMemo(
    () =>
      POS.map((p, i) => ({
        ...p,
        id: siteConfig.hiddenOrnaments[i]?.id || `o${i}`,
        data: siteConfig.hiddenOrnaments[i],
      })),
    [],
  )

  const active = ornaments.find((o) => o.id === activeId)?.data
  const close = () => {
    setTreeOpen(false)
    setActiveId(null)
    setHintIndex(null)
  }
  const burstIt = () => setBurst((b) => b + 1)

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-start pt-14 sm:pt-16 pb-0 px-4 overflow-hidden"
      id="tree-section"
    >
      {/* Rich Midnight Emerald Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04120E] via-[#0B2B22] to-[#154537]" />
      <div className="absolute inset-0 candle-ambient pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 vignette-soft pointer-events-none" aria-hidden="true" />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-90 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-[12%] start-[2%] w-32 sm:w-44 opacity-60 pointer-events-none" />
      <PineSprig className="absolute bottom-[12%] end-[2%] w-32 sm:w-44 opacity-60 scale-x-[-1] pointer-events-none" />
      <div className="absolute top-[14%] start-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#F7E3AF]/12 blur-[110px] pointer-events-none" />
      <BokehGlow count={14} />
      <LoveSparkles count={22} reduced={reduced} />

      {/* Header */}
      <div className="relative z-10 text-center mb-2">
        <ChristmasBells className="w-16 h-12 mx-auto mb-2 drop-shadow-lg" />
        <span className="tag-dark">كريسماسنا الملكي… بحب</span>
        <h1 className="font-cute text-4xl sm:text-6xl text-[#FFFDF8] mt-5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]">
          {siteConfig.siteTitle}
        </h1>
        <p className="font-hand text-xl sm:text-2xl text-[#F7E3AF] mt-2">سحر ذكرياتنا في ليلة الكريسماس</p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D4A853]/60 bg-[#071B16]/75 px-5 py-1.5 backdrop-blur-md shadow-soft">
          <Heart className="w-3.5 h-3.5 fill-[#D42A45] text-[#D42A45]" strokeWidth={1} />
          <span className="font-display text-xs font-bold text-[#F7E3AF]">أجمل هدية في الكريسماس… إنك معايا</span>
        </div>
      </div>

      {/* Tree SVG */}
      <div className="relative z-10 w-full max-w-[680px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.2 : 0.9 }}
          className="relative"
        >
          <svg viewBox="0 0 1000 900" className="w-full h-auto drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)]">
            <defs>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4A2C18" />
                <stop offset="50%" stopColor="#6E4427" />
                <stop offset="100%" stopColor="#3B2110" />
              </linearGradient>
              <linearGradient id="treeTier1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#26735C" />
                <stop offset="100%" stopColor="#124033" />
              </linearGradient>
              <linearGradient id="treeTier2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E5E4C" />
                <stop offset="100%" stopColor="#0E3329" />
              </linearGradient>
              <linearGradient id="treeTier3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#164D3E" />
                <stop offset="100%" stopColor="#0A2921" />
              </linearGradient>
            </defs>

            {/* Snow ground */}
            <ellipse cx="500" cy="818" rx="370" ry="42" fill="#FFFFFF" opacity="0.25" />
            <path d="M100,812 C280,776 420,828 580,800 C740,772 850,818 920,800 L920,880 L100,880 Z" fill="#FFFFFF" opacity="0.96" />
            <path d="M140,838 C320,812 460,850 620,824 C760,802 850,840 890,826 L890,885 L140,885 Z" fill="#EBF5FC" opacity="0.9" />

            {/* Clickable tree body */}
            <g onClick={() => { setTreeOpen(true); burstIt() }} style={{ cursor: 'pointer' }}>
              <rect x="470" y="695" width="60" height="115" rx="6" fill="url(#trunkGrad)" />
              {[
                { y: 155, w: 145, h: 125, g: 'url(#treeTier1)' },
                { y: 235, w: 215, h: 145, g: 'url(#treeTier2)' },
                { y: 332, w: 280, h: 160, g: 'url(#treeTier1)' },
                { y: 440, w: 345, h: 170, g: 'url(#treeTier2)' },
                { y: 552, w: 405, h: 175, g: 'url(#treeTier3)' },
              ].map((L, i) => (
                <g key={i}>
                  <path
                    d={`M500,${L.y} Q${500 - L.w * 0.34},${L.y + L.h * 0.64} ${500 - L.w},${L.y + L.h} Q500,${L.y + L.h + 32} ${500 + L.w},${L.y + L.h} Q${500 + L.w * 0.34},${L.y + L.h * 0.64} 500,${L.y} Z`}
                    fill={L.g}
                    stroke="#0A261E"
                    strokeWidth="2"
                  />
                  {/* Frosted snow along each pine tier */}
                  <path
                    d={`M${500 - L.w + 14},${L.y + L.h - 6} Q${500 - L.w * 0.5},${L.y + L.h - 22} 500,${L.y + L.h - 5} Q${500 + L.w * 0.5},${L.y + L.h - 24} ${500 + L.w - 14},${L.y + L.h - 6}`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                    strokeLinecap="round"
                    opacity="0.92"
                  />
                </g>
              ))}
            </g>

            {/* Golden Garlands & Twinkling Fairy Lights */}
            {[
              [[358, 330], [430, 378], [570, 378], [642, 330]],
              [[295, 445], [395, 505], [605, 505], [705, 445]],
              [[235, 570], [375, 635], [625, 635], [765, 570]],
              [[180, 685], [355, 748], [645, 748], [820, 685]],
            ].map((p, i) => (
              <g key={`g-${i}`}>
                <path
                  d={`M${p[0][0]},${p[0][1]} C${p[1][0]},${p[1][1]} ${p[2][0]},${p[2][1]} ${p[3][0]},${p[3][1]}`}
                  fill="none"
                  stroke="#D4A853"
                  strokeWidth="3"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                  opacity="0.9"
                />
                {Array.from({ length: 10 }).map((_, j) => {
                  const t = j / 9
                  const mt = 1 - t
                  const x = mt ** 3 * p[0][0] + 3 * mt ** 2 * t * p[1][0] + 3 * mt * t ** 2 * p[2][0] + t ** 3 * p[3][0]
                  const y = mt ** 3 * p[0][1] + 3 * mt ** 2 * t * p[1][1] + 3 * mt * t ** 2 * p[2][1] + t ** 3 * p[3][1] + 8
                  const bulbColor = j % 3 === 0 ? '#FFF3C4' : j % 3 === 1 ? '#FFD166' : '#FF8FA3'
                  return (
                    <g key={j}>
                      <circle cx={x} cy={y} r="11" fill={bulbColor} opacity={burst % 2 ? 0.34 : 0.22} filter="url(#softGlow)" />
                      <circle cx={x} cy={y} r="3.6" fill={bulbColor}>
                        {!reduced && (
                          <animate
                            attributeName="opacity"
                            values="0.5;1;0.5"
                            dur={`${1.8 + ((i + j) % 4) * 0.4}s`}
                            begin={`${(i * 3 + j) * 0.1}s`}
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                    </g>
                  )
                })}
              </g>
            ))}

            {/* Radiant Golden Christmas Star Topper */}
            <g transform="translate(500,126)">
              <circle r="48" fill="#F7E3AF" opacity="0.22" filter="url(#softGlow)">
                {!reduced && <animate attributeName="r" values="40;54;40" dur="3s" repeatCount="indefinite" />}
              </circle>
              <g stroke="#F7E3AF" strokeWidth="1.2" opacity="0.7" strokeLinecap="round">
                <line x1="0" y1="-58" x2="0" y2="-46" />
                <line x1="0" y1="46" x2="0" y2="56" />
                <line x1="-56" y1="0" x2="-45" y2="0" />
                <line x1="45" y1="0" x2="56" y2="0" />
                <line x1="-38" y1="-38" x2="-30" y2="-30" />
                <line x1="30" y1="30" x2="38" y2="38" />
                <line x1="38" y1="-38" x2="30" y2="-30" />
                <line x1="-30" y1="30" x2="-38" y2="38" />
              </g>
              <path
                d="M0,-46 L7,-15 L38,-33 L18,-7 L46,-2 L18,7 L38,33 L7,15 L0,46 L-7,15 L-38,33 L-18,7 L-46,-2 L-18,-7 L-38,-33 L-7,-15 Z"
                fill="#F7E3AF"
              />
              <path
                d="M0,-35 L5,-11 L29,-25 L14,-5 L35,-2 L14,5 L29,25 L5,11 L0,35 L-5,11 L-29,25 L-14,5 L-35,-2 L-14,-5 L-29,-25 L-5,-11 Z"
                fill="#D4A853"
              />
              <path
                d="M0,7 C-4,3 -9,0 -9,-4 C-9,-7 -6,-9 -3,-7 C-1,-6 0,-4 0,-3 C0,-4 1,-6 3,-7 C6,-9 9,-7 9,-4 C9,0 4,3 0,7 Z"
                fill="#B81D38"
                stroke="#FFFDF8"
                strokeWidth="0.9"
              />
            </g>

            {/* Clickable 3D-shaded Ornaments */}
            {ornaments.map((o) => (
              <g key={o.id} onClick={(e) => { e.stopPropagation(); setActiveId(o.id); burstIt() }} style={{ cursor: 'pointer' }}>
                <circle cx={o.cx} cy={o.cy} r={o.r + 22} fill="transparent" />
                <rect x={o.cx - 3} y={o.cy - o.r - 10} width="6" height="10" rx="1" fill="#D4A853" />
                <circle cx={o.cx} cy={o.cy} r={o.r} fill={o.color} stroke="#F7E3AF" strokeWidth="1.8" />
                <circle cx={o.cx - o.r * 0.3} cy={o.cy - o.r * 0.3} r={o.r * 0.32} fill={o.hi} opacity="0.65" />
                <circle cx={o.cx - o.r * 0.38} cy={o.cy - o.r * 0.38} r={o.r * 0.14} fill="#FFFFFF" opacity="0.92" />
              </g>
            ))}

            {/* Center Ruby Heart Ornament */}
            <g
              onClick={(e) => {
                e.stopPropagation()
                setActiveId(siteConfig.hiddenOrnaments[5]?.id || 'o6')
                burstIt()
              }}
              style={{ cursor: 'pointer' }}
            >
              <circle cx="500" cy="405" r="36" fill="transparent" />
              <line x1="500" y1="378" x2="500" y2="394" stroke="#F7E3AF" strokeWidth="2.2" />
              <path
                d="M500,426 C489,415 476,408 476,398 C476,391 483,387 489,389 C494,391 498,395 500,398 C502,395 506,391 511,389 C517,387 524,391 524,398 C524,408 511,415 500,426 Z"
                fill="#B81D38"
                stroke="#F7E3AF"
                strokeWidth="2"
              />
            </g>

            {/* Luxurious Wrapped Presents Under Tree */}
            {[
              { x: 288, y: 766, w: 98, h: 68, c: '#8B1228', r: '#F7E3AF', i: 0 },
              { x: 416, y: 780, w: 78, h: 54, c: '#144437', r: '#D4A853', i: 1 },
              { x: 536, y: 768, w: 102, h: 70, c: '#B81D38', r: '#FFFDF8', i: 2 },
              { x: 668, y: 784, w: 76, h: 52, c: '#D4A853', r: '#8B1228', i: 0 },
            ].map((g, idx) => (
              <g key={idx} onClick={(e) => { e.stopPropagation(); setHintIndex(g.i); burstIt() }} style={{ cursor: 'pointer' }}>
                <rect x={g.x - 10} y={g.y - 20} width={g.w + 20} height={g.h + 26} fill="transparent" />
                <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="6" fill={g.c} stroke="#F7E3AF" strokeWidth="1.2" />
                <rect x={g.x + g.w / 2 - 7} y={g.y} width="14" height={g.h} fill={g.r} opacity="0.92" />
                <rect x={g.x} y={g.y + g.h / 2 - 7} width={g.w} height="14" fill={g.r} opacity="0.92" />
                <path
                  d={`M${g.x + g.w / 2},${g.y} C${g.x + g.w / 2 - 26},${g.y - 20} ${g.x + g.w / 2 - 26},${g.y + 3} ${g.x + g.w / 2},${g.y} C${g.x + g.w / 2 + 26},${g.y - 20} ${g.x + g.w / 2 + 26},${g.y + 3} ${g.x + g.w / 2},${g.y} Z`}
                  fill={g.r}
                />
              </g>
            ))}
          </svg>

          <p className="text-center font-display text-xs font-bold text-[#F7E3AF] -mt-2">
            اضغط على الشجرة أو الكرات اللامعة أو الهدايا ✨
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 mt-5 text-center">
        <span className="tag-cute">كل نور في الشجرة يحكي ذكرى ♥</span>
      </div>

      <SnowDrift className="relative z-10 mt-8" />

      {/* Message modal */}
      <AnimatePresence>
        {(treeOpen || active || hintIndex !== null) && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center px-5 bg-[#04120E]/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: reduced ? 0.1 : 0.3 }}
              className="relative max-w-sm w-full paper-card px-8 py-10 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <LuxuryCornerFrames />
              <button
                onClick={close}
                className="absolute top-4 end-4 z-20 w-8 h-8 rounded-full bg-[#FFF2DC] border border-[#D4A853] text-[#8B1228] flex items-center justify-center hover:bg-[#F7E3AF] transition focus-cute"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative mx-auto mb-4 w-12 h-12 rounded-full bg-[#FFF2DC] border border-[#D4A853] flex items-center justify-center text-[#8B1228]">
                {hintIndex !== null ? (
                  <Gift className="w-5 h-5" strokeWidth={1.6} />
                ) : active ? (
                  <Heart className="w-5 h-5 fill-[#8B1228]/20" strokeWidth={1.6} />
                ) : (
                  <Sparkles className="w-5 h-5" strokeWidth={1.6} />
                )}
              </div>
              <p className="relative font-display text-xs font-bold tracking-wide text-[#144437] mb-2">
                {hintIndex !== null ? 'تلميح هدية' : active ? active.label : 'من القلب'}
              </p>
              <h3 className="relative font-cute text-3xl text-[#8B1228] mb-4">
                {hintIndex !== null ? 'مفاجأةٌ تنتظرك' : active ? 'ليك أنتِ…' : 'أحبك'}
              </h3>
              <p className="relative font-hand text-xl text-[#221418] leading-relaxed" dir="auto">
                {hintIndex !== null
                  ? siteConfig.giftHints[hintIndex % siteConfig.giftHints.length]
                  : active
                    ? active.message
                    : siteConfig.treeMessage}
              </p>
              <HeartDivider className="relative mt-7" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
