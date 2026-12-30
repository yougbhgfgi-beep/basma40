import { motion } from 'framer-motion'
import { Clock3 } from 'lucide-react'
import { siteConfig } from '../config'
import { useElapsed } from '../hooks/useCountdown'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { FestiveHeading, LuxuryCornerFrames, PineSprig, SnowDrift } from './FestiveDecor'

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
    <section
      className="relative z-10 section-pad overflow-hidden pb-28"
      id="story-counter"
      style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #F7EFE0 55%, #FFFDF8 100%)' }}
    >
      <BokehGlow count={6} />
      <PineSprig className="absolute top-10 end-[2%] w-32 sm:w-44 opacity-75 pointer-events-none" />
      <div className="relative max-w-4xl mx-auto text-center">
        <FestiveHeading eyebrow="كل ثانية معاك" title="من أول يوم التقينا" subtitle="ومن ساعتها… قلبي ما بطلش يفرح" />
        <div className="h-10" />

        <div className="relative paper-card p-7 sm:p-12 snow-hat">
          <LuxuryCornerFrames />
          <div className="relative flex items-center justify-center gap-2 text-[#8B1228] mb-9 font-display text-xs font-bold">
            <Clock3 className="w-4 h-4" strokeWidth={1.6} />
            <span>
              بداية حكايتنا:{' '}
              {new Date(siteConfig.storyStartDate).toLocaleDateString('ar-EG', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>

          <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-5">
            {units.map((u, idx) => (
              <div
                key={u.label}
                className="rounded-2xl bg-white/90 border border-[#D4A853]/60 py-4 px-2 shadow-soft"
              >
                <div className="h-14 sm:h-16 flex items-center justify-center overflow-hidden">
                  <motion.span
                    key={idx === 5 ? u.value : 'static'}
                    initial={idx === 5 && !reduced ? { y: -14, opacity: 0 } : false}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="font-cute text-4xl sm:text-5xl text-[#8B1228] tabular-nums"
                  >
                    {String(u.value).padStart(2, '0')}
                  </motion.span>
                </div>
                <p className="font-display text-xs font-bold text-[#144437] mt-1">{u.label}</p>
              </div>
            ))}
          </div>

          <HeartDivider className="relative mt-9" />
        </div>
      </div>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" toDark />
    </section>
  )
}
