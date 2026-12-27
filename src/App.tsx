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
import { HeartDivider } from './components/RomanticDecor'
import { PineGarland, WaxSealHeart } from './components/FestiveDecor'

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
  const [gateVisible, setGateVisible] = useState(cfg.sections.passwordGate)

  useEffect(() => {
    if (!cfg.sections.loading && cfg.sections.passwordGate) setPhase('gate')
    else if (!cfg.sections.loading && !cfg.sections.passwordGate) setPhase('world')
  }, [cfg.sections.loading, cfg.sections.passwordGate])

  const handleLoadingDone = useCallback(() => {
    setPhase(cfg.sections.passwordGate ? 'gate' : 'world')
  }, [cfg.sections.passwordGate])

  const handleUnlock = useCallback(() => {
    setGateVisible(false)
    window.setTimeout(() => setPhase('world'), reduced ? 200 : 850)
  }, [reduced])

  const handleEnterWorld = useCallback(() => {
    setEntered(true)
    const el = document.getElementById('names-section')
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }), 350)
  }, [reduced])

  const showWorld = phase === 'world'

  return (
    <div dir="rtl" className="relative min-h-screen bg-[#FFF8F6] text-[#4A2436] overflow-x-hidden">
      <SnowSystem reduced={reduced} intensity={showWorld ? 'normal' : 'lush'} />

      <AnimatePresence>
        {phase === 'loading' && cfg.sections.loading && (
          <LoadingScreen key="loading" onDone={handleLoadingDone} reduced={reduced} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'gate' && cfg.sections.passwordGate && gateVisible && (
          <PasswordGate key="gate" onUnlock={handleUnlock} reduced={reduced} />
        )}
      </AnimatePresence>

      <motion.main
        aria-hidden={!showWorld}
        initial={false}
        animate={{ opacity: showWorld ? 1 : 0, filter: showWorld ? 'blur(0px)' : 'blur(5px)' }}
        transition={{ duration: reduced ? 0 : 1, ease: 'easeOut' }}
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

        <footer className="relative z-10 pt-16 pb-12 px-6 text-center bg-[#FBE4EB] border-t border-[#ECC5D0] overflow-hidden">
          <PineGarland className="absolute top-0 inset-x-0 w-full h-20 opacity-55 pointer-events-none" reduced={reduced} />
          <WaxSealHeart className="mx-auto mb-4" />
          <p className="font-hand text-3xl text-[#A63E5D] mb-2">كريسماس سعيد… بحبك دايمًا</p>
          <HeartDivider className="max-w-[140px] mx-auto mb-3" />
          <p className="font-body text-xs tracking-wide text-[#8A5C70]">صُنع بحب · {cfg.brandName}</p>
        </footer>
      </motion.main>

      {showWorld && cfg.sections.floatingHeart && <FloatingHeart reduced={reduced} />}
    </div>
  )
}
