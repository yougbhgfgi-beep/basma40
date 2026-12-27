import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ArrowDown } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, RoseFlourish } from './RomanticDecor'
import { PineGarland, PineSprig, WaxSealHeart } from './FestiveDecor'

type Props = { onEnter: () => void; entered: boolean; reduced: boolean }

export default function EnterWorld({ onEnter, entered, reduced }: Props) {
  const [cinematic, setCinematic] = useState(false)

  useEffect(() => {
    if (!cinematic) return
    const t = window.setTimeout(() => setCinematic(false), reduced ? 250 : 2100)
    return () => clearTimeout(t)
  }, [cinematic, reduced])

  return (
    <section className="relative z-20 flex flex-col items-center pb-24 pt-6 px-5 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFFBF9, #FBE4EB 60%, #FFF8F6)' }}>
      <BokehGlow count={8} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-20 sm:h-28 opacity-55 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute bottom-4 end-[2%] w-28 sm:w-40 opacity-40 pointer-events-none" />
      <p className="relative font-hand text-lg text-[#A63E5D] mb-5">كريسماسنا… لحظة بلحظة معاك</p>
      <motion.button
        onClick={() => { setCinematic(true); onEnter() }}
        whileHover={reduced ? undefined : { y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="btn-candy focus-cute"
        aria-label="ادخل عالمنا الصغير"
      >
        <Heart className="w-4 h-4" strokeWidth={1.5} />
        <span>ادخل عالمنا الصغير</span>
        <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
      </motion.button>

      {entered && <p className="mt-4 font-hand text-lg text-[#A63E5D]">يلا نبدأ الحكاية…</p>}

      <AnimatePresence>
        {cinematic && (
          <motion.div className="fixed inset-0 z-[90] flex flex-col items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.45 }}>
            <div className="absolute inset-0 bg-[#FFF8F6]/94 backdrop-blur-sm" />
            {!reduced && Array.from({ length: 20 }).map((_, i) => (
              <motion.span key={i} className="absolute"
                initial={{ x: (Math.random() - 0.5) * 100, y: (Math.random() - 0.5) * 80, opacity: 0, scale: 0.4 }}
                animate={{
                  x: (Math.random() - 0.5) * window.innerWidth * 0.8,
                  y: (Math.random() - 0.5) * window.innerHeight * 0.8,
                  opacity: [0, 1, 0], scale: [0.4, 1.1, 0.5], rotate: Math.random() * 360,
                }}
                transition={{ duration: 1.5 + Math.random() * 0.5, ease: 'easeOut' }}
                style={{ color: i % 2 === 0 ? '#D8B076' : '#DF97AD', fontSize: 14 + (i % 3) * 5 }}>
                {i % 3 === 0 ? '✦' : '♥'}
              </motion.span>
            ))}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.1 : 0.6 }} className="relative text-center px-6">
              <WaxSealHeart className="mx-auto mb-4" />
              <span className="tag-cute">أهلاً بيك في</span>
              <div className="flex items-center justify-center gap-6 sm:gap-12 flex-wrap mt-6">
                <span className="font-cute text-5xl sm:text-7xl text-[#A63E5D]">
                  {siteConfig.couple.herName}
                </span>
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: reduced ? 0 : 0.3, type: 'spring', stiffness: 180, damping: 14 }}>
                  <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-[#C97A93] text-[#C97A93]" strokeWidth={1} />
                </motion.span>
                <span className="font-cute text-5xl sm:text-7xl text-[#A63E5D]">
                  {siteConfig.couple.hisName}
                </span>
              </div>
              <HeartDivider className="my-7" />
              <RoseFlourish className="absolute -bottom-4 -end-2 w-24 text-[#A63E5D]/20" />
              <p className="font-hand text-2xl text-[#8A5C70]">عالمنا الصغير… بس ليك أنتِ</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
