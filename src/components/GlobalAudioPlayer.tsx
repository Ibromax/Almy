import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAudio, useAudioProgress } from '@/audio/AudioProvider'
import { coverSrc, formatTime, getArtist } from '@/data/music'
import { asset } from '@/lib/assets'
import Picture from './Picture'

const ORIGIN = '100% 100%'

// Liquid entrance: the panel buds from the bottom-right corner, travels right-to-left on a spring
// and its axes overshoot out of phase, so it swells and settles like a droplet finding its shape.
const panel: Variants = {
  hidden: { opacity: 0, x: 96, y: 36, scaleX: 0.14, scaleY: 0.2, borderRadius: 160 },
  shown: {
    opacity: 1,
    x: 0,
    y: 0,
    scaleX: [0.14, 1.045, 0.985, 1],
    scaleY: [0.2, 0.93, 1.02, 1],
    borderRadius: [160, 40, 24, 24],
    transition: {
      x: { type: 'spring', stiffness: 150, damping: 19, mass: 0.9 },
      y: { type: 'spring', stiffness: 170, damping: 22 },
      opacity: { duration: 0.22 },
      scaleX: { duration: 0.85, times: [0, 0.5, 0.78, 1], ease: [0.22, 1, 0.36, 1] },
      scaleY: { duration: 0.85, times: [0, 0.5, 0.78, 1], ease: [0.22, 1, 0.36, 1] },
      borderRadius: { duration: 0.7, times: [0, 0.5, 0.8, 1] },
    },
  },
  exit: {
    opacity: [1, 1, 0],
    x: [0, -6, 96],
    y: [0, -4, 36],
    scaleX: [1, 0.97, 0.14],
    scaleY: [1, 1.04, 0.2],
    borderRadius: [24, 40, 160],
    transition: { duration: 0.6, times: [0, 0.22, 1], ease: [0.65, 0, 0.35, 1] },
  },
}

const content: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { delay: 0.32, duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

const reducedPanel: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.2 } },
}

function IconPrev() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <rect x="4" y="4" width="2.4" height="12" rx="1" fill="currentColor" />
      <path d="M16 4.6v10.8a.6.6 0 0 1-.92.5L7.4 10.5a.6.6 0 0 1 0-1l7.68-5.4a.6.6 0 0 1 .92.5Z" fill="currentColor" />
    </svg>
  )
}
function IconNext() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden style={{ transform: 'scaleX(-1)' }}>
      <rect x="4" y="4" width="2.4" height="12" rx="1" fill="currentColor" />
      <path d="M16 4.6v10.8a.6.6 0 0 1-.92.5L7.4 10.5a.6.6 0 0 1 0-1l7.68-5.4a.6.6 0 0 1 .92.5Z" fill="currentColor" />
    </svg>
  )
}
function IconVolume({ level }: { level: number }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M2.5 6.6h2.6L9 3.5v11l-3.9-3.1H2.5a.5.5 0 0 1-.5-.5V7.1a.5.5 0 0 1 .5-.5Z" fill="currentColor" />
      {level === 0 ? (
        <path d="m12 6.8 4 4.4m0-4.4-4 4.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      ) : (
        <>
          <path d="M11.6 6.6a3.2 3.2 0 0 1 0 4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {level > 0.5 && <path d="M13.6 4.4a6.2 6.2 0 0 1 0 9.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
        </>
      )}
    </svg>
  )
}

function ProgressBar() {
  const { seek, track } = useAudio()
  const { currentTime, duration, buffered } = useAudioProgress()
  const total = duration || track?.duration || 0
  const pct = total ? Math.min(100, (currentTime / total) * 100) : 0
  const bufPct = total ? Math.min(100, (buffered / total) * 100) : 0
  return (
    <div>
      <div className="almy-range-group relative h-[20px]">
        <div className="pointer-events-none absolute inset-x-0 top-[8.5px] h-[3px] overflow-hidden rounded-[2px] bg-moss">
          <div className="absolute inset-y-0 left-0 bg-sage/25 transition-[width] duration-500" style={{ width: `${bufPct}%` }} />
          <div className="absolute inset-y-0 left-0 w-full origin-left rounded-[2px] bg-sun transition-transform duration-300 ease-linear" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <input
          type="range"
          className="almy-range absolute inset-0 h-full w-full"
          style={{ ['--track-h' as string]: '20px' }}
          min={0}
          max={Math.max(1, Math.floor(total))}
          step={1}
          value={Math.floor(currentTime)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Seek"
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(total)}`}
        />
      </div>
      <div className="font-p400 mt-[0px] flex justify-between text-[9px] leading-[11.7px] text-sage">
        <span aria-label="Elapsed time">{formatTime(currentTime)}</span>
        <span aria-label="Total duration">{formatTime(total)}</span>
      </div>
    </div>
  )
}

function Volume() {
  const { volume, muted, setVolume, toggleMute } = useAudio()
  const level = muted ? 0 : volume
  return (
    <div className="flex items-center gap-[6px]">
      <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className="flex size-[32px] items-center justify-center rounded-full text-sage transition-colors hover:text-cream">
        <IconVolume level={level} />
      </button>
      <div className="almy-range-group relative h-[20px] w-[64px] max-[360px]:w-[48px]">
        <div className="pointer-events-none absolute inset-x-0 top-[8.5px] h-[3px] rounded-[2px] bg-moss">
          <div className="absolute inset-y-0 left-0 rounded-[2px] bg-cream" style={{ width: `${level * 100}%` }} />
        </div>
        <input
          type="range"
          className="almy-range absolute inset-0 h-full w-full"
          style={{ ['--track-h' as string]: '20px' }}
          min={0}
          max={100}
          value={Math.round(level * 100)}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
          aria-label="Volume"
          aria-valuetext={`${Math.round(level * 100)}%`}
        />
      </div>
    </div>
  )
}

export default function GlobalAudioPlayer() {
  const reduce = useReducedMotion()
  const location = useLocation()
  const { track, isPlaying, isLoading, error, playerOpen, toggle, next, previous, minimizePlayer, closePlayer, openPlayer, retry } = useAudio()
  const artist = track ? getArtist(track.artistId) : null
  const src = track ? coverSrc(track) : null
  const showBubble = !!track && !playerOpen && (isPlaying || isLoading)

  // Minimize to the rounded wavy bubble when the user scrolls while music is playing.
  useEffect(() => {
    if (!playerOpen || (!isPlaying && !isLoading)) return
    let startY = window.scrollY
    let armed = false
    const timer = window.setTimeout(() => {
      startY = window.scrollY
      armed = true
    }, 120)
    const onScroll = () => {
      if (!armed) return
      if (Math.abs(window.scrollY - startY) > 24) {
        minimizePlayer()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [playerOpen, isPlaying, isLoading, minimizePlayer])

  // Minimize to the rounded wavy bubble when the user navigates to another route while playing.
  const prevPathRef = useRef(location.pathname)
  useEffect(() => {
    if (prevPathRef.current === location.pathname) return
    prevPathRef.current = location.pathname
    if (playerOpen && (isPlaying || isLoading)) {
      minimizePlayer()
    }
  }, [location.pathname, playerOpen, isPlaying, isLoading, minimizePlayer])

  const pos = 'fixed z-[60] right-[max(12px,env(safe-area-inset-right))] bottom-[max(12px,env(safe-area-inset-bottom))] sm:right-[max(24px,env(safe-area-inset-right))] sm:bottom-[max(24px,env(safe-area-inset-bottom))]'

  return (
    <>
      <AnimatePresence>
        {track && playerOpen && src && artist && (
          <motion.section
            key="player"
            aria-label="Music player"
            className={`${pos} w-[min(392px,calc(100vw-24px))] overflow-hidden bg-ink text-cream shadow-[0px_24px_48px_0px_rgba(21,26,18,0.32)]`}
            style={{ transformOrigin: ORIGIN, borderRadius: 24 }}
            variants={reduce ? reducedPanel : panel}
            initial="hidden"
            animate="shown"
            exit="exit"
          >
            <motion.div variants={reduce ? undefined : content} className="relative px-[20px] pb-[14px] pt-[20px]">
              <div className="flex items-start justify-between">
                <p className="font-p600 flex items-center gap-[8px] text-[10px] leading-[13px] text-sage" aria-live="polite">
                  {error ? 'PLAYBACK ISSUE' : isLoading ? 'LOADING' : isPlaying ? 'NOW PLAYING' : 'PAUSED'}
                  {isLoading && !error && <span className="inline-block size-[8px] animate-spin rounded-full border border-sage border-t-transparent" aria-hidden />}
                </p>
                <button
                  type="button"
                  onClick={closePlayer}
                  aria-label="Close and stop music"
                  title="Close music"
                  className="font-inter -mr-[12px] -mt-[12px] flex h-[40px] w-[44px] items-center justify-center rounded-full text-[27px] leading-[35.1px] text-cream transition-[transform,color] duration-300 hover:rotate-90 hover:text-coral"
                >
                  ×
                </button>
              </div>

              <div className="mt-[8px] flex items-center gap-[18px]">
                <Link to={`/music/${track.id}`} className="block size-[74px] shrink-0 overflow-hidden rounded-[12px]" aria-label={`Open ${track.title}`}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={track.id} className="block size-full" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                      <Picture png={src.png} webp={src.webp} loading="eager" className="size-full object-cover" />
                    </motion.span>
                  </AnimatePresence>
                </Link>
                <div className="min-w-0">
                  <Link to={`/music/${track.id}`} className="font-p600 block truncate text-[20px] leading-[26px] text-cream hover:text-sun">
                    {track.title}
                  </Link>
                  <p className="font-p400 mt-[6px] truncate text-[10px] leading-[13px] text-sage">{error ?? `${artist.name} · ${track.mood}`}</p>
                </div>
              </div>

              <div className="mt-[12px]">
                <ProgressBar />
              </div>

              <div className="mt-[8px] flex items-center justify-between gap-[8px]">
                <p className="font-p500 w-[92px] text-[9px] leading-[11.7px] text-sage max-[380px]:hidden">{track.tagline}</p>
                <div className="flex items-center gap-[6px]">
                  <button type="button" onClick={previous} aria-label="Previous track" className="flex size-[36px] items-center justify-center rounded-full text-cream transition-colors hover:text-sun">
                    <IconPrev />
                  </button>
                  {error ? (
                    <button type="button" onClick={retry} className="font-p600 h-[48px] rounded-full bg-sun px-[16px] text-[12px] text-ink">
                      Retry
                    </button>
                  ) : (
                    <button type="button" onClick={toggle} aria-label={isPlaying ? 'Pause' : 'Play'} className="block h-[48px] w-[52px] transition-transform duration-300 ease-almy hover:scale-105 active:scale-95">
                      <img src={asset(isPlaying ? '75ba4.svg' : 'ad06b.svg')} alt="" width={52} height={48} className="block" />
                    </button>
                  )}
                  <button type="button" onClick={next} aria-label="Next track" className="flex size-[36px] items-center justify-center rounded-full text-cream transition-colors hover:text-sun">
                    <IconNext />
                  </button>
                </div>
                <Volume />
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* When minimized while playing, the player rests as a rounded wavy droplet with a quick close icon. */}
      <AnimatePresence>
        {showBubble && track && (
          <motion.div
            key="bubble"
            className={`${pos} flex items-center`}
            style={{ transformOrigin: ORIGIN }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1, transition: reduce ? { duration: 0.2 } : { delay: 0.45, type: 'spring', stiffness: 320, damping: 16 } }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, transition: { duration: 0.18 } }}
          >
            <motion.button
              type="button"
              onClick={openPlayer}
              aria-label={`Show player — ${track.title} is playing`}
              title={`Expand player (${track.title})`}
              className="flex size-[56px] items-center justify-center gap-[3px] rounded-full bg-ink shadow-[0px_14px_28px_0px_rgba(31,36,20,0.25)] ring-1 ring-cream/15"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              {[14, 22, 12, 18].map((h, i) => (
                <span key={i} className="almy-eq-bar block w-[3px] rounded-[2px] bg-sun" style={{ height: h, animationDelay: `${i * -0.21}s` }} />
              ))}
            </motion.button>
            <button
              type="button"
              onClick={closePlayer}
              aria-label={`Close and stop ${track.title}`}
              title="Close music"
              className="absolute -right-[6px] -top-[6px] flex size-[24px] items-center justify-center rounded-full border-2 border-cream bg-ink text-cream shadow-[0px_4px_12px_0px_rgba(21,26,18,0.35)] transition-all duration-200 hover:scale-110 hover:bg-coral active:scale-95"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                <path d="M2 2l6 6M8 2L2 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
