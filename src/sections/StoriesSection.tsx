import { asset } from '@/lib/assets'
import { LineReveal, Reveal } from '@/components/Motion'
import Picture from '@/components/Picture'

type Story = {
  name: string
  initial: string
  type: string
  quote: string
  bg: string
  avatar: string
  shape: string
  photo: { png: string; webp: string; className: string }
  dot?: boolean
}

const STORIES: Story[] = [
  {
    name: 'Maya',
    initial: 'M',
    type: 'The everyday soundtrack',
    quote: '“My walk home used to be a commute. Now it’s my favorite part of the day.”',
    bg: '#f9cf47',
    avatar: 'ae07b.svg',
    shape: '339de.svg',
    photo: { png: '1cc05.png', webp: '1cc05.webp', className: 'right-0 bottom-0 h-[200px] w-[151px]' },
    dot: true,
  },
  {
    name: 'Queen',
    initial: 'Q',
    type: 'The slow-morning listener',
    quote: '“There’s a mix for every version of me. Even the Sunday-do-nothing version.”',
    bg: '#e8ebcd',
    avatar: '3c2d2.svg',
    shape: '4b21c.svg',
    photo: { png: '9bbee.png', webp: '9bbee.webp', className: '-right-[4.685px] bottom-0 h-[200px] w-[150.685px]' },
  },
  {
    name: 'Sam',
    initial: 'S',
    type: 'The kitchen headliner',
    quote: '“One good song and suddenly the whole kitchen is a dance floor.”',
    bg: '#f2d5c7',
    avatar: '3c2d2.svg',
    shape: '1309f.svg',
    photo: { png: 'df457.png', webp: 'df457.webp', className: '-right-[40px] bottom-0 h-[299px] w-[225px]' },
  },
]

export default function StoriesSection() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="bg-cream">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4.45vw,64px)] pb-[75px] pt-[74px]">
        <Reveal y={12}>
          <p className="font-p600 text-[12px] leading-[15.6px] text-muted">03 / GOOD COMPANY</p>
        </Reveal>
        <h2 id="stories-title" className="font-p700 -ml-[3px] mt-[21px] text-[clamp(36px,3.55vw,51px)] leading-[1.15] tracking-[-1.8px] text-ink">
          <LineReveal lines={['Good music. Great company.']} />
        </h2>
        <Reveal delay={0.1}>
          <p className="font-p400 mt-[19px] text-[17px] leading-[22.1px] text-muted">Different days. Different people. The same feeling when the right song comes on.</p>
        </Reveal>

        <ul className="mt-[58px] grid gap-[24px] md:grid-cols-2 xl:grid-cols-3">
          {STORIES.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.1} y={36}>
              <figure className="group relative h-[302px] overflow-hidden rounded-[24px] transition-transform duration-500 ease-almy hover:-translate-y-[6px]" style={{ background: s.bg }}>
                <blockquote className="font-p500 absolute left-[28px] top-[32px] w-[min(365px,calc(100%-56px))] text-[23px] leading-[34.5px] text-ink max-sm:text-[20px] max-sm:leading-[30px]">
                  <p>{s.quote}</p>
                </blockquote>
                <img src={asset(s.shape)} alt="" aria-hidden className="pointer-events-none absolute -bottom-[18.81px] -right-[13.73px] h-[171.266px] w-[206.139px] max-w-none transition-transform duration-700 ease-almy group-hover:scale-105" />
                {s.dot && <img src={asset('8ab12.svg')} alt="" aria-hidden className="pointer-events-none absolute right-[63.39px] top-[146px] h-[10px] w-[9.612px] max-w-none" />}
                <Picture png={asset(s.photo.png)} webp={asset(s.photo.webp)} className={`pointer-events-none absolute max-w-none object-cover transition-transform duration-700 ease-almy group-hover:-translate-y-[4px] ${s.photo.className}`} />
                <figcaption className="absolute left-[28px] top-[228px] flex items-start gap-[14px]">
                  <span className="relative mt-[2px] block size-[44px] shrink-0">
                    <img src={asset(s.avatar)} alt="" aria-hidden width={44} height={44} className="block size-full" />
                    <span className="font-p600 absolute inset-0 pt-[9px] text-center text-[18px] leading-[23.4px] text-cream">{s.initial}</span>
                  </span>
                  <span>
                    <span className="font-p600 block text-[15px] leading-[19.5px] text-ink">{s.name}</span>
                    <span className="font-p400 mt-[5.5px] block text-[11px] leading-[14.3px] text-muted">{s.type}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        <p className="font-p400 mt-[38px] text-[11px] leading-[14.3px] text-muted">Illustrative listener stories for this concept.</p>
      </div>
    </section>
  )
}
