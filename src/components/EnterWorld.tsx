import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ArrowDown } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { ChristmasBells, LuxuryCornerFrames, PineGarland, PineSprig, WaxSealHeart } from './FestiveDecor'

type Props = { onEnter: () => void; entered: boolean; reduced: boolean }

export default function EnterWorld({ onEnter, entered, reduced }: Props) {
  const [cinematic, setCinematic] = useState(false)

  useEffect(() => {
    if (!cinematic) return
    const t = window.setTimeout(() => setCinematic(false), reduced ? 250 : 2000)
    return () => clearTimeout(t)
  }, [cinematic, reduced])

  return (
    <section
      className="relative z-20 flex flex-col items-center pb-24 pt-10 px-5 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #F7EFE0 55%, #FFFDF8 100%)' }}
    >
      <BokehGlow count={8} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-28 opacity-85 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-4 end-[2%] w-28 sm:w-40 opacity-70 pointer-events-none" />
      <ChristmasBells className="w-16 h-12 mb-3 relative z-10" />
      <p className="relative font-hand text-xl sm:text-2xl text-[#8B1228] mb-5">كريسماسنا… لحظة بلحظة معاك</p>
      <motion.button
        onClick={() => {
          setCinematic(true)
          onEnter()
        }}
        whileHover={reduced ? undefined : { y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="btn-candy focus-cute relative z-10"
        aria-label="ادخل عالمنا الصغير"
      >
        <Heart className="w-4 h-4 fill-current" strokeWidth={1.5} />
        <span>ادخل عالمنا الصغير</span>
        <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
      </motion.button>

      {entered && <p className="mt-4 font-hand text-xl text-[#144437]">يلا نبدأ الحكاية…</p>}

      <AnimatePresence>
        {cinematic && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.4 }}
          >
            <div className="absolute inset-0 bg-[#071B16]/92 backdrop-blur-md" />
            {!reduced &&
              Array.from({ length: 24 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute"
                  initial={{ x: (Math.random() - 0.5) * 100, y: (Math.random() - 0.5) * 80, opacity: 0, scale: 0.4 }}
                  animate={{
                    x: (Math.random() - 0.5) * window.innerWidth * 0.8,
                    y: (Math.random() - 0.5) * window.innerHeight * 0.8,
                    opacity: [0, 1, 0],
                    scale: [0.4, 1.2, 0.5],
                    rotate: Math.random() * 360,
                  }}
                  transition={{ duration: 1.5 + Math.random() * 0.5, ease: 'easeOut' }}
                  style={{ color: i % 3 === 0 ? '#F7E3AF' : i % 3 === 1 ? '#FFFFFF' : '#D42A45', fontSize: 16 + (i % 3) * 5 }}
                >
                  {i % 3 === 0 ? '✦' : i % 3 === 1 ? '❄' : '♥'}
                </motion.span>
              ))}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.1 : 0.5 }}
              className="relative paper-card px-8 sm:px-14 py-10 text-center max-w-lg mx-4"
            >
              <LuxuryCornerFrames />
              <WaxSealHeart className="mx-auto mb-4" />
              <span className="tag-cute">أهلاً بيك في</span>
              <div className="flex items-center justify-center gap-5 sm:gap-10 flex-wrap mt-6">
                <span className="font-cute text-5xl sm:text-7xl text-[#8B1228]">{siteConfig.couple.herName}</span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: reduced ? 0 : 0.25, type: 'spring', stiffness: 180, damping: 14 }}
                >
                  <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-[#8B1228] text-[#D4A853]" strokeWidth={1.2} />
                </motion.span>
                <span className="font-cute text-5xl sm:text-7xl text-[#144437]">{siteConfig.couple.hisName}</span>
              </div>
              <HeartDivider className="my-6" />
              <p className="font-hand text-2xl text-[#6C4A52]">عالمنا الملكي… بس ليك أنتِ</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
