import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Pause, Maximize2, Heart, Film, ChevronLeft, ChevronRight } from 'lucide-react'
import { siteConfig } from '../config'
import { BokehGlow } from './RomanticDecor'
import { ChristmasBells, FestiveHeading, LuxuryCornerFrames, PineGarland, SnowDrift } from './FestiveDecor'

type Props = { reduced: boolean }

export default function VideoSection({ reduced }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [mode, setMode] = useState<'idle' | 'video' | 'slideshow'>('idle')
  const [slideIdx, setSlideIdx] = useState(0)
  const [slidePaused, setSlidePaused] = useState(false)
  const photos = siteConfig.memories

  useEffect(() => {
    if (mode !== 'slideshow' || slidePaused || photos.length === 0) return
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % photos.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [mode, slidePaused, photos.length])

  const play = async () => {
    if (!ref.current) {
      setMode('slideshow')
      return
    }
    try {
      await ref.current.play()
      setMode('video')
    } catch {
      // If video.mp4 is missing or cannot play, launch the animated Memory Cinema slideshow
      setMode('slideshow')
    }
  }

  const fullscreen = () => {
    const v = ref.current
    if (!v) return
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {})
    else if ((v as any).webkitEnterFullscreen) (v as any).webkitEnterFullscreen()
  }

  return (
    <section
      className="relative z-10 section-pad flex flex-col items-center justify-center overflow-hidden pb-28"
      id="moments"
      style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #F4E9D2 55%, #FFFDF8 100%)' }}
    >
      <BokehGlow count={8} />
      <div className="relative max-w-2xl w-full text-center">
        <FestiveHeading eyebrow="لحظات كريسماسنا" title="سينما ذكرياتنا" subtitle={siteConfig.video.caption} />
        <div className="h-10" />

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0.2 : 0.6 }}
          className="relative mx-auto max-w-xl snow-hat"
        >
          <ChristmasBells className="w-16 h-12 mx-auto -mb-4 relative z-20 drop-shadow" />

          <div className="paper-card p-4 sm:p-6">
            <LuxuryCornerFrames />
            <PineGarland className="absolute -top-6 inset-x-4 w-[calc(100%-32px)] h-16 opacity-85 pointer-events-none z-20" reduced={reduced} />

            {/* Velvet & Gold Screen */}
            <div className="relative rounded-[18px] overflow-hidden bg-[#071B16] aspect-video border-2 border-[#D4A853] shadow-inner">
              <video
                ref={ref}
                src={siteConfig.video.src}
                poster={siteConfig.video.poster || undefined}
                playsInline
                controls={mode === 'video'}
                onEnded={() => setMode('idle')}
                className={`w-full h-full object-cover ${mode === 'slideshow' ? 'hidden' : ''}`}
                preload="none"
              />

              {/* Animated Winter Memory Slideshow Fallback */}
              {mode === 'slideshow' && photos.length > 0 && (
                <div className="absolute inset-0 bg-[#04120E]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slideIdx}
                      initial={{ opacity: 0, scale: reduced ? 1 : 1.06 }}
                      animate={{ opacity: 1, scale: reduced ? 1 : 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduced ? 0.2 : 0.9, ease: 'easeOut' }}
                      className="absolute inset-0"
                    >
                      <img
                        src={photos[slideIdx].src}
                        alt={photos[slideIdx].caption}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04120E]/85 via-transparent to-[#04120E]/30" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Caption & Controls */}
                  <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-3 z-10 text-start">
                    <div>
                      <p className="font-hand text-xl sm:text-2xl text-[#F7E3AF] drop-shadow" dir="auto">
                        {photos[slideIdx].caption}
                      </p>
                      <p className="font-body text-xs text-white/85" dir="auto">
                        {photos[slideIdx].note}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setSlideIdx((p) => (p - 1 + photos.length) % photos.length)}
                        className="w-8 h-8 rounded-full bg-[#071B16]/80 border border-[#D4A853]/70 text-[#F7E3AF] flex items-center justify-center hover:bg-[#8B1228] transition focus-cute"
                        aria-label="السابق"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setSlidePaused((p) => !p)}
                        className="w-8 h-8 rounded-full bg-[#8B1228] border border-[#F7E3AF] text-white flex items-center justify-center hover:scale-105 transition focus-cute"
                        aria-label={slidePaused ? 'استئناف' : 'إيقاف مؤقت'}
                      >
                        {slidePaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
                      </button>
                      <button
                        onClick={() => setSlideIdx((p) => (p + 1) % photos.length)}
                        className="w-8 h-8 rounded-full bg-[#071B16]/80 border border-[#D4A853]/70 text-[#F7E3AF] flex items-center justify-center hover:bg-[#8B1228] transition focus-cute"
                        aria-label="التالي"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <AnimatePresence>
                {mode === 'idle' && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                    style={{
                      background: siteConfig.video.poster
                        ? `linear-gradient(rgba(7,27,22,0.52), rgba(7,27,22,0.82)), url(${siteConfig.video.poster}) center/cover`
                        : 'radial-gradient(ellipse at center, #144437, #071B16)',
                    }}
                  >
                    <Heart className="w-8 h-8 fill-[#D42A45]/75 text-[#F7E3AF] mb-3 animate-heartbeat" strokeWidth={1.3} />
                    <p className="font-cute text-3xl sm:text-4xl text-[#FFFDF8]">قبل ما تشوف…</p>
                    <p className="font-hand text-xl text-[#F7E3AF] max-w-sm mt-2 mb-7">
                      كل لحظة معاك تستاهل تتشاف مليون مرة
                    </p>
                    <button onClick={play} className="btn-candy focus-cute" aria-label="تشغيل العرض">
                      <Play className="w-4 h-4 fill-current" />
                      <span>شغّل لحظاتنا</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {mode === 'video' && (
                <button
                  onClick={fullscreen}
                  className="absolute top-3 end-3 z-10 w-9 h-9 rounded-full bg-[#071B16]/80 border border-[#D4A853] text-[#F7E3AF] flex items-center justify-center hover:bg-[#8B1228] focus-cute"
                  aria-label="ملء الشاشة"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative mt-4 flex items-center justify-between px-3">
              <div className="flex items-center gap-2 text-[#144437]">
                <Film className="w-4 h-4 text-[#8B1228]" strokeWidth={1.6} />
                <span className="font-display text-xs font-bold">سينما حكايتنا</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#D4A853] border border-[#FFFDF8] shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#8B1228] border border-[#FFFDF8] shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#144437] border border-[#FFFDF8] shadow-sm" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" toDark />
    </section>
  )
}
