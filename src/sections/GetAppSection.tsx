import { motion, useReducedMotion } from 'motion/react'
import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAudio } from '@/audio/AudioProvider'
import { asset } from '@/lib/assets'
import { scrollToHash } from '@/lib/scroll'
import { LineReveal, Magnetic, Reveal } from '@/components/Motion'
import { useToast } from '@/components/Toast'

export function Vinyl({ className = '', label = 'Almy' }: { className?: string; label?: string }) {
  return (
    <div className={`almy-spin relative aspect-square ${className}`} aria-hidden>
      <img src={asset('e8cba.svg')} alt="" width={430} height={430} className="absolute inset-0 block size-full" />
      <img src={asset('6afce.svg')} alt="" width={60} height={24} className="absolute left-[43.02%] top-[55.35%] h-[5.58%] w-[13.95%]" />
      <img src={asset('d40c9.svg')} alt="" width={18} height={18} className="absolute left-[47.9%] top-[47.9%] size-[4.19%]" />
      <p className="font-script absolute left-1/2 top-[34.65%] w-[33%] -translate-x-1/2 text-center text-[clamp(20px,7cqw,30px)] leading-[1.33] tracking-[-1.4px] text-ink-deep">{label}</p>
    </div>
  )
}

export default function GetAppSection() {
  const reduce = useReducedMotion()
  const { playTrack } = useAudio()
  const toast = useToast()
  const location = useLocation()
  const onExplore = (e: MouseEvent) => {
    if (location.hash === '#playlists') {
      e.preventDefault()
      scrollToHash('playlists')
    }
  }
  return (
    <section id="get-app" aria-labelledby="get-app-title" className="relative overflow-hidden bg-sun">
      <div className="mx-auto grid max-w-[1440px] px-[clamp(20px,4.45vw,64px)] pb-[100px] pt-[79px] lg:min-h-[620px] max-lg:pb-0">
        <div className="relative z-10 max-w-[940px]">
          <Reveal y={12}>
            <p className="font-p600 text-[13px] leading-[16.9px] text-ink">04 / NO WAITLIST. JUST GOOD MUSIC.</p>
          </Reveal>
          <h2 id="get-app-title" className="font-p700 -ml-[4px] mt-[32px] text-[clamp(40px,4.05vw,58px)] leading-[1.14] tracking-[-2.5px] text-ink">
            <LineReveal lines={['Your next favorite', 'feeling is one tap away.']} />
          </h2>
          <Reveal delay={0.1}>
            <p className="font-p400 mt-[34px] text-[18px] leading-[23.4px] text-ink">The app is live. Take your soundtrack out into the world.</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-[46px] flex flex-wrap gap-[19px]">
            <Magnetic>
              <button
                type="button"
                onClick={() => {
                  playTrack('a-little-sunshine')
                  toast('Almy is a concept for now — enjoy the feel-good mix right here.')
                }}
                className="font-p500 rounded-[30px] bg-ink px-[24px] py-[17px] text-[16px] leading-[20.8px] text-cream transition-colors hover:bg-coral"
              >
                Download the app
              </button>
            </Magnetic>
            <Magnetic>
              <Link
                to={{ pathname: '/', hash: '#playlists' }}
                onClick={onExplore}
                className="font-p500 rounded-[30px] bg-cream px-[24px] py-[17px] text-[16px] leading-[20.8px] text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                Explore the mixes
              </Link>
            </Magnetic>
          </Reveal>
          <p className="font-p500 mt-[50px] text-[11px] leading-[14.3px] text-ink">LESS SCROLLING. MORE FEELING.</p>
        </div>
        <motion.div
          className="pointer-events-none lg:absolute lg:left-[calc(50%+350px)] lg:top-[103px] lg:w-[430px] max-lg:-mb-[120px] max-lg:mt-[48px] max-lg:ml-auto max-lg:w-[min(380px,80vw)] max-lg:translate-x-[18%]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 120, rotate: 40 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ containerType: 'inline-size' }}
        >
          <Vinyl className="w-full" />
        </motion.div>
      </div>
    </section>
  )
}
