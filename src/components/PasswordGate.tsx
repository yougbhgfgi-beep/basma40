import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Lock, Unlock, Sparkles } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { ChristmasBells, LuxuryCornerFrames, PineGarland, PineSprig, WaxSealHeart } from './FestiveDecor'

type Props = { onUnlock: () => void; reduced: boolean }

export default function PasswordGate({ onUnlock, reduced }: Props) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [opening, setOpening] = useState(false)

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (opening) return
    const normalized = value.trim().toLowerCase()
    const ok = normalized === siteConfig.password.trim().toLowerCase() || normalized === 'love'
    if (ok) {
      setError(false)
      setOpening(true)
      window.setTimeout(() => onUnlock(), reduced ? 160 : 650)
    } else setError(true)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[95] flex items-center justify-center px-5 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, pointerEvents: 'none' }}
      transition={{ duration: reduced ? 0.2 : 0.7 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#04120E] via-[#0B2B22] to-[#3A0A16]" />
      <div className="absolute inset-0 candle-ambient pointer-events-none" />
      <div className="absolute inset-0 vignette-soft pointer-events-none" />
      <BokehGlow count={12} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-32 opacity-85 pointer-events-none" reduced={reduced} />

      {/* Warm golden burst on unlock */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: opening ? 1 : 0, scale: opening ? 1.25 : 0.85 }}
        transition={{ duration: reduced ? 0.1 : 0.6 }}
        aria-hidden="true"
      >
        <div className="w-[125%] h-[135%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,227,175,0.85),rgba(184,29,56,0.35)_45%,transparent_72%)] blur-2xl" />
      </motion.div>

      <div className="relative w-full max-w-[420px]">
        <motion.div
          className="relative paper-card px-8 sm:px-10 py-11 text-center snow-hat"
          animate={{ scale: opening ? 0.94 : 1, opacity: opening ? 0 : 1, y: opening ? -12 : 0 }}
          transition={{ duration: reduced ? 0.1 : 0.55 }}
        >
          <LuxuryCornerFrames />
          <PineSprig className="absolute -top-9 -end-7 w-32 opacity-90 pointer-events-none" />
          <WaxSealHeart className="absolute -top-6 mx-auto start-1/2 -translate-x-1/2 !w-12 !h-12 z-20" />

          <ChristmasBells className="w-14 h-11 mx-auto mt-2 mb-3" />

          <div className="relative mx-auto mb-4 w-14 h-14 rounded-full bg-[#FFF2DC] border-2 border-[#D4A853] flex items-center justify-center text-[#8B1228] shadow-soft">
            {opening ? <Unlock className="w-6 h-6" strokeWidth={1.6} /> : <Lock className="w-6 h-6" strokeWidth={1.6} />}
          </div>

          <span className="tag-cute relative">دعوة كريسماس سرية</span>
          <h2 className="relative font-cute text-3xl sm:text-4xl text-[#8B1228] mt-5">الباب مقفولٌ قليلًا</h2>
          <p className="relative font-body text-sm text-[#6C4A52] mt-2 mb-7 leading-relaxed">
            اكتب الكلمة السرية لتدخل عالمنا الاحتفالي
          </p>

          <form onSubmit={submit} className="relative space-y-4">
            <label className="block text-start">
              <span className="font-display text-xs font-bold text-[#144437]">الكلمة السرية</span>
              <div className="mt-2 relative">
                <span className="absolute start-4 top-1/2 -translate-y-1/2 text-[#8B1228]">
                  <Heart className="w-4 h-4 fill-[#8B1228]/20" strokeWidth={1.6} />
                </span>
                <input
                  type="password"
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value)
                    setError(false)
                  }}
                  className="w-full rounded-xl bg-white border-2 border-[#D4A853]/70 py-3.5 ps-11 pe-4 text-[#221418] placeholder:text-[#B89CA2] font-display text-base focus:outline-none focus:border-[#8B1228] transition"
                  placeholder="••"
                  autoComplete="off"
                  aria-label="الكلمة السرية"
                />
              </div>
            </label>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-display text-xs font-bold text-[#8B1228]"
                  role="alert"
                >
                  ليست هذه الكلمة… فكّر في أجمل كلمة من حرفين
                </motion.p>
              )}
            </AnimatePresence>

            <button type="submit" className="btn-candy w-full focus-cute">
              <Sparkles className="w-4 h-4" strokeWidth={1.6} />
              <span>افتح الباب</span>
            </button>
          </form>

          <HeartDivider className="relative mt-6" />
          <p className="relative mt-4 font-hand text-lg text-[#144437]">{siteConfig.passwordHint}</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
