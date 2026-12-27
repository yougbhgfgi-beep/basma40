import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Maximize2, Heart, Tv } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow } from './RomanticDecor'
import { FestiveHeading, PineGarland } from './FestiveDecor'

type Props = { reduced: boolean }

export default function VideoSection({ reduced }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  const play = async () => {
    if (!ref.current) return
    try { await ref.current.play(); setPlaying(true); setError(false) }
    catch { setError(true) }
  }
  const fullscreen = () => {
    const v = ref.current
    if (!v) return
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {})
    else if ((v as any).webkitEnterFullscreen) (v as any).webkitEnterFullscreen()
  }

  return (
    <section className="relative z-10 section-pad flex flex-col items-center justify-center overflow-hidden" id="moments"
      style={{ background: 'linear-gradient(180deg, #FFFBF9, #FBE4EB 55%, #FFFBF9)' }}>
      <BokehGlow count={6} />
      <div className="relative max-w-2xl w-full text-center">
        <FestiveHeading eyebrow="لحظات كريسماسنا" title="فيديوهاتنا الحلوة" subtitle={siteConfig.video.caption} />
        <div className="h-10" />

        <motion.div initial={{ opacity: 0, y: reduced ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduced ? 0.2 : 0.7 }}
          className="relative mx-auto max-w-xl snow-hat">
          {/* TV antennas */}
          <svg viewBox="0 0 260 90" className="absolute -top-14 start-1/2 -translate-x-1/2 w-36 h-24 pointer-events-none" aria-hidden="true">
            <path d="M130,85 L55,15 M130,85 L205,15" stroke="#D8B076" strokeWidth="3" strokeLinecap="round" />
            <circle cx="55" cy="15" r="5" fill="#DF97AD" />
            <circle cx="205" cy="15" r="5" fill="#DF97AD" />
          </svg>

          <div className="relative rounded-[30px] p-4 sm:p-6"
            style={{ background: 'linear-gradient(145deg, #FFFBF9, #FBE4EB 60%, #F3D3DC)',
              border: '1px solid #ECC5D0', boxShadow: '0 2px 6px rgba(66,52,68,0.04), 0 20px 44px rgba(66,52,68,0.1)' }}>
            <div className="absolute inset-2 rounded-[24px] border border-[#D8B076]/35 pointer-events-none" />
            <PineGarland className="absolute -top-8 inset-x-4 w-[calc(100%-32px)] h-14 opacity-70 pointer-events-none" reduced={reduced} />

            <div className="relative rounded-[18px] overflow-hidden bg-[#2C1624] aspect-video border-4 border-[#FFFBF9]">
              <video ref={ref} src={siteConfig.video.src} poster={siteConfig.video.poster || undefined}
                playsInline controls={playing} onEnded={() => setPlaying(false)} onError={() => setError(true)}
                className="w-full h-full object-cover" preload="none" />

              <AnimatePresence>
                {!playing && (
                  <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                    style={{ background: siteConfig.video.poster
                      ? 'linear-gradient(rgba(51,40,58,0.42), rgba(51,40,58,0.72)), url(' + siteConfig.video.poster + ') center/cover'
                      : 'radial-gradient(ellipse at center, #6B304A, #2C1624)' }}>
                    <Heart className="w-7 h-7 text-[#FBE4EB] mb-3 animate-heartbeat" strokeWidth={1.2} />
                    <p className="font-cute text-3xl sm:text-4xl text-[#FFFBF9]">قبل ما تشوف…</p>
                    <p className="font-hand text-xl text-[#F6E3C2] max-w-sm mt-2 mb-7">
                      كل لحظة معاك تستاهل تتشاف مليون مرة
                    </p>
                    <button onClick={play} className="btn-candy focus-cute" aria-label="تشغيل الفيديو">
                      <Play className="w-4 h-4 fill-current" />
                      <span>شغّل لحظاتنا</span>
                    </button>
                    {error && (
                      <p className="mt-4 font-display text-[11px] text-[#F6E3C2]">
                        حطّي الفيديو في <code>public/media/video.mp4</code> عشان يشتغل
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {playing && (
                <button onClick={fullscreen} className="absolute top-3 end-3 z-10 w-9 h-9 rounded-full bg-[#2C1624]/75 text-white flex items-center justify-center hover:bg-[#2C1624] focus-cute" aria-label="ملء الشاشة">
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative mt-4 flex items-center justify-between px-3">
              <div className="flex items-center gap-2 text-[#8A5C70]">
                <Tv className="w-4 h-4" strokeWidth={1.5} />
                <span className="font-display text-[11px]">قناة حكايتنا</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#D8B076] border border-[#FFFBF9]" />
                <div className="w-5 h-5 rounded-full bg-[#C97A93] border border-[#FFFBF9]" />
              </div>
            </div>
          </div>

          <div className="flex justify-between px-16">
            <div className="w-3 h-4 rounded-b bg-[#C97A93]/70" />
            <div className="w-3 h-4 rounded-b bg-[#C97A93]/70" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
