import { Link } from 'react-router-dom'
import { usePageScroll } from '@/lib/scroll'
import { Vinyl } from '@/sections/GetAppSection'

export default function NotFoundPage() {
  usePageScroll()
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col items-start gap-[28px] overflow-hidden px-[clamp(20px,4.45vw,64px)] pb-[120px] pt-[80px] md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-p600 text-[13px] leading-[16.9px] tracking-[2.3px] text-muted">404 / SKIPPED A BEAT</p>
        <h1 className="font-p700 mt-[24px] text-[clamp(44px,6vw,74px)] leading-[1.1] tracking-[-0.05em]">This page is off the record.</h1>
        <p className="font-p400 mt-[20px] max-w-[520px] text-[19px] leading-[31px] text-muted">The track you were looking for isn’t here. Find your next feeling in the mixes instead.</p>
        <Link to={{ pathname: '/', hash: '#playlists' }} className="font-p500 mt-[34px] inline-flex rounded-[35px] bg-ink px-[28px] py-[22px] text-[18px] leading-[25px] text-cream transition-colors hover:bg-coral">
          Explore the mixes
        </Link>
      </div>
      <div className="w-[min(360px,70vw)] shrink-0" style={{ containerType: 'inline-size' }}>
        <Vinyl className="w-full" />
      </div>
    </section>
  )
}
