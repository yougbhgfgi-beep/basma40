import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, ChevronLeft, X, Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow } from './RomanticDecor'
import { FestiveHeading, PineGarland, SnowDrift, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }
const TILTS = [-2, 1.5, -1, 2, -1.5, 1]

export default function MemoriesGallery({ reduced }: Props) {
  const photos = siteConfig.memories
  const [index, setIndex] = useState<number | null>(null)
  const [note, setNote] = useState(false)

  const showNote = useCallback(() => {
    setNote(true)
    window.setTimeout(() => setNote(false), reduced ? 350 : 1300)
  }, [reduced])

  const go = useCallback(
    (dir: number) => {
      setIndex((prev) => {
        if (prev === null) return prev
        const next = (prev + dir + photos.length) % photos.length
        if (next !== prev) showNote()
        return next
      })
    },
    [photos.length, showNote],
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowLeft') go(1)
      if (e.key === 'ArrowRight') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go])

  return (
    <section
      className="relative z-10 section-pad pb-28 overflow-hidden"
      id="memories"
      style={{ background: 'linear-gradient(180deg, #071B16 0%, #0E352B 50%, #071B16 100%)' }}
    >
      <div className="absolute inset-0 candle-ambient pointer-events-none" />
      <BokehGlow count={12} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-28 opacity-90 pointer-events-none" reduced={reduced} />

      <div className="relative max-w-6xl mx-auto text-center">
        <WaxSealHeart className="mx-auto mb-4" />
        <FestiveHeading eyebrow="ألبوم ذكريات كريسماسنا" title="صورٌ من حكايتنا" subtitle="كل إطار يحمل لحظةً لا تُنسى" light />
        <div className="h-12" />

        <div className="flex flex-wrap justify-center items-start gap-x-8 gap-y-12">
          {photos.map((p, i) => (
            <motion.button
              key={p.src + i}
              initial={{ opacity: 0, y: reduced ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: reduced ? 0.2 : 0.45, delay: (i % 3) * 0.06 }}
              onClick={() => setIndex(i)}
              className="polaroid-cute relative block w-[215px] sm:w-[240px] focus-cute"
              style={{ transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
              aria-label={`افتح ذكرى: ${p.caption}`}
            >
              {/* Decorative Holly & Gold Pin at top of Polaroid */}
              <div
                className="absolute -top-3 start-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#8B1228] border-2 border-[#F7E3AF] shadow flex items-center justify-center z-10"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-[#F7E3AF]" />
              </div>
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#F4E9D2] rounded-[5px] border border-[#D4A853]/40">
                <img src={p.src} alt={p.caption} loading="eager" decoding="async" className="w-full h-full object-cover" />
              </div>
              <p className="font-hand text-lg text-[#8B1228] mt-3 px-1 text-center leading-tight" dir="auto">
                {p.caption}
              </p>
            </motion.button>
          ))}
        </div>
        <p className="mt-14 font-display text-xs font-bold text-[#F7E3AF]">اضغط على أي صورة لعرضها كبيرة ✨</p>
      </div>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" />

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center px-4 py-8 bg-[#04120E]/92 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
          >
            <button
              onClick={() => setIndex(null)}
              className="absolute top-5 start-5 z-20 w-10 h-10 rounded-full bg-[#FFFDF8] border border-[#D4A853] text-[#8B1228] flex items-center justify-center shadow-soft hover:scale-105 transition focus-cute"
              aria-label="إغلاق الألبوم"
            >
              <X className="w-5 h-5" />
            </button>

            <AnimatePresence>
              {note && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-8 start-1/2 -translate-x-1/2 font-hand text-xl text-[#F7E3AF] whitespace-nowrap"
                >
                  ذكرى تانية حلوة…
                </motion.p>
              )}
            </AnimatePresence>

            <button
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="absolute end-2 sm:end-6 z-20 w-10 h-10 rounded-full bg-[#FFFDF8] border border-[#D4A853] text-[#8B1228] flex items-center justify-center shadow-soft hover:scale-105 transition focus-cute"
              aria-label="الصورة السابقة"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="absolute start-2 sm:start-6 z-20 w-10 h-10 rounded-full bg-[#FFFDF8] border border-[#D4A853] text-[#8B1228] flex items-center justify-center shadow-soft hover:scale-105 transition focus-cute"
              aria-label="الصورة التالية"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative max-w-xl w-full" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: reduced ? 0 : 36, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: reduced ? 0 : -36, scale: 0.98 }}
                  transition={{ duration: reduced ? 0.1 : 0.3 }}
                  drag={reduced ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60 || info.velocity.x < -300) go(1)
                    else if (info.offset.x > 60 || info.velocity.x > 300) go(-1)
                  }}
                  className="polaroid-cute relative mx-auto cursor-grab active:cursor-grabbing"
                >
                  <div className="w-full max-h-[64vh] overflow-hidden bg-[#071B16] rounded-[6px] flex items-center justify-center">
                    <img src={photos[index].src} alt={photos[index].caption} className="w-full max-h-[64vh] object-contain" />
                  </div>
                  <p className="font-hand text-2xl text-[#8B1228] mt-3 text-center" dir="auto">
                    {photos[index].caption}
                  </p>
                  <p className="font-body text-sm text-[#144437] mt-1 text-center px-4" dir="auto">
                    {photos[index].note}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center items-center gap-2 mt-5 text-white">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (i !== index) {
                        showNote()
                        setIndex(i)
                      }
                    }}
                    className={`h-1.5 rounded-full transition-all focus-cute ${i === index ? 'w-6 bg-[#F7E3AF]' : 'w-1.5 bg-white/35'}`}
                    aria-label={`ذكرى ${i + 1}`}
                  />
                ))}
                <span className="ms-3 font-display text-xs text-[#F7E3AF] flex items-center gap-1">
                  <Heart className="w-3 h-3 fill-current" strokeWidth={1} /> {index + 1} / {photos.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
