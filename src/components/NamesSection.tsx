import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { ChristmasBells, LuxuryCornerFrames, PineGarland, PineSprig, WaxSealHeart } from './FestiveDecor'

type Props = { entered: boolean; reduced: boolean }

export default function NamesSection({ reduced }: Props) {
  return (
    <section
      id="names-section"
      className="relative z-10 section-pad flex flex-col items-center justify-center min-h-[78vh] overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #F4E9D2 50%, #FFFDF8 100%)' }}
    >
      <BokehGlow count={8} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-28 opacity-85 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute top-12 end-[2%] w-32 sm:w-44 opacity-80 pointer-events-none" />
      <PineSprig className="absolute bottom-8 start-[2%] w-32 sm:w-44 opacity-80 scale-x-[-1] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduced ? 0.2 : 0.6 }}
        className="relative w-full max-w-2xl text-center"
      >
        <span className="tag-cute">عالمنا الصغير</span>

        <div className="relative mt-8 paper-card px-6 sm:px-14 py-14 sm:py-20 snow-hat">
          <LuxuryCornerFrames />
          <ChristmasBells className="w-16 h-12 mx-auto mb-3" />

          <p className="relative font-display text-xs font-bold tracking-wide text-[#144437] mb-7">أجمل اسمين في الدنيا</p>
          <div className="relative flex items-center justify-center gap-5 sm:gap-10 flex-wrap">
            <span className="font-cute text-6xl sm:text-8xl text-[#8B1228] drop-shadow-sm">
              {siteConfig.couple.herName}
            </span>
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 fill-[#B81D38] text-[#D4A853] animate-heartbeat" strokeWidth={1.2} />
            <span className="font-cute text-6xl sm:text-8xl text-[#144437] drop-shadow-sm">
              {siteConfig.couple.hisName}
            </span>
          </div>

          <HeartDivider className="relative my-9" />
          <p className="relative font-hand text-2xl sm:text-3xl text-[#221418] leading-relaxed max-w-lg mx-auto" dir="auto">
            “{siteConfig.couple.tagline}”
          </p>
          <WaxSealHeart className="relative mx-auto mt-8" />
          <p className="relative font-display text-xs font-bold tracking-widest text-[#8B1228] mt-4">كريسماسي… وإلى الأبد</p>
        </div>
      </motion.div>
    </section>
  )
}
