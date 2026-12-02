import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useAudio } from '@/audio/AudioProvider'
import { coverSrc, getTrack } from '@/data/music'
import { asset } from '@/lib/assets'
import Equalizer from '@/components/Equalizer'
import HeartLockup from '@/components/HeartLockup'
import { EASE, LineReveal, Magnetic } from '@/components/Motion'
import Picture from '@/components/Picture'

const HERO_ART = { png: asset('f8a96.png'), webp: asset('f8a96.webp') }
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase()

function NowPlayingCard() {
  const { track, isPlaying, playTrack, toggle } = useAudio()
  const shown = track ?? getTrack('a-little-sunshine')!
  const art = track ? coverSrc(track) : HERO_ART
  const onClick = () => (track ? (isPlaying ? toggle() : playTrack(track.id)) : playTrack(shown.id))
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPlaying ? `Pause ${shown.title}` : `Play ${shown.title}`}
      className="group flex w-full items-center gap-[20px] overflow-hidden rounded-[24px] bg-ink p-[18px] text-left shadow-[0px_14px_28px_0px_rgba(31,36,20,0.16)] transition-transform duration-500 ease-almy hover:-translate-y-[4px] max-sm:gap-[14px] max-sm:p-[12px]"
    >
      <span className="block size-[92px] shrink-0 overflow-hidden rounded-[14px] max-sm:size-[64px]">
        <Picture png={art.png} webp={art.webp} className="size-full object-cover transition-transform duration-700 ease-almy group-hover:scale-110" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-p500 block text-[10px] leading-[14px] text-sage">{isPlaying ? 'NOW PLAYING' : track ? 'PAUSED' : 'PRESS PLAY'}</span>
        <span className="font-p600 mt-[7px] block truncate text-[22px] leading-[26.4px] text-cream max-sm:mt-[4px] max-sm:text-[18px] max-sm:leading-[22px]">{shown.title}</span>
        <span className="font-p400 mt-[7px] block truncate text-[12px] leading-[16.8px] text-sage max-sm:mt-[3px]">{sentence(shown.tagline)}</span>
      </span>
      <span className="relative mr-[8px] block size-[56px] shrink-0 transition-transform duration-300 ease-almy group-hover:scale-105 max-sm:mr-0 max-sm:size-[48px]">
        <img src={asset('21d4c.svg')} alt="" width={56} height={56} className="block size-full" />
        {isPlaying ? (
          <>
            <span className="absolute left-[35.7%] top-[32%] h-[36%] w-[9%] rounded-[1px] bg-ink" />
            <span className="absolute left-[55.4%] top-[32%] h-[36%] w-[9%] rounded-[1px] bg-ink" />
          </>
        ) : (
          <svg viewBox="0 0 56 56" className="absolute inset-0 size-full" aria-hidden>
            <path d="M23 18.5v19l14.5-9.5L23 18.5Z" fill="#23291F" />
          </svg>
        )}
      </span>
    </button>
  )
}

const STATS = [
  { value: '4.9', label: 'Community rating' },
  { value: '876K', label: 'Music lovers' },
  { value: 'No.1', label: 'Your daily escape' },
]

export default function HeroSection() {
  const reduce = useReducedMotion()
  const fade = (delay: number, y = 18) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  })

  return (
    <section id="top" className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4.45vw,64px)] pb-[72px]">
      <div className="grid grid-cols-1 gap-x-[24px] gap-y-[56px] pt-[49px] lg:grid-cols-[minmax(0,1fr)_minmax(0,612px)] max-sm:pt-[36px]">
        <div className="lg:pt-[5px]">
          <motion.p {...fade(0.1)} className="font-p600 text-[13px] leading-[16.9px] tracking-[2.3px] text-muted max-sm:text-[11px]">
            YOUR WORLD. YOUR SOUND.
          </motion.p>
          <h1 className="font-p700 -ml-[4px] mt-[24px] text-[clamp(44px,9.2vw,74px)] leading-[1.2087] tracking-[-0.054em] text-ink">
            <LineReveal immediate delay={0.15} lines={['Listen to yourself']} />
            <span className="sr-only">Follow your heart</span>
          </h1>
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 140, damping: 14, delay: 0.45 }}
            className="-ml-[4px] mt-[2px] origin-left"
          >
            <HeartLockup />
          </motion.div>
          <motion.p {...fade(0.6)} className="font-p400 mt-[16px] max-w-[640px] text-[19px] leading-[31.35px] text-muted max-sm:text-[17px] max-sm:leading-[28px]">
            Find the songs that get you. Turn everyday moments into your own little main-character moments.
          </motion.p>
          <motion.div {...fade(0.72)} className="mt-[34px]">
            <Magnetic>
              <Link
                to={{ pathname: '/', hash: '#get-app' }}
                className="group inline-flex h-[70px] items-center gap-[22px] rounded-[35px] bg-ink px-[28px] text-cream transition-colors duration-300 hover:bg-coral"
              >
                <span className="font-p500 whitespace-nowrap text-[18px] leading-[25.2px]">Download the App</span>
                <span className="font-inter w-[26px] text-[26px] leading-[27px] transition-transform duration-500 ease-almy group-hover:-translate-y-[3px] group-hover:translate-x-[3px]">↗</span>
              </Link>
            </Magnetic>
          </motion.div>
          <motion.p {...fade(0.82)} className="font-p400 mt-[26px] text-[13px] leading-[16.9px] text-muted">
            Your next favorite feeling awaits.
          </motion.p>
        </div>

        <div className="relative lg:-mt-[5px]">
          <motion.div
            className="relative aspect-[612/668] w-full overflow-hidden rounded-b-[32px] rounded-t-[min(210px,34vw)] bg-sun"
            initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
          >
            <motion.div className="size-full" initial={reduce ? undefined : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: EASE, delay: 0.15 }}>
              <Picture png={HERO_ART.png} webp={HERO_ART.webp} loading="eager" fetchPriority="high" alt="A woman in yellow headphones dancing, eyes closed, against an orange collage with a vinyl record" className="size-full object-cover" />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute -right-[8px] -top-[19px] size-[130px] max-sm:right-[-4px] max-sm:size-[96px]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 1 }}
          >
            <div className="almy-bob relative size-full">
              <img src={asset('16ba1.svg')} alt="" width={130} height={130} className="block size-full" />
              <img src={asset('1fad5.svg')} alt="" width={12} height={12} className="absolute left-[45.4%] top-[13%] size-[9.2%]" />
              <p className="font-p600 absolute inset-x-0 top-[27.7%] text-center text-[14px] leading-[18.2px] text-ink max-sm:text-[11px] max-sm:leading-[14px]">
                FEEL
                <br />
                EVERYTHING
              </p>
            </div>
          </motion.div>

          <motion.div
            className="absolute left-[12.25%] top-[88%] w-[77.8%] max-sm:left-[4%] max-sm:w-[92%] max-sm:top-[86%]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 1.1 }}
          >
            <NowPlayingCard />
          </motion.div>
        </div>
      </div>

      <div className="mt-[31px] grid gap-y-[64px] lg:grid-cols-[minmax(0,1fr)_minmax(0,612px)] lg:gap-x-[24px] max-lg:mt-[110px] max-sm:mt-[96px]">
        <motion.div {...fade(0.95)} className="max-w-[622px]">
          <div className="h-px w-full bg-line" />
          <dl className="mt-[32px] grid grid-cols-3">
            {STATS.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse ${i > 0 ? 'border-l border-line pl-[clamp(14px,1.8vw,25px)]' : ''}`}>
                <dt className="font-p400 mt-[9px] text-[12px] leading-[15.6px] text-muted">{s.label}</dt>
                <dd className="font-p600 text-[clamp(24px,2.1vw,30px)] leading-[36px] text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.div {...fade(1.05)} className="flex flex-wrap items-center gap-x-[36px] gap-y-[12px] pl-[10px] lg:pt-[33px] max-lg:pl-0">
          <Equalizer />
          <p className="font-p600 text-[12px] leading-[15.6px] text-muted">GOOD VIBES, ON REPEAT.</p>
          <p className="font-p500 text-[11px] leading-[14.3px] text-muted lg:ml-auto">PRESS PLAY. FEEL MORE.</p>
        </motion.div>
      </div>
    </section>
  )
}
