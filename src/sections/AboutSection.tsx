import { motion, useReducedMotion } from 'motion/react'
import { asset } from '@/lib/assets'
import { LineReveal, Reveal } from '@/components/Motion'
import Picture from '@/components/Picture'

export const FEATURE_ROW_DIVIDER = 'h-px w-full bg-line'

const FEATURES = [
  { n: '01', title: 'Find your feeling', copy: 'A mix for every mood, from slow mornings to late nights.' },
  { n: '02', title: 'Make room for discovery', copy: 'Meet the sounds you didn’t know you were missing.' },
  { n: '03', title: 'Take a little joy with you', copy: 'Your soundtrack, wherever the day takes you.' },
]

export function FeatureList({ items }: { items: { n: string; title: string; copy: string }[] }) {
  return (
    <ol className="flex flex-col gap-[32px]">
      {items.map((f, i) => (
        <Reveal as="li" key={f.n} delay={0.08 * i} y={18} className="flex flex-col gap-[11px]">
          <div className={FEATURE_ROW_DIVIDER} />
          <div className="flex items-start gap-[17px]">
            <p className="font-p600 w-[38px] shrink-0 pt-[4px] text-[12px] leading-[15.6px] text-coral">{f.n}</p>
            <div className="flex flex-col gap-[4px]">
              <p className="font-p600 text-[18px] leading-[23.4px] text-ink">{f.title}</p>
              <p className="font-p400 text-[13px] leading-[16.9px] text-muted">{f.copy}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}

export default function AboutSection() {
  const reduce = useReducedMotion()
  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream">
      <div className="mx-auto grid max-w-[1440px] items-center gap-x-[clamp(40px,7.5vw,108px)] gap-y-[48px] px-[clamp(20px,4.45vw,64px)] pb-[130px] pt-[100px] lg:grid-cols-[minmax(0,568fr)_minmax(0,650fr)] max-sm:pb-[88px] max-sm:pt-[72px]">
        <motion.div
          className="relative aspect-[568/530] w-full overflow-hidden rounded-[32px] rounded-tl-[min(220px,36vw)]"
          initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0% 100% 0% 0%)' }}
          whileInView={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div className="size-full" initial={reduce ? undefined : { scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
            <Picture png={asset('341f4.png')} webp={asset('341f4.webp')} alt="Two friends in headphones laughing together on a sunny rooftop" className="size-full object-cover" />
          </motion.div>
        </motion.div>

        <div className="flex flex-col gap-[32px]">
          <div className="flex flex-col gap-[28px]">
            <Reveal y={12}>
              <p className="font-p600 text-[12px] leading-[15.6px] text-muted">01 / THE WAY WE LISTEN</p>
            </Reveal>
            <h2 id="about-title" className="font-p700 text-[clamp(38px,3.75vw,54px)] leading-[1.13] tracking-[-2px] text-ink">
              <LineReveal lines={['More than music.', 'Meet Almy.']} />
            </h2>
          </div>
          <Reveal delay={0.15} className="max-w-[604px]">
            <p className="font-p400 text-[17px] leading-[29.75px] text-muted">
              For the walk home. The kitchen dance. The quiet reset.
              <br className="max-sm:hidden" /> We believe the right song can change the way a moment feels.
            </p>
          </Reveal>
          <div className="max-w-[604px]">
            <FeatureList items={FEATURES} />
          </div>
        </div>
      </div>
    </section>
  )
}
