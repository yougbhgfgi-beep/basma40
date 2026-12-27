import { motion } from 'framer-motion'
import { Clock3 } from 'lucide-react'
import { siteConfig } from '../config'
import { useElapsed } from '../hooks/useCountdown'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { FestiveHeading, PineSprig } from './FestiveDecor'

type Props = { reduced: boolean }

export default function CounterSection({ reduced }: Props) {
  const e = useElapsed(siteConfig.storyStartDate)
  const units = [
    { label: 'سنة', value: e.years },
    { label: 'شهر', value: e.months },
    { label: 'يوم', value: e.days },
    { label: 'ساعة', value: e.hours },
    { label: 'دقيقة', value: e.minutes },
    { label: 'ثانية', value: e.seconds },
  ]

  return (
    <section className="relative z-10 section-pad overflow-hidden" id="story-counter"
      style={{ background: 'linear-gradient(180deg, #FFF8F6, #FBE4EB 50%, #FFF8F6)' }}>
      <BokehGlow count={6} />
      <PineSprig className="absolute top-8 end-[2%] w-28 sm:w-40 opacity-45 pointer-events-none" />
      <div className="relative max-w-4xl mx-auto text-center">
        <FestiveHeading eyebrow="كل ثانية معاك" title="من أول يوم التقينا" subtitle="ومن ساعتها… قلبي ما بطلش يفرح" />
        <div className="h-10" />

        <div className="relative paper-card p-7 sm:p-12 snow-hat">
          <div className="absolute inset-3 rounded-[18px] border border-[#F0D9B5]/60 pointer-events-none" />
          <div className="relative flex items-center justify-center gap-2 text-[#A63E5D] mb-9 font-display text-xs font-medium">
            <Clock3 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>بداية حكايتنا: {new Date(siteConfig.storyStartDate).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>

          <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-y-8">
            {units.map((u, idx) => (
              <div key={u.label}
                className={`px-2 ${idx < 5 ? 'sm:border-e sm:border-[#F0CED8]' : ''} border-[#F0CED8]`}>
                <div className="h-14 sm:h-16 flex items-center justify-center overflow-hidden">
                  <motion.span key={idx === 5 ? u.value : 'static'}
                    initial={idx === 5 && !reduced ? { y: -16, opacity: 0 } : false}
                    animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.25 }}
                    className="font-cute text-4xl sm:text-5xl text-[#4A2436] tabular-nums">
                    {String(u.value).padStart(2, '0')}
                  </motion.span>
                </div>
                <p className="font-display text-xs text-[#8A5C70] mt-2">{u.label}</p>
              </div>
            ))}
          </div>

          <HeartDivider className="relative mt-9" />
        </div>
      </div>
    </section>
  )
}
