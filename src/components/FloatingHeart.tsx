import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { siteConfig } from '../config'
import { LuxuryCornerFrames, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

export default function FloatingHeart({ reduced }: Props) {
  const [open, setOpen] = useState(false)
  const [i, setI] = useState(0)

  const next = () => setI((prev) => (prev + 1) % siteConfig.cuteNotes.length)

  return (
    <div className="fixed bottom-5 left-5 z-[75] flex flex-col items-start gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: reduced ? 0.1 : 0.25 }}
            className="relative w-64 sm:w-72 paper-card px-6 py-5 text-start"
          >
            <LuxuryCornerFrames />
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 end-3 z-20 w-7 h-7 rounded-full bg-[#FFF2DC] border border-[#D4A853] text-[#8B1228] flex items-center justify-center hover:bg-[#F7E3AF] transition focus-cute"
              aria-label="إغلاق الملاحظة"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <WaxSealHeart className="!w-8 !h-8 mb-3" />
            <p className="font-hand text-lg leading-relaxed text-[#8B1228]" dir="auto">
              {siteConfig.cuteNotes[i]}
            </p>
            <button
              onClick={next}
              className="mt-3 font-display text-xs font-bold text-[#144437] underline decoration-[#D4A853] underline-offset-4 hover:text-[#8B1228] transition focus-cute"
            >
              ملاحظة تانية ✨
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-13 h-13 p-3.5 rounded-full bg-gradient-to-b from-[#C9203D] to-[#8B1228] border-2 border-[#F7E3AF] shadow-crimsonGlow flex items-center justify-center text-[#FFFDF8] focus-cute hover:scale-105 active:scale-95 transition-transform"
        aria-label="ملاحظة حب صغيرة"
        title="اضغط على القلب"
      >
        <motion.span
          animate={reduced ? undefined : { scale: [1, 1.14, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex"
        >
          <Heart className="w-5 h-5 fill-current" strokeWidth={1.2} />
        </motion.span>
      </button>
    </div>
  )
}
