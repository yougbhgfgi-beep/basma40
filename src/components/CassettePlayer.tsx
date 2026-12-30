import { motion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX, Music2, Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { useAudio } from '../hooks/useAudio'
import { BokehGlow } from './RomanticDecor'
import { FestiveHeading, LuxuryCornerFrames, PineGarland, PineSprig, SnowDrift } from './FestiveDecor'

type Props = { reduced: boolean }

export default function CassettePlayer({ reduced }: Props) {
  const { playing, toggle, volume, setVolume, progress, error } = useAudio(siteConfig.music.src)

  return (
    <section
      className="relative z-10 section-pad min-h-[78vh] flex flex-col items-center justify-center overflow-hidden pb-28"
      id="our-song"
      style={{ background: 'linear-gradient(180deg, #071B16 0%, #0E352B 55%, #164A3B 100%)' }}
    >
      <div className="absolute inset-0 candle-ambient pointer-events-none" />
      <BokehGlow count={10} />
      <PineGarland className="absolute top-0 inset-x-0 w-full h-24 sm:h-28 opacity-85 pointer-events-none" reduced={reduced} />

      <div className="relative text-center max-w-xl w-full">
        <FestiveHeading eyebrow="لحن كريسماس… لنا وحدنا" title="أغنيتنا" subtitle="اضغط لتشتغل… ولا تبدأ إلا بإذنك" light />
        <div className="h-10" />

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0.2 : 0.6 }}
          className="relative mx-auto max-w-[430px] snow-hat"
        >
          <div className="paper-card px-6 sm:px-8 pt-7 pb-6">
            <LuxuryCornerFrames />
            <PineSprig className="absolute -top-9 -end-5 w-28 opacity-85 pointer-events-none" />

            {/* Gold Label */}
            <div className="relative rounded-xl bg-white/95 border border-[#D4A853] px-4 py-3 mb-5 shadow-soft">
              <div className="flex items-center justify-between font-display text-[11px] font-bold text-[#144437]">
                <span>الوجه أ</span>
                <span className="font-cute text-lg text-[#8B1228]">حكايتنا ♥</span>
                <span>٩٠ دقيقة</span>
              </div>
              <div className="doodle-divider my-2" />
              <p className="font-cute text-xl text-[#221418] truncate" dir="auto">
                {siteConfig.music.title}
              </p>
              <p className="font-body text-xs text-[#6C4A52] truncate">{siteConfig.music.artist}</p>
            </div>

            {/* Reels window */}
            <div className="relative rounded-2xl bg-[#071B16] border-2 border-[#D4A853] px-4 py-5 flex items-center justify-around shadow-inner">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FFFDF8] border-2 border-[#D4A853] flex items-center justify-center"
                >
                  <motion.div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[5px] border-[#8B1228] flex items-center justify-center"
                    style={{
                      background:
                        'conic-gradient(from 0deg, #8B1228 0deg 32deg, transparent 32deg 120deg, #8B1228 120deg 152deg, transparent 152deg 240deg, #8B1228 240deg 272deg, transparent 272deg 360deg)',
                    }}
                    animate={playing && !reduced ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 3, ease: 'linear', repeat: playing ? Infinity : 0 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-[#D4A853] border border-[#FFFDF8]" />
                  </motion.div>
                </div>
              ))}
              <div className="absolute inset-y-1/2 right-[35%] left-[35%] h-7 -translate-y-1/2 bg-[#8B1228] rounded border border-[#F7E3AF]/70 flex items-center justify-center shadow">
                <span className="font-display text-[10px] font-bold text-[#F7E3AF]">شريطنا الملكي</span>
              </div>
            </div>

            {/* Controls */}
            <div className="relative mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggle}
                  className="w-12 h-12 rounded-full bg-gradient-to-b from-[#C9203D] to-[#8B1228] border border-[#F7E3AF] text-white flex items-center justify-center shadow-crimsonGlow hover:scale-105 transition-transform focus-cute"
                  aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
                >
                  {playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>
                <div className="text-start">
                  <p className="font-display text-xs font-bold text-[#144437]">
                    {playing ? 'تشتغل دلوقتي ♫' : 'اضغط للتشغيل'}
                  </p>
                  <div className="w-24 h-1.5 rounded-full bg-[#E8D8B8] overflow-hidden mt-1.5">
                    <div className="h-full bg-[#8B1228] rounded-full" style={{ width: `${progress * 100}%` }} />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[#144437]">
                <button
                  onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
                  className="w-8 h-8 rounded-full hover:bg-[#FFF2DC] flex items-center justify-center focus-cute"
                  aria-label="الصوت"
                >
                  {volume > 0 ? <Volume2 className="w-4 h-4" strokeWidth={1.6} /> : <VolumeX className="w-4 h-4" strokeWidth={1.6} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-16 accent-[#8B1228] cursor-pointer"
                  aria-label="مستوى الصوت"
                />
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mt-6 font-body text-xs text-[#F7E3AF] flex items-center justify-center gap-2">
          <Music2 className="w-3.5 h-3.5" strokeWidth={1.5} /> الصوت لا يبدأ إلا عند الضغط ♥
        </p>
        {error && (
          <p className="mt-2 font-display text-xs text-[#FF8FA3]">
            حطّي أغنيتك في <code>public/media/</code> وعدّلي <code>src/config.ts</code>
          </p>
        )}
        <Heart className="w-4 h-4 fill-[#D42A45] text-[#F7E3AF] mx-auto mt-4" strokeWidth={1.2} />
      </div>

      <SnowDrift className="absolute bottom-0 inset-x-0 z-10" />
    </section>
  )
}
