import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Heart, Sparkles, RotateCcw, ExternalLink } from 'lucide-react'
import { siteConfig } from '../config'
import Fireworks from './Fireworks'
import { BokehGlow, HeartDivider, LoveSparkles } from './RomanticDecor'
import { ChristmasBells, LuxuryCornerFrames, PineGarland, PineSprig, SnowDrift, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

export default function FinalGift({ reduced }: Props) {
  const [opened, setOpened] = useState(false)
  const [showCard, setShowCard] = useState(false)
  const [quiet, setQuiet] = useState(false)

  useEffect(() => {
    if (!opened) return
    const t = window.setTimeout(() => setShowCard(true), reduced ? 120 : 950)
    return () => clearTimeout(t)
  }, [opened, reduced])

  const replay = () => {
    setShowCard(false)
    setQuiet(false)
    window.setTimeout(() => setOpened(false), 50)
  }

  return (
    <section
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 py-28 overflow-hidden"
      id="last-gift"
      style={{ background: 'linear-gradient(180deg, #071B16 0%, #0E352B 48%, #4A0D1B 100%)' }}
    >
      <div className="absolute inset-0 vignette-soft pointer-events-none" />
      <div className="absolute inset-0 candle-ambient pointer-events-none" />
      <BokehGlow count={14} />
      <LoveSparkles count={22} reduced={reduced} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-90 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-[14%] start-[2%] w-32 sm:w-44 opacity-60 pointer-events-none" />
      <PineSprig className="absolute bottom-[14%] end-[2%] w-32 sm:w-44 opacity-60 scale-x-[-1] pointer-events-none" />

      <Fireworks active={opened && !quiet} reduced={reduced} />

      <div className="relative z-10 w-full max-w-2xl text-center flex flex-col items-center">
        {!opened ? (
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col items-center"
          >
            <ChristmasBells className="w-16 h-12 mb-2" />
            <WaxSealHeart className="mx-auto mb-4" />
            <span className="tag-dark">آخر مفاجأة في كريسماسنا</span>
            <h2 className="font-cute text-3xl sm:text-5xl text-[#FFFDF8] mt-5">افتح آخر هدية ليك</h2>
            <p className="font-hand text-xl sm:text-2xl text-[#F7E3AF] mt-2 mb-12">خبّيت ليك أهم الكلام لآخر لحظة…</p>

            <motion.button
              onClick={() => setOpened(true)}
              whileHover={reduced ? undefined : { scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="relative w-64 sm:w-80 focus-cute"
              aria-label="افتح آخر هدية"
            >
              <div className="absolute -inset-10 rounded-full bg-[#F7E3AF]/18 blur-3xl pointer-events-none" />
              <svg viewBox="0 0 400 380" className="w-full h-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]">
                <ellipse cx="200" cy="348" rx="140" ry="15" fill="#04120E" opacity="0.45" />
                {/* Crimson Velvet Box */}
                <rect x="70" y="152" width="260" height="176" rx="10" fill="#8B1228" stroke="#F7E3AF" strokeWidth="2" />
                <rect x="180" y="152" width="40" height="176" fill="#D4A853" />
                <rect x="70" y="226" width="260" height="30" fill="#D4A853" />
                <rect x="56" y="124" width="288" height="44" rx="10" fill="#B81D38" stroke="#F7E3AF" strokeWidth="2" />
                <rect x="180" y="124" width="40" height="44" fill="#D4A853" />
                {/* Gold Satin Bow */}
                <path d="M200,124 C166,82 114,92 134,122 C152,140 182,128 200,124 Z" fill="#F7E3AF" stroke="#A67A2E" strokeWidth="1.2" />
                <path d="M200,124 C234,82 286,92 266,122 C248,140 218,128 200,124 Z" fill="#F7E3AF" stroke="#A67A2E" strokeWidth="1.2" />
                <circle cx="200" cy="124" r="13" fill="#8B1228" stroke="#F7E3AF" strokeWidth="2" />
                <path
                  d="M200,118 C197,113 190,115 193,120 C195,123 198,126 200,128 C202,126 205,123 207,120 C210,115 203,113 200,118 Z"
                  fill="#FFFDF8"
                />
              </svg>
              <p className="mt-2 font-display text-xs font-bold tracking-wide text-[#F7E3AF] flex items-center justify-center gap-2">
                <Gift className="w-4 h-4" strokeWidth={1.6} /> اضغط لتفتحها
              </p>
            </motion.button>
          </motion.div>
        ) : (
          <AnimatePresence>
            {showCard && (
              <motion.div
                initial={{ opacity: 0, y: reduced ? 0 : 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: reduced ? 0.2 : 0.7 }}
                className="relative w-full max-w-xl"
              >
                <motion.div
                  initial={{ opacity: 0.8, scale: 0.65 }}
                  animate={{ opacity: 0.2, scale: 1.35 }}
                  transition={{ duration: reduced ? 0.1 : 1.3 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,227,175,0.75),transparent_70%)] blur-2xl"
                />

                <div className="relative paper-card px-8 sm:px-12 py-12 sm:py-14 snow-hat">
                  <LuxuryCornerFrames />
                  <ChristmasBells className="w-16 h-12 mx-auto mb-2" />
                  <Sparkles className="relative w-7 h-7 text-[#D4A853] mx-auto mb-3" strokeWidth={1.5} />
                  <p className="relative font-display text-xs font-bold tracking-wide text-[#144437] mb-5">
                    {siteConfig.finalGift.title}
                  </p>
                  <div className="relative flex items-center justify-center gap-5 sm:gap-8 flex-wrap mb-5">
                    <span className="font-cute text-4xl sm:text-6xl text-[#8B1228]">{siteConfig.couple.herName}</span>
                    <Heart className="w-6 h-6 fill-[#B81D38] text-[#D4A853]" strokeWidth={1.2} />
                    <span className="font-cute text-4xl sm:text-6xl text-[#144437]">{siteConfig.couple.hisName}</span>
                  </div>
                  <HeartDivider className="relative max-w-[180px] mx-auto mb-6" />
                  <p className="relative font-hand text-2xl sm:text-3xl leading-[1.95] text-[#221418]" dir="auto">
                    {siteConfig.finalGift.message}
                  </p>
                  <p className="relative font-cute text-2xl sm:text-3xl text-[#8B1228] mt-7" dir="auto">
                    {siteConfig.finalGift.closingLine}
                  </p>
                  {siteConfig.companionLink?.url && (
                    <div className="relative mt-7 flex justify-center">
                      <a
                        href={siteConfig.companionLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold text-sm focus-cute"
                      >
                        <Sparkles className="w-4 h-4" strokeWidth={1.6} />
                        <span>{siteConfig.companionLink.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </a>
                    </div>
                  )}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 1.5, duration: 0.9 }}
                  className="mt-10 flex flex-col items-center"
                >
                  <div className="doodle-divider max-w-[160px] mx-auto mb-4" />
                  <p className="font-display text-sm font-bold tracking-widest text-[#F7E3AF]">
                    صُنع بحب · {siteConfig.brandName}
                  </p>
                  <button
                    onClick={() => {
                      replay()
                      setQuiet(true)
                    }}
                    className="mt-6 font-display text-xs text-white/80 hover:text-[#F7E3AF] flex items-center gap-2 transition focus-cute"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} /> نفتحها تاني
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" toDark />
    </section>
  )
}
