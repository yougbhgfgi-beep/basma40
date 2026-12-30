import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow, HeartDivider } from './RomanticDecor'
import { ChristmasBells, FestiveHeading, LuxuryCornerFrames, PineSprig, SnowDrift, WaxSealHeart } from './FestiveDecor'

type Props = { reduced: boolean }

export default function LetterSection({ reduced }: Props) {
  const [opened, setOpened] = useState(false)
  const [reading, setReading] = useState(false)

  const open = () => {
    setOpened(true)
    window.setTimeout(() => setReading(true), reduced ? 80 : 750)
  }
  const close = () => {
    setReading(false)
    setOpened(false)
  }

  return (
    <section
      className="relative z-10 section-pad min-h-[82vh] flex flex-col items-center justify-center overflow-hidden pb-28"
      id="letter"
      style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #F4E9D2 50%, #FFFDF8 100%)' }}
    >
      <BokehGlow count={8} />
      <PineSprig className="absolute top-10 start-[2%] w-32 sm:w-44 opacity-75 pointer-events-none" />
      <PineSprig className="absolute top-10 end-[2%] w-32 sm:w-44 opacity-75 scale-x-[-1] pointer-events-none" />

      <div className="relative text-center max-w-2xl w-full">
        <FestiveHeading eyebrow="رسالة كريسماس… من القلب" title="رسالةٌ ليك" subtitle="كلامٌ لا يُقال بصوتٍ عالٍ" />
        <div className="h-12" />

        <AnimatePresence mode="wait">
          {!reading ? (
            <motion.div key="env" className="flex flex-col items-center" exit={{ opacity: 0, scale: 0.94 }}>
              <motion.button
                onClick={open}
                whileHover={reduced ? undefined : { y: -6 }}
                whileTap={{ scale: 0.99 }}
                className="relative w-72 sm:w-96 h-48 sm:h-64 focus-cute"
                aria-label="افتح الرسالة"
              >
                <svg viewBox="0 0 480 320" className="w-full h-full drop-shadow-[0_20px_42px_rgba(7,27,22,0.28)]">
                  {/* Crimson Velvet Envelope */}
                  <rect x="20" y="20" width="440" height="280" rx="12" fill="#8B1228" stroke="#D4A853" strokeWidth="2.5" />
                  <motion.g initial={false} animate={{ y: opened ? -78 : 0 }} transition={{ duration: reduced ? 0.1 : 0.65 }}>
                    <rect x="52" y="42" width="376" height="230" rx="6" fill="#FFFDF8" stroke="#D4A853" strokeWidth="1.5" />
                    {[92, 126, 160, 194].map((y) => (
                      <line key={y} x1="92" y1={y} x2="388" y2={y} stroke="#E8D8B8" strokeWidth="1.4" />
                    ))}
                  </motion.g>
                  <polygon points="20,300 240,180 460,300" fill="#730D20" stroke="#D4A853" strokeWidth="1.2" />
                  <polygon points="20,20 240,180 20,300" fill="#8B1228" stroke="#D4A853" strokeWidth="1.2" />
                  <polygon points="460,20 240,180 460,300" fill="#8B1228" stroke="#D4A853" strokeWidth="1.2" />
                  <motion.g
                    style={{ transformOrigin: '240px 20px' }}
                    initial={false}
                    animate={{ rotateX: opened ? 175 : 0, opacity: opened ? 0.6 : 1 }}
                    transition={{ duration: reduced ? 0.1 : 0.55 }}
                  >
                    <polygon points="20,20 460,20 240,182" fill="#A11630" stroke="#F7E3AF" strokeWidth="1.8" />
                  </motion.g>
                  {/* Gold Wax Seal */}
                  <motion.g
                    style={{ transformOrigin: '240px 180px' }}
                    initial={false}
                    animate={{ scale: opened ? 0 : 1, opacity: opened ? 0 : 1 }}
                    transition={{ duration: reduced ? 0.1 : 0.35 }}
                  >
                    <circle cx="240" cy="180" r="30" fill="#D4A853" stroke="#FFFDF8" strokeWidth="2.5" />
                    <path
                      d="M240,169 C236,162 224,164 227,173 C229,179 237,183 240,188 C243,183 251,179 253,173 C256,164 244,162 240,169 Z"
                      fill="#8B1228"
                    />
                  </motion.g>
                </svg>
              </motion.button>

              <motion.p
                animate={{ opacity: opened ? 0 : 1 }}
                className="mt-6 font-display text-xs font-bold text-[#8B1228] flex items-center gap-2"
              >
                <Heart className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} /> اضغط على الظرف لتفتح الرسالة
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduced ? 0.2 : 0.55 }}
              className="relative mx-auto max-w-xl"
            >
              <button
                onClick={close}
                className="absolute -top-4 -end-3 z-20 w-9 h-9 rounded-full bg-[#FFF2DC] border-2 border-[#D4A853] text-[#8B1228] flex items-center justify-center shadow-soft hover:bg-[#F7E3AF] transition focus-cute"
                aria-label="إغلاق الرسالة"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative paper-card px-8 sm:px-14 py-12 sm:py-14 text-start snow-hat">
                <LuxuryCornerFrames />
                <ChristmasBells className="w-14 h-10 mx-auto mb-2" />
                <p className="relative font-display text-xs font-bold tracking-wide text-[#144437] text-center mb-6">
                  {siteConfig.letter.title}
                </p>
                <p className="relative font-cute text-3xl sm:text-4xl text-[#8B1228] mb-6" dir="auto">
                  {siteConfig.letter.greeting}
                </p>
                <div className="relative space-y-5">
                  {siteConfig.letter.body.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduced ? 0 : 0.25 + i * 0.25, duration: 0.55 }}
                      className="font-hand text-xl sm:text-2xl leading-[2.1] text-[#221418]"
                      dir="auto"
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>
                <WaxSealHeart className="relative mx-auto mt-10" />
                <HeartDivider className="relative mt-6" />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 0.35 + siteConfig.letter.body.length * 0.25 }}
                  className="relative mt-8 text-end"
                  dir="auto"
                >
                  <p className="font-hand text-lg text-[#144437]">{siteConfig.letter.closing}</p>
                  <p className="font-hand text-4xl text-[#8B1228] mt-1">{siteConfig.letter.signature}</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" toDark />
    </section>
  )
}
