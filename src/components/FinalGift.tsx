import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Heart, Sparkles, RotateCcw } from 'lucide-react'
import { siteConfig } from '../config'
import Fireworks from './Fireworks'
import { BokehGlow, HeartDivider, LoveSparkles, RoseFlourish } from './RomanticDecor'
import { PineGarland, PineSprig, SnowDrift, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

export default function FinalGift({ reduced }: Props) {
  const [opened, setOpened] = useState(false)
  const [showCard, setShowCard] = useState(false)
  const [quiet, setQuiet] = useState(false)

  useEffect(() => {
    if (!opened) return
    const t = window.setTimeout(() => setShowCard(true), reduced ? 120 : 1100)
    return () => clearTimeout(t)
  }, [opened, reduced])

  const replay = () => {
    setShowCard(false)
    setQuiet(false)
    window.setTimeout(() => setOpened(false), 50)
  }

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 py-24 overflow-hidden" id="last-gift"
      style={{ background: 'linear-gradient(180deg, #2C1624, #6B304A 45%, #B98A96)' }}>
      <div className="absolute inset-0 vignette-soft pointer-events-none" />
      <BokehGlow count={12} />
      <LoveSparkles count={18} reduced={reduced} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-65 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-[12%] start-[2%] w-32 sm:w-44 opacity-45 pointer-events-none" />
      <PineSprig className="absolute bottom-[12%] end-[2%] w-32 sm:w-44 opacity-45 scale-x-[-1] pointer-events-none" />
      <RoseFlourish className="absolute top-8 start-[2%] w-32 sm:w-48 text-[#F6E3C2]/30 pointer-events-none" />

      {/* Minimal tree silhouette */}
      <svg viewBox="0 0 1000 800" className="absolute bottom-0 start-1/2 -translate-x-1/2 w-[120%] max-w-[1050px] opacity-25 pointer-events-none" aria-hidden="true">
        <rect x="486" y="620" width="28" height="90" rx="3" fill="#C79CAC" />
        {[0,1,2,3,4].map((i) => (
          <polygon key={i} points={`500,${130 + i*100} ${500 - 115 - i*52},${260 + i*100} ${500 + 115 + i*52},${260 + i*100}`}
            fill="#6F8C7B" />
        ))}
        {Array.from({ length: 24 }).map((_, i) => {
          const row = i % 5
          const x = 500 + (((i * 73) % 190) - 95) * (0.4 + row * 0.25)
          const y = 220 + row * 95 + ((i * 37) % 40)
          return <circle key={i} cx={x} cy={y} r="4.5" fill={['#F6E3C2','#DF97AD','#FFFBF9'][i % 3]} />
        })}
        <path d="M500,92 L507,116 L532,116 L512,132 L519,156 L500,141 L481,156 L488,132 L468,116 L493,116 Z" fill="#D8B076" />
      </svg>

      <Fireworks active={opened && !quiet} reduced={reduced} />

      <div className="relative z-10 w-full max-w-2xl text-center flex flex-col items-center">
        {!opened ? (
          <motion.div initial={{ opacity: 0, y: reduced ? 0 : 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col items-center">
            <WaxSealHeart className="mx-auto mb-5" />
            <span className="tag-cute">آخر مفاجأة في كريسماسنا</span>
            <h2 className="font-cute text-3xl sm:text-5xl text-[#FFFBF9] mt-4">افتح آخر هدية ليك</h2>
            <p className="font-hand text-xl text-[#FBE4EB]/90 mt-2 mb-12">خبّيت ليك أهم الكلام لآخر لحظة…</p>

            <motion.button onClick={() => setOpened(true)} whileHover={reduced ? undefined : { scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }} className="relative w-60 sm:w-76 focus-cute" aria-label="افتح آخر هدية">
              <div className="absolute -inset-10 rounded-full bg-[#F6E3C2]/10 blur-3xl pointer-events-none" />
              <svg viewBox="0 0 400 380" className="w-full h-auto drop-shadow-[0_20px_40px_rgba(51,40,58,0.35)]">
                <ellipse cx="200" cy="345" rx="135" ry="14" fill="#2C1624" opacity="0.28" />
                <rect x="70" y="152" width="260" height="176" rx="6" fill="#FBE4EB" stroke="#ECC5D0" strokeWidth="1.5" />
                <rect x="180" y="152" width="40" height="176" fill="#D8B076" opacity="0.85" />
                <rect x="70" y="226" width="260" height="30" fill="#D8B076" opacity="0.85" />
                <rect x="58" y="126" width="284" height="42" rx="6" fill="#DF97AD" stroke="#F3D3DC" strokeWidth="1" />
                <rect x="180" y="126" width="40" height="42" fill="#D8B076" opacity="0.85" />
                {/* Satin bow */}
                <path d="M200,126 C170,88 122,96 140,124 C156,140 184,130 200,126 Z" fill="#D8B076" />
                <path d="M200,126 C230,88 278,96 260,124 C244,140 216,130 200,126 Z" fill="#D8B076" />
                <circle cx="200" cy="126" r="12" fill="#A63E5D" />
                <path d="M200,120 C197,115 190,117 193,122 C195,125 198,128 200,130 C202,128 205,125 207,122 C210,117 203,115 200,120 Z" fill="#FFFBF9" />
              </svg>
              <p className="mt-2 font-display text-xs tracking-wide text-[#F6E3C2] flex items-center justify-center gap-2">
                <Gift className="w-3.5 h-3.5" strokeWidth={1.5} /> اضغط لتفتحها
              </p>
            </motion.button>
          </motion.div>
        ) : (
          <AnimatePresence>
            {showCard && (
              <motion.div initial={{ opacity: 0, y: reduced ? 0 : 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: reduced ? 0.2 : 0.8 }} className="relative w-full max-w-xl">
                <motion.div initial={{ opacity: 0.7, scale: 0.65 }} animate={{ opacity: 0.15, scale: 1.35 }}
                  transition={{ duration: reduced ? 0.1 : 1.4 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(243,226,200,0.65),transparent_70%)] blur-2xl" />

                <div className="relative paper-card px-8 sm:px-12 py-12 sm:py-14 snow-hat">
                  <div className="absolute inset-3 rounded-[18px] border border-[#F0D9B5]/70 pointer-events-none" />
                  <RoseFlourish className="absolute -top-6 -end-8 w-24 text-[#A63E5D]/25 pointer-events-none" />
                  <Sparkles className="relative w-7 h-7 text-[#D8B076] mx-auto mb-4" strokeWidth={1.3} />
                  <p className="relative font-display text-[11px] tracking-wide text-[#A63E5D] mb-5">{siteConfig.finalGift.title}</p>
                  <div className="relative flex items-center justify-center gap-5 sm:gap-8 flex-wrap mb-5">
                    <span className="font-cute text-4xl sm:text-6xl text-[#A63E5D]">{siteConfig.couple.herName}</span>
                    <Heart className="w-5 h-5 fill-[#C97A93] text-[#C97A93]" strokeWidth={1} />
                    <span className="font-cute text-4xl sm:text-6xl text-[#A63E5D]">{siteConfig.couple.hisName}</span>
                  </div>
                  <HeartDivider className="relative max-w-[180px] mx-auto mb-6" />
                  <p className="relative font-hand text-2xl sm:text-3xl leading-[1.95] text-[#6B3E52]" dir="auto">{siteConfig.finalGift.message}</p>
                  <p className="relative font-cute text-2xl sm:text-3xl text-[#A63E5D] mt-7" dir="auto">{siteConfig.finalGift.closingLine}</p>
                </div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 1.8, duration: 1 }} className="mt-10 flex flex-col items-center">
                  <div className="doodle-divider max-w-[140px] mx-auto mb-4" />
                  <p className="font-display text-sm tracking-widest text-[#F6E3C2]">صُنع بحب · {siteConfig.brandName}</p>
                  <button onClick={() => { replay(); setQuiet(true) }}
                    className="mt-6 font-display text-xs text-white/70 hover:text-[#F6E3C2] flex items-center gap-2 transition focus-cute">
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} /> نفتحها تاني
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" />
    </section>
  )
}
