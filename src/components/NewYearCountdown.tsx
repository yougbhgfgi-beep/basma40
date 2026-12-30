import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { siteConfig } from '../config'
import { useCountdown } from '../hooks/useCountdown'
import Fireworks from './Fireworks'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { ChristmasBells, LuxuryCornerFrames, PineGarland, SnowDrift, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

export default function NewYearCountdown({ reduced }: Props) {
  const target = siteConfig.newYearTargetDate
  const [dismissed, setDismissed] = useState(false)
  const c = useCountdown(target, Boolean(target) && !dismissed)

  if (!target || dismissed) return null

  const units = [
    { label: 'يوم', value: c.days },
    { label: 'ساعة', value: c.hours },
    { label: 'دقيقة', value: c.minutes },
    { label: 'ثانية', value: c.seconds },
  ]

  return (
    <section
      className="relative z-10 section-pad min-h-[82vh] flex flex-col items-center justify-center overflow-hidden"
      id="new-year"
      style={{ background: 'linear-gradient(180deg, #071B16 0%, #0E352B 50%, #3E0B17 100%)' }}
    >
      <div className="absolute inset-0 vignette-soft pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 candle-ambient pointer-events-none" aria-hidden="true" />
      <BokehGlow count={14} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-90 pointer-events-none" reduced={reduced} />

      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-[#F7E3AF]"
            style={{
              right: `${(i * 37 + 4) % 96}%`,
              top: `${(i * 19 + 3) % 88}%`,
              fontSize: 9 + (i % 4) * 3,
              animation: reduced ? 'none' : `twinkle ${2.5 + (i % 4) * 0.5}s ease-in-out ${i * 0.12}s infinite`,
            }}
          >
            {i % 3 === 0 ? '❄' : '✦'}
          </span>
        ))}
      </div>

      <Fireworks active={c.done} reduced={reduced} />

      <AnimatePresence mode="wait">
        {!c.done ? (
          <motion.div
            key="counting"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="relative text-center w-full max-w-3xl"
          >
            <div className="royal-card px-6 sm:px-12 py-10 sm:py-12">
              <LuxuryCornerFrames dark />
              <ChristmasBells className="w-16 h-12 mx-auto mb-2" />
              <WaxSealHeart className="mx-auto mb-4" />
              <span className="tag-dark">كريسماس… والسنة الجاية</span>
              <h2 className="font-cute text-3xl sm:text-5xl text-[#FFFDF8] mt-5">كريسماس وسنة جديدة معاك</h2>
              <p className="font-hand text-xl sm:text-2xl text-[#F7E3AF] mt-2 mb-9">
                أحلى حاجة في السنة الجاية إنك هتكون فيها
              </p>

              <div className="grid grid-cols-4 gap-2 sm:gap-4">
                {units.map((u) => (
                  <div
                    key={u.label}
                    className="rounded-2xl py-5 sm:py-7 bg-[#071B16]/75 backdrop-blur-md border-2 border-[#D4A853]/65 shadow-soft"
                  >
                    <div className="font-cute text-3xl sm:text-5xl text-[#F7E3AF] tabular-nums drop-shadow">
                      {String(u.value).padStart(2, '0')}
                    </div>
                    <p className="font-display text-xs font-bold text-[#FFFDF8]/85 mt-2">{u.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 font-display text-xs text-[#F7E3AF]/80">
                {new Date(target).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative text-center paper-card max-w-md px-9 py-12"
          >
            <LuxuryCornerFrames />
            <Sparkles className="w-8 h-8 text-[#D4A853] mx-auto mb-4" strokeWidth={1.5} />
            <h2 className="font-cute text-4xl sm:text-5xl text-[#8B1228]">سنة سعيدة يا قلبي</h2>
            <p className="font-hand text-2xl text-[#144437] mt-4">سنةٌ كلها حب وسكينة، معًا</p>
            <HeartDivider className="mt-5" />
            <button onClick={() => setDismissed(true)} className="btn-candy mt-8 focus-cute">
              نكمل الحكاية
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" />
    </section>
  )
}
