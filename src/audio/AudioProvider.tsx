import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { coverSrc, getArtist, getTrack, tracks, type Track } from '@/data/music'

type Progress = { currentTime: number; duration: number; buffered: number }

type AudioContextValue = {
  track: Track | null
  isPlaying: boolean
  isLoading: boolean
  error: string | null
  volume: number
  muted: boolean
  playerOpen: boolean
  playTrack: (id: string) => void
  toggle: () => void
  pause: () => void
  next: () => void
  previous: () => void
  seek: (seconds: number) => void
  setVolume: (v: number) => void
  toggleMute: () => void
  retry: () => void
  openPlayer: () => void
  minimizePlayer: () => void
  closePlayer: () => void
}

type AlmyWindow = Window & { __almyAudio?: HTMLAudioElement }

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null
  const win = window as AlmyWindow
  if (!win.__almyAudio) {
    const el = new Audio()
    el.preload = 'metadata'
    win.__almyAudio = el
  }
  return win.__almyAudio
}

const Ctx = createContext<AudioContextValue | null>(null)

/** Minimal external store so only progress-aware components re-render during playback. */
function createProgressStore() {
  let state: Progress = { currentTime: 0, duration: 0, buffered: 0 }
  const listeners = new Set<() => void>()
  return {
    get: () => state,
    set(next: Partial<Progress>) {
      const merged = { ...state, ...next }
      if (merged.currentTime === state.currentTime && merged.duration === state.duration && merged.buffered === state.buffered) return
      state = merged
      listeners.forEach((l) => l())
    },
    subscribe(l: () => void) {
      listeners.add(l)
      return () => {
        listeners.delete(l)
      }
    },
  }
}
const progressStore = createProgressStore()

const VOLUME_KEY = 'almy:volume'

export function AudioProvider({ children }: { children: ReactNode }) {
  // One shared audio element for the whole app — no component can start a second stream.
  const audioRef = useRef<HTMLAudioElement | null>(null)
  if (!audioRef.current) {
    audioRef.current = getSharedAudio()
  }

  const [trackId, setTrackId] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [playerOpen, setPlayerOpen] = useState(false)
  const [volume, setVolumeState] = useState(() => {
    const saved = typeof window !== 'undefined' ? Number(window.localStorage.getItem(VOLUME_KEY)) : NaN
    return Number.isFinite(saved) && saved > 0 && saved <= 1 ? saved : 0.8
  })
  const [muted, setMuted] = useState(false)

  const trackIdRef = useRef<string | null>(null)
  trackIdRef.current = trackId
  const loadSeqRef = useRef(0)
  const track = useMemo(() => getTrack(trackId ?? undefined) ?? null, [trackId])

  const startPlayback = useCallback(() => {
    const el = audioRef.current
    if (!el) return
    const seq = loadSeqRef.current
    setError(null)
    el.play().catch((err: DOMException) => {
      if (seq !== loadSeqRef.current) return
      if (err.name === 'AbortError') return // superseded by another load — expected when switching tracks quickly
      setIsPlaying(false)
      setIsLoading(false)
      setError(err.name === 'NotAllowedError' ? 'Playback was blocked by the browser. Press play to start.' : 'This track couldn’t start. Please try again.')
    })
  }, [])

  const load = useCallback(
    (id: string, autoplay: boolean) => {
      const el = audioRef.current
      const next = getTrack(id)
      if (!el || !next) return
      // Stop any currently playing track before loading the new one.
      loadSeqRef.current += 1
      el.pause()
      el.currentTime = 0
      setTrackId(id)
      setIsPlaying(false)
      setError(null)
      setIsLoading(true)
      progressStore.set({ currentTime: 0, duration: next.duration, buffered: 0 })
      el.src = next.audio
      el.load()
      if (autoplay) startPlayback()
    },
    [startPlayback],
  )

  const playTrack = useCallback(
    (id: string) => {
      const el = audioRef.current
      setPlayerOpen(true)
      if (!el) return
      if (trackIdRef.current === id) {
        if (el.paused) startPlayback()
        return
      }
      load(id, true)
    },
    [load, startPlayback],
  )

  const pause = useCallback(() => audioRef.current?.pause(), [])

  const toggle = useCallback(() => {
    const el = audioRef.current
    if (!el) return
    if (!trackIdRef.current) {
      playTrack(tracks[0].id)
      return
    }
    if (el.paused) {
      setPlayerOpen(true)
      startPlayback()
    } else {
      el.pause()
    }
  }, [playTrack, startPlayback])

  const step = useCallback(
    (dir: 1 | -1) => {
      const index = tracks.findIndex((t) => t.id === trackIdRef.current)
      const nextIndex = (index + dir + tracks.length) % tracks.length
      setPlayerOpen(true)
      load(tracks[nextIndex].id, true)
    },
    [load],
  )
  const next = useCallback(() => step(1), [step])
  const previous = useCallback(() => {
    const el = audioRef.current
    // Standard player behaviour: restart the current track unless we are near its start.
    if (el && el.currentTime > 3) {
      el.currentTime = 0
      progressStore.set({ currentTime: 0 })
      return
    }
    step(-1)
  }, [step])

  const seek = useCallback((seconds: number) => {
    const el = audioRef.current
    if (!el) return
    const max = Number.isFinite(el.duration) ? el.duration : progressStore.get().duration
    const t = Math.max(0, Math.min(seconds, max || 0))
    el.currentTime = t
    progressStore.set({ currentTime: t })
  }, [])

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v))
    setVolumeState(clamped)
    setMuted(clamped === 0)
  }, [])
  const toggleMute = useCallback(() => setMuted((m) => !m), [])

  const retry = useCallback(() => {
    const id = trackIdRef.current
    if (!id) return
    const el = audioRef.current
    const resumeAt = el?.currentTime ?? 0
    load(id, true)
    if (el && resumeAt > 0) {
      const restore = () => {
        el.currentTime = resumeAt
        el.removeEventListener('loadedmetadata', restore)
      }
      el.addEventListener('loadedmetadata', restore)
    }
  }, [load])

  const openPlayer = useCallback(() => {
    if (!trackIdRef.current) {
      playTrack(tracks[0].id)
      return
    }
    setPlayerOpen(true)
  }, [playTrack])
  // Minimizing collapses the floating player into the rounded wavy bubble while playback continues.
  const minimizePlayer = useCallback(() => setPlayerOpen(false), [])
  // Closing stops playback and dismisses the player completely.
  const closePlayer = useCallback(() => {
    const el = audioRef.current
    loadSeqRef.current += 1
    if (el) {
      el.pause()
      el.currentTime = 0
      el.removeAttribute('src')
      el.load()
    }
    setTrackId(null)
    setIsPlaying(false)
    setIsLoading(false)
    setError(null)
    setPlayerOpen(false)
    progressStore.set({ currentTime: 0, duration: 0, buffered: 0 })
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      navigator.mediaSession.metadata = null
      navigator.mediaSession.playbackState = 'none'
    }
  }, [])

  // Volume / mute sync
  useEffect(() => {
    const el = audioRef.current
    if (!el) return
    el.volume = volume
    el.muted = muted
    if (volume > 0) window.localStorage.setItem(VOLUME_KEY, String(volume))
  }, [volume, muted])

  // Media element events
  const nextRef = useRef(next)
  nextRef.current = next
  useEffect(() => {
    const el = audioRef.current
    if (!el) return
    // Progress is published at the media element's own timeupdate cadence (~4Hz). Publishing every
    // animation frame would continuously interrupt React transitions (router navigations) and starve them.
    const readBuffered = () => {
      if (el.buffered.length && Number.isFinite(el.duration)) progressStore.set({ buffered: el.buffered.end(el.buffered.length - 1) })
    }
    const onPlay = () => setIsPlaying(true)
    const onPlaying = () => {
      setIsLoading(false)
      setIsPlaying(true)
    }
    const onPause = () => {
      setIsPlaying(false)
      setIsLoading(false)
      progressStore.set({ currentTime: el.currentTime })
    }
    const onWaiting = () => setIsLoading(true)
    const onCanPlay = () => setIsLoading(false)
    const onMeta = () => {
      if (Number.isFinite(el.duration)) progressStore.set({ duration: el.duration })
    }
    const onTime = () => progressStore.set({ currentTime: el.currentTime })
    const onEnded = () => {
      const index = tracks.findIndex((t) => t.id === trackIdRef.current)
      if (index < tracks.length - 1) nextRef.current()
      else {
        // End of the queue: rest on the last track, ready to replay.
        setIsPlaying(false)
        el.currentTime = 0
        progressStore.set({ currentTime: 0 })
      }
    }
    const onError = () => {
      if (!el.getAttribute('src')) return
      setIsPlaying(false)
      setIsLoading(false)
      setError('This track couldn’t load. Check your connection and try again.')
    }
    el.addEventListener('play', onPlay)
    el.addEventListener('playing', onPlaying)
    el.addEventListener('pause', onPause)
    el.addEventListener('waiting', onWaiting)
    el.addEventListener('canplay', onCanPlay)
    el.addEventListener('loadedmetadata', onMeta)
    el.addEventListener('durationchange', onMeta)
    el.addEventListener('timeupdate', onTime)
    el.addEventListener('progress', readBuffered)
    el.addEventListener('ended', onEnded)
    el.addEventListener('error', onError)
    return () => {
      el.pause()
      el.removeEventListener('play', onPlay)
      el.removeEventListener('playing', onPlaying)
      el.removeEventListener('pause', onPause)
      el.removeEventListener('waiting', onWaiting)
      el.removeEventListener('canplay', onCanPlay)
      el.removeEventListener('loadedmetadata', onMeta)
      el.removeEventListener('durationchange', onMeta)
      el.removeEventListener('timeupdate', onTime)
      el.removeEventListener('progress', readBuffered)
      el.removeEventListener('ended', onEnded)
      el.removeEventListener('error', onError)
    }
  }, [])

  // Reflect playback globally so CSS-driven details (equalizers, vinyl) can react.
  useEffect(() => {
    document.documentElement.dataset.playing = String(isPlaying)
  }, [isPlaying])

  // OS-level media controls
  useEffect(() => {
    if (!('mediaSession' in navigator) || !track) return
    const artist = getArtist(track.artistId)
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: artist.name,
      album: track.album,
      artwork: [{ src: new URL(coverSrc(track).webp, window.location.href).href, sizes: '512x512', type: 'image/webp' }],
    })
    navigator.mediaSession.setActionHandler('play', () => startPlayback())
    navigator.mediaSession.setActionHandler('pause', () => audioRef.current?.pause())
    navigator.mediaSession.setActionHandler('nexttrack', () => nextRef.current())
    navigator.mediaSession.setActionHandler('previoustrack', () => previous())
  }, [track, startPlayback, previous])

  const value = useMemo<AudioContextValue>(
    () => ({ track, isPlaying, isLoading, error, volume, muted, playerOpen, playTrack, toggle, pause, next, previous, seek, setVolume, toggleMute, retry, openPlayer, minimizePlayer, closePlayer }),
    [track, isPlaying, isLoading, error, volume, muted, playerOpen, playTrack, toggle, pause, next, previous, seek, setVolume, toggleMute, retry, openPlayer, minimizePlayer, closePlayer],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAudio() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>')
  return ctx
}

export function useAudioProgress() {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get, progressStore.get)
}

/** True when this track is the one currently loaded. */
export function useIsCurrent(trackId: string) {
  const { track, isPlaying } = useAudio()
  const current = track?.id === trackId
  return { current, playing: current && isPlaying }
}
