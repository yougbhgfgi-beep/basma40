import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider, RoseFlourish } from './RomanticDecor'
import { FestiveHeading, PineSprig, SnowDrift, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

export default function LetterSection({ reduced }: Props) {
  const [opened, setOpened] = useState(false)
  const [reading, setReading] = useState(false)

  const open = () => { setOpened(true); window.setTimeout(() => setReading(true), reduced ? 80 : 850) }
  const close = () => { setReading(false); setOpened(false) }

  return (
    <section className="relative z-10 section-pad min-h-[80vh] flex flex-col items-center justify-center overflow-hidden" id="letter"
      style={{ background: 'linear-gradient(180deg, #FFF8F6, #FBE4EB 50%, #FFF8F6)' }}>
      <BokehGlow count={8} />
      <PineSprig className="absolute top-8 start-[2%] w-28 sm:w-40 opacity-50 pointer-events-none" />
      <div className="relative text-center max-w-2xl w-full">
        <FestiveHeading eyebrow="رسالة كريسماس… من القلب" title="رسالةٌ ليك" subtitle="كلامٌ لا يُقال بصوتٍ عالٍ" />
        <div className="h-12" />

        <AnimatePresence mode="wait">
          {!reading ? (
            <motion.div key="env" className="flex flex-col items-center" exit={{ opacity: 0, scale: 0.94 }}>
              <motion.button onClick={open} whileHover={reduced ? undefined : { y: -5 }}
                whileTap={{ scale: 0.99 }} className="relative w-72 sm:w-96 h-48 sm:h-64 focus-cute"
                aria-label="افتح الرسالة">
                <svg viewBox="0 0 480 320" className="w-full h-full drop-shadow-[0_16px_34px_rgba(66,52,68,0.16)]">
                  <rect x="20" y="20" width="440" height="280" rx="8" fill="#FBE4EB" stroke="#ECC5D0" strokeWidth="1.5" />
                  {/* Stationery peeking */}
                  <motion.g initial={false} animate={{ y: opened ? -75 : 0 }} transition={{ duration: reduced ? 0.1 : 0.7 }}>
                    <rect x="52" y="42" width="376" height="230" rx="4" fill="#FFFBF9" stroke="#F0CED8" strokeWidth="1" />
                    {[92, 126, 160, 194].map((y) => <line key={y} x1="92" y1={y} x2="388" y2={y} stroke="#F0E1E4" strokeWidth="1" />)}
                  </motion.g>
                  <polygon points="20,300 240,180 460,300" fill="#F3D3DC" stroke="#FFFBF9" strokeWidth="1" />
                  <polygon points="20,20 240,180 20,300" fill="#FBE4EB" stroke="#FFFBF9" strokeWidth="1" />
                  <polygon points="460,20 240,180 460,300" fill="#FBE4EB" stroke="#FFFBF9" strokeWidth="1" />
                  <motion.g style={{ transformOrigin: '240px 20px' }} initial={false}
                    animate={{ rotateX: opened ? 175 : 0, opacity: opened ? 0.6 : 1 }}
                    transition={{ duration: reduced ? 0.1 : 0.6 }}>
                    <polygon points="20,20 460,20 240,182" fill="#F7D8E1" stroke="#FFFBF9" strokeWidth="1.5" />
                  </motion.g>
                  {/* Gold wax seal */}
                  <motion.g style={{ transformOrigin: '240px 180px' }} initial={false}
                    animate={{ scale: opened ? 0 : 1, opacity: opened ? 0 : 1 }}
                    transition={{ duration: reduced ? 0.1 : 0.4 }}>
                    <circle cx="240" cy="180" r="28" fill="#D8B076" stroke="#F6E3C2" strokeWidth="2" />
                    <path d="M240,169 C236,162 224,164 227,173 C229,179 237,183 240,188 C243,183 251,179 253,173 C256,164 244,162 240,169 Z" fill="#FFFBF9" />
                  </motion.g>
                </svg>
              </motion.button>

              <motion.p animate={{ opacity: opened ? 0 : 1 }} className="mt-6 font-display text-xs text-[#A63E5D] flex items-center gap-2">
                <Heart className="w-3.5 h-3.5" strokeWidth={1.5} /> اضغط لتفتح الرسالة
              </motion.p>
            </motion.div>
          ) : (
            <motion.div key="letter" initial={{ opacity: 0, y: 28, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduced ? 0.2 : 0.6 }} className="relative mx-auto max-w-xl">
              <button onClick={close} className="absolute -top-4 -end-3 z-10 w-9 h-9 rounded-full bg-[#FBE4EB] border border-[#ECC5D0] text-[#A63E5D] flex items-center justify-center shadow-soft hover:bg-[#F3D3DC] transition focus-cute" aria-label="إغلاق الرسالة">
                <X className="w-4 h-4" />
              </button>
              <div className="relative bg-[#FFFBF9] rounded-[22px] px-8 sm:px-14 py-11 sm:py-14 text-start snow-hat border border-[#F0CED8] shadow-card">
                <div className="absolute inset-3 rounded-[14px] border border-[#F0D9B5]/70 pointer-events-none" />
                <RoseFlourish className="absolute -top-6 -end-10 w-28 text-[#A63E5D]/25 pointer-events-none" />
                <p className="relative font-display text-[11px] tracking-wide text-[#D8B076] text-center mb-7">{siteConfig.letter.title}</p>
                <p className="relative font-cute text-3xl sm:text-4xl text-[#A63E5D] mb-6" dir="auto">{siteConfig.letter.greeting}</p>
                <div className="relative space-y-5">
                  {siteConfig.letter.body.map((para, i) => (
                    <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduced ? 0 : 0.35 + i * 0.3, duration: 0.6 }}
                      className="font-hand text-xl sm:text-2xl leading-[2.1] text-[#6B3E52]" dir="auto">{para}</motion.p>
                  ))}
                </div>
                <WaxSealHeart className="relative mx-auto mt-10" />
                <HeartDivider className="relative mt-6" />
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 0.35 + siteConfig.letter.body.length * 0.3 }}
                  className="relative mt-8 text-end" dir="auto">
                  <p className="font-hand text-lg text-[#8A5C70]">{siteConfig.letter.closing}</p>
                  <p className="font-hand text-4xl text-[#A63E5D] mt-1">{siteConfig.letter.signature}</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <SnowDrift className="absolute bottom-0 inset-x-0" />
    </section>
  )
}
