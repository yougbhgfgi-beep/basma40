import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { siteConfig } from '../config'
import { WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

/** لمسة شخصية لطيفة: قلب صغير يهمس ملاحظة حب كل مرة تضغط عليه */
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
            className="relative w-60 sm:w-64 paper-card px-5 py-4 text-start"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 end-2 w-7 h-7 rounded-full bg-[#FBE4EB] text-[#A63E5D] flex items-center justify-center hover:bg-[#F3D3DC] transition focus-cute"
              aria-label="إغلاق الملاحظة"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <WaxSealHeart className="!w-8 !h-8 mb-3" />
            <p className="font-hand text-lg leading-relaxed text-[#A63E5D]" dir="auto">
              {siteConfig.cuteNotes[i]}
            </p>
            <button
              onClick={next}
              className="mt-2 font-display text-[11px] text-[#A63E5D] underline decoration-[#F0D9B5] underline-offset-4 hover:text-[#4A2436] transition focus-cute"
            >
              ملاحظة تانية
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-12 h-12 rounded-full bg-[#C97A93] border border-[#FFFBF9] shadow-glow flex items-center justify-center text-[#FFFBF9] focus-cute hover:scale-105 active:scale-95 transition-transform"
        aria-label="ملاحظة حب صغيرة"
        title="اضغط على القلب"
      >
        <motion.span
          animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex"
        >
          <Heart className="w-5 h-5 fill-current" strokeWidth={1.2} />
        </motion.span>
      </button>
    </div>
  )
}
