import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, RoseFlourish } from './RomanticDecor'
import { PineGarland, PineSprig, WaxSealHeart } from './FestiveDecor'

type Props = { entered: boolean; reduced: boolean }

export default function NamesSection({ reduced }: Props) {
  return (
    <section id="names-section" className="relative z-10 section-pad flex flex-col items-center justify-center min-h-[78vh] overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF8F6, #FBE4EB 55%, #FFF8F6)' }}>
      <BokehGlow count={8} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-20 sm:h-28 opacity-50 pointer-events-none" reduced={reduced} />
      <PineSprig className="absolute top-8 end-[2%] w-28 sm:w-40 opacity-50 pointer-events-none" />
      <RoseFlourish className="absolute top-6 start-[-30px] sm:start-[3%] w-44 sm:w-56 text-[#A63E5D]/20 pointer-events-none" />
      <RoseFlourish className="absolute bottom-6 end-[-30px] sm:end-[3%] w-44 sm:w-56 text-[#A63E5D]/20 scale-x-[-1] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: reduced ? 0 : 22 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduced ? 0.2 : 0.7 }}
        className="relative w-full max-w-2xl text-center">
        <span className="tag-cute">عالمنا الصغير</span>

        <div className="relative mt-8 paper-card px-6 sm:px-14 py-14 sm:py-20 snow-hat">
          <div className="absolute inset-3 rounded-[18px] border border-[#F0D9B5]/80 pointer-events-none" />
          <div className="absolute inset-0 rounded-[24px] bg-[radial-gradient(ellipse_at_center,rgba(251,228,235,0.55),transparent_70%)] pointer-events-none" />

          <p className="relative font-display text-xs font-medium tracking-wide text-[#A63E5D] mb-8">أجمل اسمين في الدنيا</p>
          <div className="relative flex items-center justify-center gap-5 sm:gap-10 flex-wrap">
            <span className="font-cute text-6xl sm:text-8xl text-[#A63E5D]">
              {siteConfig.couple.herName}
            </span>
            <Heart className="w-7 h-7 sm:w-9 sm:h-9 fill-[#C97A93] text-[#C97A93] animate-heartbeat" strokeWidth={1} />
            <span className="font-cute text-6xl sm:text-8xl text-[#A63E5D]">
              {siteConfig.couple.hisName}
            </span>
          </div>

          <HeartDivider className="relative my-9" />
          <p className="relative font-hand text-2xl sm:text-3xl text-[#7A4B60] leading-relaxed max-w-lg mx-auto" dir="auto">
            “{siteConfig.couple.tagline}”
          </p>
          <WaxSealHeart className="relative mx-auto mt-8" />
          <p className="relative font-display text-[11px] tracking-widest text-[#C97A93] mt-4">كريسماسي… وإلى الأبد</p>
        </div>
      </motion.div>
    </section>
  )
}
