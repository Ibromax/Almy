import MusicArc from '@/components/MusicArc'
import { LineReveal, Reveal } from '@/components/Motion'

export default function PlaylistOrbitSection() {
  return (
    <section id="playlists" aria-labelledby="playlists-title" className="overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1440px] pb-[61px] pt-[75px] max-sm:pb-[56px] max-sm:pt-[64px]">
        <div className="px-[20px] text-center">
          <Reveal y={12}>
            <p className="font-p600 text-[12px] leading-[15.6px] text-sun">02 / FIND YOUR NEXT FEELING</p>
          </Reveal>
          <h2 id="playlists-title" className="font-p700 mx-auto mt-[22px] max-w-[920px] text-[clamp(40px,4.3vw,62px)] leading-[1.1] tracking-[-2px] text-cream">
            <LineReveal lines={['There’s a mix', 'for every you.']} />
          </h2>
        </div>
        <Reveal y={40} className="mt-[60px] max-sm:mt-[40px]">
          <MusicArc />
        </Reveal>
        <div className="mt-[28px] px-[20px] text-center">
          <p className="font-p400 text-[15px] leading-[19.5px] text-mist">Tap play on a mix. Let the rest of the world wait.</p>
          <p className="font-p500 mt-[28px] whitespace-pre-wrap text-[10px] leading-[13px] text-lichen">{`CURATED MOODS   /   ALWAYS IN YOUR ORBIT`}</p>
        </div>
      </div>
    </section>
  )
}
