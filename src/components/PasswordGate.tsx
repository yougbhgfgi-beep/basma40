import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Lock, Unlock, Sparkles } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, RoseFlourish } from './RomanticDecor'
import { PineSprig, WaxSealHeart } from './FestiveDecor'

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
      window.setTimeout(() => onUnlock(), reduced ? 180 : 850)
    } else setError(true)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[95] flex items-center justify-center px-5 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, pointerEvents: 'none' }}
      transition={{ duration: reduced ? 0.2 : 0.8 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1624] via-[#6B304A] to-[#D98CA3]" />
      <div className="absolute inset-0 vignette-soft pointer-events-none" />
      <BokehGlow count={8} />
      <RoseFlourish className="absolute top-[5%] start-[6%] w-36 sm:w-48 text-[#F6E3C2]/35 pointer-events-none" />

      {/* Soft glow */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ opacity: opening ? 1 : 0, scale: opening ? 1.25 : 0.85 }}
        transition={{ duration: reduced ? 0.1 : 0.7 }}
        aria-hidden="true"
      >
        <div className="w-[125%] h-[135%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(243,226,200,0.85),rgba(217,167,176,0.35)_45%,transparent_72%)] blur-2xl" />
      </motion.div>

      <div className="relative w-full max-w-[400px]">
        <motion.div
          className="relative paper-card px-8 sm:px-10 py-10 text-center"
          animate={{ scale: opening ? 0.94 : 1, opacity: opening ? 0 : 1, y: opening ? -12 : 0 }}
          transition={{ duration: reduced ? 0.1 : 0.6 }}
        >
          {/* Gold hairline frame */}
          <div className="absolute inset-3 rounded-[18px] border border-[#F0D9B5]/75 pointer-events-none" />
          <PineSprig className="absolute -top-8 -end-6 w-28 opacity-80 pointer-events-none" />
          <WaxSealHeart className="absolute -top-5 mx-auto start-1/2 -translate-x-1/2 !w-10 !h-10" />

          <div className="relative mx-auto mb-5 w-14 h-14 rounded-full bg-[#FBE4EB] border border-[#ECC5D0] flex items-center justify-center text-[#A63E5D]">
            {opening ? <Unlock className="w-6 h-6" strokeWidth={1.5} /> : <Lock className="w-6 h-6" strokeWidth={1.5} />}
          </div>

          <span className="tag-cute relative">رسالةٌ سريةٌ ليك</span>
          <h2 className="relative font-cute text-3xl sm:text-4xl text-[#4A2436] mt-4">الباب مقفولٌ قليلًا</h2>
          <p className="relative font-body text-sm text-[#8A5C70] mt-2 mb-7 leading-relaxed">
            اكتب الكلمة السرية لتدخل عالمنا الصغير
          </p>

          <form onSubmit={submit} className="relative space-y-4">
            <label className="block text-start">
              <span className="font-display text-xs font-medium text-[#8A5C70]">الكلمة السرية</span>
              <div className="mt-2 relative">
                <span className="absolute start-4 top-1/2 -translate-y-1/2 text-[#C97A93]">
                  <Heart className="w-4 h-4" strokeWidth={1.5} />
                </span>
                <input
                  type="password"
                  value={value}
                  onChange={(e) => { setValue(e.target.value); setError(false) }}
                  className="w-full rounded-xl bg-[#FFF8F6] border border-[#F0CED8] py-3.5 ps-11 pe-4 text-[#4A2436] placeholder:text-[#D0AAB8] font-display text-base focus:outline-none focus:border-[#C97A93] transition"
                  placeholder="•••"
                  autoComplete="off"
                  aria-label="الكلمة السرية"
                />
              </div>
            </label>

            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="font-display text-xs text-[#A63E5D]" role="alert">
                  ليست هذه الكلمة… فكّر في أجمل ما في الدنيا
                </motion.p>
              )}
            </AnimatePresence>

            <button type="submit" className="btn-candy w-full focus-cute">
              <Sparkles className="w-4 h-4" strokeWidth={1.5} />
              <span>افتح الباب</span>
            </button>
          </form>

          <HeartDivider className="relative mt-6" />
          <p className="relative mt-4 font-hand text-lg text-[#A63E5D]">{siteConfig.passwordHint}</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
