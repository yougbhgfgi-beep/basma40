import { motion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX, Music2, Heart } from 'lucide-react'
import { siteConfig } from '../config'
import { useAudio } from '../hooks/useAudio'
import { BokehGlow, RoseFlourish } from './RomanticDecor'
import { FestiveHeading, PineSprig } from './FestiveDecor'

type Props = { reduced: boolean }

export default function CassettePlayer({ reduced }: Props) {
  const { playing, toggle, volume, setVolume, progress, error } = useAudio(siteConfig.music.src)

  return (
    <section className="relative z-10 section-pad min-h-[78vh] flex flex-col items-center justify-center overflow-hidden" id="our-song"
      style={{ background: 'linear-gradient(180deg, #FBE4EB, #FFF8F6 55%, #FBE4EB)' }}>
      <BokehGlow count={6} />
      <RoseFlourish className="absolute bottom-6 end-[2%] w-36 text-[#A63E5D]/15 pointer-events-none" />
      <div className="relative text-center max-w-xl w-full">
        <FestiveHeading eyebrow="لحن كريسماس… لنا وحدنا" title="أغنيتنا" subtitle="اضغط لتشتغل… ولا تبدأ إلا بإذنك" />
        <div className="h-10" />

        <motion.div initial={{ opacity: 0, y: reduced ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduced ? 0.2 : 0.7 }}
          className="relative mx-auto max-w-[410px] snow-hat">
          <div className="relative rounded-[20px] px-5 sm:px-7 pt-6 pb-5"
            style={{ background: 'linear-gradient(145deg, #FFFBF9 0%, #FBE4EB 60%, #F0D9B5 100%)',
              border: '1px solid #ECC5D0', boxShadow: '0 2px 6px rgba(66,52,68,0.04), 0 20px 44px rgba(66,52,68,0.1)' }}>
            <div className="absolute inset-2 rounded-[14px] border border-[#D8B076]/35 pointer-events-none" />
            <PineSprig className="absolute -top-8 -end-4 w-28 opacity-75 pointer-events-none" />

            {/* Label */}
            <div className="relative rounded-lg bg-[#FFFBF9]/90 border border-[#F0CED8] px-4 py-3 mb-5">
              <div className="flex items-center justify-between font-display text-[10px] text-[#A63E5D]">
                <span>الوجه أ</span>
                <span className="font-cute text-base text-[#A63E5D]">حكايتنا ♥</span>
                <span>٩٠ دقيقة</span>
              </div>
              <div className="doodle-divider my-2" />
              <p className="font-cute text-lg text-[#4A2436] truncate" dir="auto">{siteConfig.music.title}</p>
              <p className="font-body text-[11px] text-[#8A5C70] truncate">{siteConfig.music.artist}</p>
            </div>

            {/* Reels window */}
            <div className="relative rounded-xl bg-[#4A2436] border border-[#D8B076]/40 px-4 py-5 flex items-center justify-around">
              {[0, 1].map((idx) => (
                <div key={idx} className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FFF8F6] border-2 border-[#D8B076] flex items-center justify-center">
                  <motion.div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[5px] border-[#4A2436] flex items-center justify-center"
                    style={{ background: 'conic-gradient(from 0deg, #4A2436 0deg 32deg, transparent 32deg 120deg, #4A2436 120deg 152deg, transparent 152deg 240deg, #4A2436 240deg 272deg, transparent 272deg 360deg)' }}
                    animate={playing && !reduced ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 3.2, ease: 'linear', repeat: playing ? Infinity : 0 }}>
                    <div className="w-5 h-5 rounded-full bg-[#DF97AD] border border-[#FFFBF9]" />
                  </motion.div>
                </div>
              ))}
              <div className="absolute inset-y-1/2 right-[36%] left-[36%] h-6 -translate-y-1/2 bg-[#2C1624] rounded border border-[#D8B076]/40 flex items-center justify-center">
                <span className="font-display text-[9px] text-[#F0D9B5]">شريطنا</span>
              </div>
            </div>

            {/* Controls */}
            <div className="relative mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button onClick={toggle}
                  className="w-11 h-11 rounded-full bg-[#A63E5D] text-white flex items-center justify-center shadow-glow hover:scale-105 transition-transform focus-cute"
                  aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}>
                  {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                </button>
                <div>
                  <p className="font-display text-xs text-[#8A5C70]">{playing ? 'تشتغل دلوقتي' : 'اضغط للتشغيل'}</p>
                  <div className="w-20 h-[3px] rounded-full bg-[#ECC5D0] overflow-hidden mt-1.5">
                    <div className="h-full bg-[#A63E5D] rounded-full" style={{ width: `${progress * 100}%` }} />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[#8A5C70]">
                <button onClick={() => setVolume(volume > 0 ? 0 : 0.8)} className="w-8 h-8 rounded-full hover:bg-white/60 flex items-center justify-center focus-cute" aria-label="الصوت">
                  {volume > 0 ? <Volume2 className="w-4 h-4" strokeWidth={1.5} /> : <VolumeX className="w-4 h-4" strokeWidth={1.5} />}
                </button>
                <input type="range" min={0} max={1} step={0.01} value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))} className="w-16 accent-[#A63E5D] cursor-pointer" aria-label="مستوى الصوت" />
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mt-6 font-body text-xs text-[#8A5C70] flex items-center justify-center gap-2">
          <Music2 className="w-3.5 h-3.5 text-[#A63E5D]" strokeWidth={1.5} /> الصوت لا يبدأ إلا عند الضغط ♥
        </p>
        {error && <p className="mt-2 font-display text-xs text-[#A63E5D]">حطّي أغنيتك في <code>public/media/</code> وعدّلي <code>src/config.ts</code></p>}
        <Heart className="w-3.5 h-3.5 fill-[#DF97AD] text-[#DF97AD] mx-auto mt-4" strokeWidth={1} />
      </div>
    </section>
  )
}
