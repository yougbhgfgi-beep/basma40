import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from './config'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import SnowSystem from './components/SnowSystem'
import LoadingScreen from './components/LoadingScreen'
import PasswordGate from './components/PasswordGate'
import ChristmasTree from './components/ChristmasTree'
import EnterWorld from './components/EnterWorld'
import NamesSection from './components/NamesSection'
import CounterSection from './components/CounterSection'
import NewYearCountdown from './components/NewYearCountdown'
import LetterSection from './components/LetterSection'
import CassettePlayer from './components/CassettePlayer'
import MemoriesGallery from './components/MemoriesGallery'
import FootprintsTransition from './components/FootprintsTransition'
import VideoSection from './components/VideoSection'
import FinalGift from './components/FinalGift'
import FloatingHeart from './components/FloatingHeart'
import { ExternalLink, Sparkles } from 'lucide-react'
import { HeartDivider } from './components/RomanticDecor'
import { ChristmasBells, PineGarland, WaxSealHeart } from './components/FestiveDecor'

type Phase = 'loading' | 'gate' | 'world'

export default function App() {
  const reduced = usePrefersReducedMotion()
  const cfg = siteConfig

  const initialPhase: Phase = useMemo(() => {
    if (cfg.sections.loading) return 'loading'
    if (cfg.sections.passwordGate) return 'gate'
    return 'world'
  }, [cfg.sections.loading, cfg.sections.passwordGate])

  const [phase, setPhase] = useState<Phase>(initialPhase)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    if (!cfg.sections.loading && cfg.sections.passwordGate) setPhase('gate')
    else if (!cfg.sections.loading && !cfg.sections.passwordGate) setPhase('world')
  }, [cfg.sections.loading, cfg.sections.passwordGate])

  const handleLoadingDone = useCallback(() => {
    setPhase(cfg.sections.passwordGate ? 'gate' : 'world')
  }, [cfg.sections.passwordGate])

  const handleUnlock = useCallback(() => {
    setPhase('world')
  }, [])

  const handleEnterWorld = useCallback(() => {
    setEntered(true)
    const el = document.getElementById('names-section')
    if (el) {
      window.setTimeout(() => el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }), 350)
    }
  }, [reduced])

  const showWorld = phase === 'world'

  return (
    <div dir="rtl" className="relative min-h-screen bg-[#071B16] text-[#221418] overflow-x-hidden">
      <SnowSystem reduced={reduced} intensity={showWorld ? 'normal' : 'lush'} />

      <AnimatePresence>
        {phase === 'loading' && cfg.sections.loading && (
          <LoadingScreen key="loading" onDone={handleLoadingDone} reduced={reduced} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'gate' && cfg.sections.passwordGate && (
          <PasswordGate key="gate" onUnlock={handleUnlock} reduced={reduced} />
        )}
      </AnimatePresence>

      <motion.main
        aria-hidden={!showWorld}
        initial={false}
        animate={{ opacity: showWorld ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.7, ease: 'easeOut' }}
        className={showWorld ? 'relative' : 'relative pointer-events-none h-screen overflow-hidden'}
      >
        {cfg.sections.tree && <ChristmasTree reduced={reduced} />}
        {cfg.sections.enterWorld && cfg.sections.tree && (
          <EnterWorld onEnter={handleEnterWorld} entered={entered} reduced={reduced} />
        )}
        {cfg.sections.names && <NamesSection entered={entered} reduced={reduced} />}
        {cfg.sections.storyCounter && <CounterSection reduced={reduced} />}
        {cfg.sections.newYearCountdown && <NewYearCountdown reduced={reduced} />}
        {cfg.sections.letter && <LetterSection reduced={reduced} />}
        {cfg.sections.cassette && <CassettePlayer reduced={reduced} />}
        {cfg.sections.memories && <MemoriesGallery reduced={reduced} />}
        {cfg.sections.footprints && <FootprintsTransition reduced={reduced} />}
        {cfg.sections.video && <VideoSection reduced={reduced} />}
        {cfg.sections.finalGift && <FinalGift reduced={reduced} />}

        <footer className="relative z-10 pt-20 pb-14 px-6 text-center bg-gradient-to-b from-[#071B16] to-[#04120E] border-t border-[#D4A853]/40 overflow-hidden">
          <PineGarland className="absolute top-0 inset-x-0 w-full h-24 opacity-80 pointer-events-none" reduced={reduced} />
          <ChristmasBells className="w-14 h-11 mx-auto mb-3" />
          <WaxSealHeart className="mx-auto mb-4" />
          <p className="font-hand text-3xl text-[#F7E3AF] mb-3">كريسماس سعيد… بحبك دايمًا</p>
          <HeartDivider className="max-w-[160px] mx-auto mb-5" />
          {cfg.companionLink?.url && (
            <div className="mb-6 flex justify-center">
              <a
                href={cfg.companionLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-sm focus-cute"
              >
                <Sparkles className="w-4 h-4" strokeWidth={1.6} />
                <span>{cfg.companionLink.label}</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </div>
          )}
          <p className="font-display text-xs tracking-widest text-white/75">صُنع بحب · {cfg.brandName}</p>
        </footer>
      </motion.main>

      {showWorld && cfg.sections.floatingHeart && <FloatingHeart reduced={reduced} />}
    </div>
  )
}
