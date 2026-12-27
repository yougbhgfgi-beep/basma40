import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { siteConfig } from '../config'
import { useCountdown } from '../hooks/useCountdown'
import Fireworks from './Fireworks'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { PineGarland, SnowDrift, WaxSealHeart } from './FestiveDecor'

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
    <section className="relative z-10 section-pad min-h-[80vh] flex flex-col items-center justify-center overflow-hidden" id="new-year"
      style={{ background: 'linear-gradient(180deg, #2C1624, #6B304A 45%, #B98A96)' }}>
      <div className="absolute inset-0 vignette-soft pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 candle-ambient pointer-events-none" aria-hidden="true" />
      <BokehGlow count={12} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-70 pointer-events-none" reduced={reduced} />
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className="absolute text-[#F6E3C2]"
            style={{ right: `${(i * 37 + 4) % 96}%`, top: `${(i * 19 + 3) % 88}%`, fontSize: 8 + (i % 4) * 3,
              animation: reduced ? 'none' : `twinkle ${2.6 + (i % 4) * 0.6}s ease-in-out ${i * 0.12}s infinite` }}>✦</span>
        ))}
      </div>

      {/* Delicate string lights */}
      <div className="absolute top-6 inset-x-0 h-20 pointer-events-none opacity-70" aria-hidden="true">
        <svg viewBox="0 0 1200 100" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,15 Q300,95 600,25 Q900,95 1200,15" fill="none" stroke="#F6E3C2" strokeWidth="1" opacity="0.7" />
          {Array.from({ length: 20 }).map((_, i) => {
            const x = (i / 19) * 1200
            const y = 15 + 40 * Math.sin((x / 1200) * 2 * Math.PI) + (x > 600 ? 12 : 0)
            return <circle key={i} cx={x} cy={y + 10} r="3.5" fill={['#F6E3C2', '#DF97AD', '#ECC5D0', '#F0D9B5'][i % 4]} />
          })}
        </svg>
      </div>

      <Fireworks active={c.done} reduced={reduced} />

      <AnimatePresence mode="wait">
        {!c.done ? (
          <motion.div key="counting" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="relative text-center w-full max-w-3xl">
            <WaxSealHeart className="mx-auto mb-4" />
            <span className="tag-cute">كريسماس… والسنة الجاية</span>
            <h2 className="font-cute text-3xl sm:text-5xl text-[#FFFBF9] mt-4">كريسماس وسنة جديدة معاك</h2>
            <p className="font-hand text-xl text-[#FBE4EB]/90 mt-2 mb-10">أحلى حاجة في السنة الجاية إنك هتكون فيها</p>

            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {units.map((u, i) => (
                <div key={u.label} className="rounded-2xl py-6 sm:py-8 bg-[#FFFBF9]/10 backdrop-blur-sm border border-[#F6E3C2]/25">
                  <div className="font-cute text-3xl sm:text-5xl text-[#F6E3C2] tabular-nums">
                    {String(u.value).padStart(2, '0')}
                  </div>
                  <p className="font-display text-xs text-[#FBE4EB]/85 mt-2">{u.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-display text-xs text-white/60">
              {new Date(target).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            className="relative text-center paper-card max-w-md px-9 py-12">
            <Sparkles className="w-8 h-8 text-[#D8B076] mx-auto mb-4" strokeWidth={1.3} />
            <h2 className="font-cute text-4xl sm:text-5xl text-[#A63E5D]">سنة سعيدة يا قلبي</h2>
            <p className="font-hand text-2xl text-[#7A4B60] mt-4">سنةٌ كلها حب وسكينة، معًا</p>
            <HeartDivider className="mt-5" />
            <button onClick={() => setDismissed(true)} className="btn-candy mt-8 focus-cute">نكمل الحكاية</button>
          </motion.div>
        )}
      </AnimatePresence>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" />
    </section>
  )
}
