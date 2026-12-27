import { useCallback, useEffect, useRef, useState } from 'react'

export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [current, setCurrent] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    setError(false)
    const a = new Audio(src)
    a.preload = 'none'
    a.volume = volume
    audioRef.current = a
    const onTime = () => {
      setCurrent(a.currentTime)
      setDuration(a.duration || 0)
      setProgress(a.duration ? a.currentTime / a.duration : 0)
    }
    const onEnd = () => { setPlaying(false); setProgress(0); setCurrent(0) }
    const onCanPlay = () => setReady(true)
    const onError = () => { setError(true); setPlaying(false) }
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onTime)
    a.addEventListener('ended', onEnd)
    a.addEventListener('canplay', onCanPlay)
    a.addEventListener('error', onError)
    return () => {
      a.pause()
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onTime)
      a.removeEventListener('ended', onEnd)
      a.removeEventListener('canplay', onCanPlay)
      a.removeEventListener('error', onError)
      audioRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const toggle = useCallback(async () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) {
      try { await a.play(); setPlaying(true) } catch { setPlaying(false) }
    } else {
      a.pause(); setPlaying(false)
    }
  }, [])

  const seek = useCallback((p: number) => {
    const a = audioRef.current
    if (!a || !a.duration) return
    a.currentTime = Math.max(0, Math.min(1, p)) * a.duration
    setProgress(p)
  }, [])

  return { playing, toggle, progress, duration, current, seek, volume, setVolume, ready, error }
}
