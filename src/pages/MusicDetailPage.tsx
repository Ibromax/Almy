import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAudio, useAudioProgress } from '@/audio/AudioProvider'
import { artists, coverSrc, formatTime, getArtist, getTrack, tracks, tracksByArtist, type Artist, type Track } from '@/data/music'
import { asset } from '@/lib/assets'
import { scrollToHash, usePageScroll } from '@/lib/scroll'
import { useCoverFlight } from '@/components/CoverFlight'
import Equalizer from '@/components/Equalizer'
import MusicCard, { PlayToggle } from '@/components/MusicCard'
import { EASE, LineReveal, Magnetic, Reveal } from '@/components/Motion'
import Picture from '@/components/Picture'
import WaveTicker from '@/components/WaveTicker'
import { Vinyl } from '@/sections/GetAppSection'
import NotFoundPage from './NotFoundPage'

const container = 'mx-auto w-full max-w-[1440px] px-[clamp(20px,4.45vw,64px)]'

function Duration({ track }: { track: Track }) {
  const { track: current } = useAudio()
  const { duration } = useAudioProgress()
  const value = current?.id === track.id && duration ? duration : track.duration
  return <>{formatTime(value)}</>
}

function PlayMixButton({ track }: { track: Track }) {
  const { track: current, isPlaying, isLoading, playTrack, toggle } = useAudio()
  const isCurrent = current?.id === track.id
  const playing = isCurrent && isPlaying
  return (
    <Magnetic>
      <button
        type="button"
        onClick={() => (isCurrent ? toggle() : playTrack(track.id))}
        aria-pressed={playing}
        className="group inline-flex h-[70px] items-center gap-[18px] rounded-[35px] bg-ink pl-[12px] pr-[28px] text-cream transition-colors duration-300 hover:bg-coral"
      >
        <span className="relative flex size-[48px] items-center justify-center rounded-full bg-sun transition-transform duration-500 ease-almy group-hover:scale-105">
          {playing ? (
            <span className="flex gap-[5px]" aria-hidden>
              <span className="block h-[16px] w-[4px] rounded-[1px] bg-ink" />
              <span className="block h-[16px] w-[4px] rounded-[1px] bg-ink" />
            </span>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path d="M6.5 3.5v13L16.5 10 6.5 3.5Z" fill="#23291F" />
            </svg>
          )}
          {isCurrent && isLoading && <span className="absolute inset-[-4px] animate-spin rounded-full border-2 border-sun border-t-transparent" aria-hidden />}
        </span>
        <span className="font-p500 whitespace-nowrap text-[18px] leading-[25.2px]">{playing ? 'Pause the mix' : isCurrent ? 'Resume the mix' : 'Play the mix'}</span>
      </button>
    </Magnetic>
  )
}

function DetailHero({ track, artist }: { track: Track; artist: Artist }) {
  const reduce = useReducedMotion()
  const { flightId } = useCoverFlight()
  const flying = flightId === track.id
  const { track: current, isPlaying } = useAudio()
  const src = coverSrc(track)
  const fade = (delay: number) => ({ initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: EASE, delay } })
  const meta = [
    { label: 'Album / project', value: track.album },
    { label: 'Release', value: track.release },
    { label: 'Genre', value: track.genre },
    { label: 'Duration', value: <Duration track={track} /> },
  ]

  return (
    <section className={`${container} pb-[96px] pt-[40px] max-sm:pb-[72px]`} aria-labelledby="track-title">
      <motion.nav {...fade(0)} aria-label="Breadcrumb" className="font-p600 flex flex-wrap items-center gap-x-[14px] gap-y-[6px] text-[13px] leading-[16.9px] tracking-[2.3px] text-muted max-sm:text-[11px]">
        <Link to={{ pathname: '/', hash: '#playlists' }} className="group inline-flex items-center gap-[8px] transition-colors hover:text-coral">
          <span className="font-inter text-[18px] tracking-normal transition-transform duration-300 group-hover:-translate-x-[4px]">←</span>ALL MIXES
        </Link>
        <span aria-hidden>/</span>
        <span aria-current="page">
          MIX {track.number} / {track.genre.toUpperCase()}
        </span>
      </motion.nav>

      <div className="mt-[48px] grid items-start gap-x-[24px] gap-y-[56px] lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] max-sm:mt-[32px]">
        <div className="lg:pt-[24px]">
          <h1 id="track-title" className="font-p700 -ml-[4px] text-[clamp(48px,7.2vw,96px)] leading-[1.05] tracking-[-0.05em] text-ink">
            <LineReveal immediate delay={0.1} lines={[track.title]} />
          </h1>
          <motion.p
            initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -6, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -2, scale: 1 }}
            transition={{ type: 'spring', stiffness: 140, damping: 14, delay: 0.35 }}
            className="font-script mt-[6px] origin-left text-[clamp(36px,4.6vw,64px)] leading-[1.3] tracking-[-0.03em] text-coral"
          >
            by {artist.name}
          </motion.p>
          <motion.p {...fade(0.5)} className="font-p400 mt-[20px] max-w-[600px] text-[19px] leading-[31.35px] text-muted max-sm:text-[17px] max-sm:leading-[28px]">
            {track.lead}
          </motion.p>
          <motion.div {...fade(0.6)} className="mt-[34px] flex flex-wrap items-center gap-[22px]">
            <PlayMixButton track={track} />
            <a
              href="#artist"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('artist')
              }}
              className="font-p500 rounded-[30px] border border-ink px-[24px] py-[17px] text-[16px] leading-[20.8px] text-ink transition-colors hover:bg-ink hover:text-cream">
              Meet the artist
            </a>
          </motion.div>
          <motion.p {...fade(0.7)} className="font-p400 mt-[18px] text-[12px] leading-[16px] text-muted">
            {track.audioCredit} — used as a playable stand-in for this concept.
          </motion.p>

          <motion.dl {...fade(0.8)} className="mt-[48px] grid max-w-[680px] grid-cols-2 gap-y-[28px] border-t border-line pt-[32px] sm:grid-cols-4">
            {meta.map((m, i) => (
              <div key={m.label} className={`flex flex-col-reverse pr-[12px] ${i % 2 === 1 ? 'border-l border-line pl-[20px]' : ''} ${i > 0 ? 'sm:border-l sm:border-line sm:pl-[20px]' : ''}`}>
                <dt className="font-p400 mt-[9px] text-[12px] leading-[15.6px] text-muted">{m.label}</dt>
                <dd className="font-p600 text-[18px] leading-[24px] text-ink">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative">
          <motion.div
            data-flight-target={track.id}
            className="relative aspect-square w-full overflow-hidden rounded-b-[32px] rounded-t-[min(210px,40vw)] bg-line"
            style={{ opacity: flying ? 0 : 1 }}
            initial={reduce || flying ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
          >
            <Picture png={src.png} webp={src.webp} loading="eager" fetchPriority="high" alt={`${track.title} cover artwork`} className="size-full object-cover" />
          </motion.div>
          <motion.div
            className="absolute -right-[8px] -top-[19px] size-[130px] max-sm:size-[100px]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.9 }}
          >
            <div className="almy-bob relative size-full">
              <img src={asset('16ba1.svg')} alt="" width={130} height={130} className="block size-full" />
              <img src={asset('1fad5.svg')} alt="" width={12} height={12} className="absolute left-[45.4%] top-[13%] size-[9.2%]" />
              <p className="font-p600 absolute inset-x-[8px] top-[33%] text-center text-[13px] leading-[17px] text-ink max-sm:text-[10px] max-sm:leading-[13px]">
                MIX {track.number}
                <br />
                {track.genre.toUpperCase()}
              </p>
            </div>
          </motion.div>
          <motion.div {...fade(1)} className="mt-[28px] flex flex-wrap items-center gap-x-[28px] gap-y-[10px]">
            <Equalizer />
            <p className="font-p600 text-[12px] leading-[15.6px] text-muted">{current?.id === track.id && isPlaying ? 'NOW PLAYING — FEEL IT.' : track.mood.toUpperCase()}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function AboutTheMusic({ track }: { track: Track }) {
  return (
    <section aria-labelledby="about-music" className="bg-cream">
      <div className={`${container} grid gap-x-[clamp(40px,7.5vw,108px)] gap-y-[48px] pb-[120px] pt-[110px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] max-sm:pb-[80px] max-sm:pt-[72px]`}>
        <div className="lg:sticky lg:top-[110px] lg:self-start">
          <Reveal y={12}>
            <p className="font-p600 text-[12px] leading-[15.6px] text-muted">01 / ABOUT THE MUSIC</p>
          </Reveal>
          <h2 id="about-music" className="font-p700 mt-[28px] text-[clamp(38px,3.75vw,54px)] leading-[1.13] tracking-[-2px] text-ink">
            <LineReveal lines={['The story behind', `${track.title}.`]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="font-p400 mt-[32px] max-w-[520px] text-[17px] leading-[29.75px] text-muted">{track.lead}</p>
          </Reveal>
        </div>
        <ol className="flex flex-col gap-[36px]">
          {track.story.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.05} y={20} className="flex flex-col gap-[14px]">
              <div className="h-px w-full bg-line" />
              <div className="flex items-start gap-[17px]">
                <p className="font-p600 w-[38px] shrink-0 pt-[4px] text-[12px] leading-[15.6px] text-coral">0{i + 1}</p>
                <div className="flex flex-col gap-[6px]">
                  <p className="font-p600 text-[11px] leading-[14px] tracking-[2px] text-muted">{s.label.toUpperCase()}</p>
                  <p className="font-p600 text-[22px] leading-[28px] text-ink">{s.title}</p>
                  <p className="font-p400 max-w-[560px] text-[15px] leading-[25px] text-muted">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ArtistProfile({ artist, track }: { artist: Artist; track: Track }) {
  const reduce = useReducedMotion()
  const more = tracksByArtist(artist.id)
  return (
    <section id="artist" aria-labelledby="artist-name" className="scroll-mt-[80px] bg-ink text-cream">
      <div className={`${container} grid items-start gap-x-[clamp(40px,7.5vw,108px)] gap-y-[48px] pb-[120px] pt-[110px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] max-sm:pb-[80px] max-sm:pt-[72px]`}>
        <motion.div
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] rounded-tl-[min(220px,36vw)]"
          initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0% 100% 0% 0%)' }}
          whileInView={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div className="size-full" initial={reduce ? undefined : { scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }}>
            <Picture webp={artist.portrait} alt={`Portrait of ${artist.name}`} className="size-full object-cover" />
          </motion.div>
        </motion.div>

        <div>
          <Reveal y={12}>
            <p className="font-p600 text-[12px] leading-[15.6px] text-sun">02 / THE ARTIST</p>
          </Reveal>
          <h2 id="artist-name" className="font-p700 mt-[28px] text-[clamp(44px,4.6vw,66px)] leading-[1.05] tracking-[-2px]">
            <LineReveal lines={[artist.name]} />
          </h2>
          <Reveal delay={0.08}>
            <p className="font-p500 mt-[12px] text-[14px] leading-[18.2px] text-sage">
              {artist.role} · {artist.base}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="font-p400 mt-[32px] text-[19px] leading-[31px] text-cream">{artist.bio}</p>
            <p className="font-p400 mt-[20px] text-[15px] leading-[26px] text-mist">{artist.background}</p>
          </Reveal>

          <div className="mt-[44px] grid gap-[36px] sm:grid-cols-2">
            <Reveal delay={0.05}>
              <p className="font-p600 text-[11px] leading-[14px] tracking-[2px] text-sun">GENRES</p>
              <ul className="mt-[14px] flex flex-wrap gap-[8px]">
                {artist.genres.map((g) => (
                  <li key={g} className="font-p500 rounded-[30px] border border-olive px-[14px] py-[7px] text-[13px] leading-[17px] text-cream">
                    {g}
                  </li>
                ))}
              </ul>
              <p className="font-p600 mt-[28px] text-[11px] leading-[14px] tracking-[2px] text-sun">INFLUENCES</p>
              <ul className="mt-[14px] flex flex-col gap-[8px]">
                {artist.influences.map((g) => (
                  <li key={g} className="font-p400 text-[14px] leading-[20px] text-mist">
                    {g}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="font-p600 text-[11px] leading-[14px] tracking-[2px] text-sun">ON ALMY</p>
              <ul className="mt-[14px] flex flex-col gap-[14px]">
                {artist.highlights.map((h) => (
                  <li key={h} className="font-p400 flex gap-[12px] text-[14px] leading-[21px] text-mist">
                    <span aria-hidden className="mt-[7px] size-[7px] shrink-0 rounded-full bg-coral" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-[48px]">
            <p className="font-p600 text-[11px] leading-[14px] tracking-[2px] text-sun">MORE FROM {artist.name.toUpperCase()}</p>
            <ul className="mt-[16px] flex flex-col">
              {more.map((t) => {
                const c = coverSrc(t)
                return (
                  <li key={t.id} className="group flex items-center gap-[16px] border-t border-olive py-[14px] last:border-b">
                    <span className="block size-[56px] shrink-0 overflow-hidden rounded-[10px]">
                      <Picture png={c.png} webp={c.webp} className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0 flex-1">
                      {t.id === track.id ? (
                        <span className="font-p600 block text-[16px] leading-[21px] text-sun">{t.title} · you’re here</span>
                      ) : (
                        <Link to={`/music/${t.id}`} className="font-p600 block text-[16px] leading-[21px] text-cream hover:text-sun">
                          {t.title}
                        </Link>
                      )}
                      <span className="font-p400 mt-[3px] block text-[12px] leading-[16px] text-sage">
                        {t.cardLabel} · <Duration track={t} />
                      </span>
                    </span>
                    <PlayToggle track={t} size={44} />
                  </li>
                )
              })}
            </ul>
          </Reveal>
          <p className="font-p400 mt-[28px] text-[11px] leading-[14.3px] text-sage">Illustrative artist profile created for the Almy concept — not a real-world biography.</p>
        </div>
      </div>
    </section>
  )
}

function CreativeDirection({ track }: { track: Track }) {
  const reduce = useReducedMotion()
  const src = coverSrc(track)
  const blocks = [
    { label: 'Visual identity', body: track.artwork.identity },
    { label: 'Interpretation', body: track.artwork.interpretation },
    { label: 'Creative inspiration', body: track.artwork.inspiration },
    { label: 'Artwork × music', body: track.artwork.connection },
  ]
  return (
    <section aria-labelledby="artwork-title" className="overflow-hidden bg-sun">
      <div className={`${container} grid items-center gap-x-[clamp(40px,7.5vw,108px)] gap-y-[64px] pb-[120px] pt-[100px] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] max-sm:pb-[88px] max-sm:pt-[72px]`}>
        <div>
          <Reveal y={12}>
            <p className="font-p600 text-[13px] leading-[16.9px] text-ink">03 / ARTWORK & CREATIVE DIRECTION</p>
          </Reveal>
          <h2 id="artwork-title" className="font-p700 -ml-[3px] mt-[32px] text-[clamp(38px,4.05vw,58px)] leading-[1.14] tracking-[-2.5px] text-ink">
            <LineReveal lines={[track.artwork.headline]} />
          </h2>
          <dl className="mt-[48px] grid gap-x-[40px] gap-y-[32px] sm:grid-cols-2">
            {blocks.map((b, i) => (
              <Reveal key={b.label} delay={i * 0.06} y={18}>
                <div className="h-px w-full bg-ink/20" />
                <dt className="font-p600 mt-[14px] text-[11px] leading-[14px] tracking-[2px] text-ink">{b.label.toUpperCase()}</dt>
                <dd className="font-p400 mt-[8px] text-[15px] leading-[24px] text-ink/85">{b.body}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.1} className="mt-[44px]">
            <p className="font-p600 text-[11px] leading-[14px] tracking-[2px] text-ink">PALETTE</p>
            <ul className="mt-[16px] flex flex-wrap gap-[18px]">
              {track.artwork.palette.map((p) => (
                <li key={p.hex} className="flex items-center gap-[10px]">
                  <span className="block size-[40px] rounded-full border border-ink/15" style={{ background: p.hex }} />
                  <span>
                    <span className="font-p600 block text-[13px] leading-[16px] text-ink">{p.name}</span>
                    <span className="font-p400 block text-[11px] uppercase leading-[14px] text-ink/70">{p.hex}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] max-lg:pr-[14%]">
          <motion.div
            className="absolute right-[-18%] top-1/2 w-[86%] -translate-y-1/2 max-lg:right-[-4%]"
            style={{ containerType: 'inline-size' }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -80, rotate: -60 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
          >
            <Vinyl className="w-full" />
          </motion.div>
          <Reveal y={40} className="relative">
            <div className="aspect-square w-full -rotate-3 overflow-hidden rounded-[24px] shadow-[0px_30px_60px_0px_rgba(31,36,20,0.25)] transition-transform duration-700 ease-almy hover:rotate-0">
              <Picture png={src.png} webp={src.webp} alt={`${track.title} artwork, full size`} className="size-full object-cover" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function RelatedDiscoveries({ track, artist }: { track: Track; artist: Artist }) {
  const related = track.related.map((id) => getTrack(id)).filter(Boolean) as Track[]
  const otherArtists = artists.filter((a) => a.id !== artist.id)
  return (
    <section aria-labelledby="related-title" className="bg-ink text-cream">
      <div className={`${container} pb-[110px] pt-[100px] max-sm:pb-[80px] max-sm:pt-[72px]`}>
        <div className="text-center">
          <Reveal y={12}>
            <p className="font-p600 text-[12px] leading-[15.6px] text-sun">04 / RELATED DISCOVERIES</p>
          </Reveal>
          <h2 id="related-title" className="font-p700 mx-auto mt-[22px] max-w-[920px] text-[clamp(38px,4.3vw,62px)] leading-[1.1] tracking-[-2px]">
            <LineReveal lines={['If this feels right,', 'try these next.']} />
          </h2>
        </div>
        <ul className="mt-[64px] flex flex-wrap justify-center gap-[32px]">
          {related.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 0.08} y={40} style={{ rotate: (i - 1) * 4 }}>
              <MusicCard track={t} />
            </Reveal>
          ))}
        </ul>

        <div className="mt-[100px]">
          <Reveal y={12}>
            <p className="font-p600 text-[11px] leading-[14px] tracking-[2px] text-sun">ARTISTS IN YOUR ORBIT</p>
          </Reveal>
          <ul className="mt-[20px] grid gap-[24px] md:grid-cols-3">
            {otherArtists.map((a, i) => {
              const first = tracksByArtist(a.id)[0]
              return (
                <Reveal as="li" key={a.id} delay={i * 0.08} y={30}>
                  <Link to={`/music/${first.id}`} className="group relative flex h-[220px] overflow-hidden rounded-[24px] text-ink transition-transform duration-500 ease-almy hover:-translate-y-[6px]" style={{ background: a.accent }}>
                    <div className="relative z-10 flex flex-1 flex-col justify-between p-[28px] pr-[44%]">
                      <div>
                        <p className="font-p600 text-[22px] leading-[27px]">{a.name}</p>
                        <p className="font-p400 mt-[6px] text-[12px] leading-[16px] text-ink/75">{a.role}</p>
                      </div>
                      <p className="font-p500 inline-flex items-center gap-[8px] text-[13px] leading-[17px]">
                        Hear {first.title}
                        <span className="font-inter transition-transform duration-300 group-hover:translate-x-[4px]">→</span>
                      </p>
                    </div>
                    <div className="absolute bottom-0 right-0 top-0 w-[42%] overflow-hidden rounded-tl-[120px]">
                      <Picture webp={a.portrait} alt="" className="size-full object-cover transition-transform duration-700 ease-almy group-hover:scale-105" />
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function MixPager({ track }: { track: Track }) {
  const i = tracks.findIndex((t) => t.id === track.id)
  const prev = tracks[(i - 1 + tracks.length) % tracks.length]
  const next = tracks[(i + 1) % tracks.length]
  return (
    <nav aria-label="More mixes" className="bg-cream">
      <div className={`${container} grid gap-[1px] py-[56px] sm:grid-cols-2`}>
        {[
          { t: prev, label: 'Previous mix', align: 'items-start text-left', arrow: '←' },
          { t: next, label: 'Next mix', align: 'items-end text-right max-sm:items-start max-sm:text-left', arrow: '→' },
        ].map(({ t, label, align, arrow }) => (
          <Link key={label} to={`/music/${t.id}`} className={`group flex flex-col gap-[10px] rounded-[24px] p-[24px] transition-colors hover:bg-pistachio ${align}`}>
            <span className="font-p600 text-[12px] leading-[15.6px] tracking-[2px] text-muted">
              {arrow === '←' && <span className="font-inter mr-[8px] tracking-normal">{arrow}</span>}
              {label.toUpperCase()}
              {arrow === '→' && <span className="font-inter ml-[8px] tracking-normal">{arrow}</span>}
            </span>
            <span className="font-p700 text-[clamp(30px,3.4vw,46px)] leading-[1.1] tracking-[-1.5px] text-ink transition-colors group-hover:text-coral">{t.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default function MusicDetailPage() {
  usePageScroll()
  const { id } = useParams()
  const track = getTrack(id)
  const artist = track ? getArtist(track.artistId) : null

  useEffect(() => {
    if (track && artist) document.title = `${track.title} — ${artist.name} · Almy`
  }, [track, artist])

  const keywords = useMemo(() => track?.keywords ?? [], [track])

  if (!track || !artist) return <NotFoundPage />

  return (
    <article>
      <DetailHero track={track} artist={artist} />
      <WaveTicker phrases={keywords} label={keywords.join(', ')} />
      <AboutTheMusic track={track} />
      <ArtistProfile artist={artist} track={track} />
      <CreativeDirection track={track} />
      <RelatedDiscoveries track={track} artist={artist} />
      <MixPager track={track} />
    </article>
  )
}
