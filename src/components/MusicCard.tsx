import { forwardRef, useRef, type MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAudio } from '@/audio/AudioProvider'
import { coverSrc, type Track } from '@/data/music'
import { asset } from '@/lib/assets'
import { useCoverFlight } from './CoverFlight'
import Picture from './Picture'

// Per-card play assets from the Figma orbit
const PLAY_ICON: Record<string, string> = {
  'a-little-sunshine': '226c2.svg',
  'after-hours': '76615.svg',
  'soft-focus': '07bfe.svg',
  'open-road': '5a998.svg',
  'sunday-slow': '39aa5.svg',
  'golden-hour': 'f3b41.svg',
  'better-together': 'c37a1.svg',
}

function CardPause() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden className="block">
      <circle cx="22" cy="22" r="22" fill="#F9CF47" />
      <rect x="16" y="14" width="4" height="16" rx="1" fill="#23291F" />
      <rect x="24" y="14" width="4" height="16" rx="1" fill="#23291F" />
    </svg>
  )
}

export function PlayToggle({ track, size = 48, className = '' }: { track: Track; size?: number; className?: string }) {
  const { track: current, isPlaying, playTrack, toggle } = useAudio()
  const isCurrent = current?.id === track.id
  const playing = isCurrent && isPlaying
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        e.preventDefault()
        if (isCurrent) toggle()
        else playTrack(track.id)
      }}
      aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
      aria-pressed={playing}
      className={`block rounded-full transition-transform duration-300 ease-almy hover:scale-110 active:scale-95 ${className}`}
      style={{ width: size, height: size }}
    >
      {playing ? <CardPause /> : <img src={asset(PLAY_ICON[track.id] ?? '226c2.svg')} alt="" width={48} height={48} className="block size-full" />}
    </button>
  )
}

type CardProps = {
  track: Track
  /** Larger type for small screens where the orbit stage is scaled down */
  large?: boolean
  /** Scale applied by the parent stage, used to size the cover flight */
  stageScale?: number
  getRotation?: () => number
  shouldCancelClick?: () => boolean
  tabbable?: boolean
  className?: string
}

/** Mix card from the Figma orbit: cream card, square cover, title, genre label and play disc. */
const MusicCard = forwardRef<HTMLDivElement, CardProps>(function MusicCard({ track, large = false, stageScale = 1, getRotation, shouldCancelClick, tabbable = true, className = '' }, ref) {
  const navigate = useNavigate()
  const { launch } = useCoverFlight()
  const coverRef = useRef<HTMLDivElement>(null)
  const src = coverSrc(track)
  const to = `/music/${track.id}`

  const onOpen = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    if (shouldCancelClick?.()) return
    if (coverRef.current) launch(track.id, coverRef.current, getRotation?.() ?? 0, stageScale)
    navigate(to)
  }

  return (
    <div ref={ref} className={`orbit-card group/card relative h-[318px] w-[236px] ${className}`}>
      <div className="orbit-card-inner relative size-full overflow-hidden rounded-[20px] bg-cream shadow-[0px_14px_28px_0px_rgba(0,0,0,0.0)] transition-[transform,box-shadow,filter] duration-500 ease-almy group-hover/card:-translate-y-[10px] group-hover/card:scale-[1.045] group-hover/card:shadow-[0px_26px_50px_0px_rgba(0,0,0,0.35)] group-focus-within/card:-translate-y-[10px] group-focus-within/card:scale-[1.045]">
        <div ref={coverRef} className="absolute left-[12px] top-[12px] size-[212px] overflow-hidden rounded-[13px] bg-line">
          <Picture png={src.png} webp={src.webp} className="size-full object-cover transition-transform duration-700 ease-almy group-hover/card:scale-[1.06]" draggable={false} />
        </div>
        <div className="absolute left-[16px] top-[239px] w-[150px]">
          <Link
            to={to}
            onClick={onOpen}
            tabIndex={tabbable ? 0 : -1}
            draggable={false}
            className={`font-p600 block text-ink after:absolute after:inset-0 after:-left-[16px] after:-top-[239px] after:h-[318px] after:w-[236px] after:content-[''] focus-visible:outline-none ${large ? 'text-[17px] leading-[22px]' : 'text-[16px] leading-[20.8px]'}`}
          >
            {track.title}
          </Link>
          <p className={`font-p500 mt-[10px] text-muted ${large ? 'text-[12px] leading-[15px]' : 'text-[10px] leading-[13px]'}`}>{track.cardLabel}</p>
        </div>
        <div className="absolute left-[172px] top-[246px] z-10">
          <PlayToggle track={track} />
        </div>
        {/* Focus ring for the whole card when its link is keyboard-focused */}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] ring-coral ring-offset-0 group-has-[a:focus-visible]/card:ring-[3px]" />
      </div>
    </div>
  )
})

export default MusicCard
