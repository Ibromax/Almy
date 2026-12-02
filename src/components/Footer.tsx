import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LogoMark } from './Brand'
import { NAV_ITEMS } from './Navigation'
import { scrollToHash, scrollToTop } from '@/lib/scroll'

export default function Footer() {
  const location = useLocation()
  const onHome = location.pathname === '/'
  const onSection = (id: string) => (e: MouseEvent) => {
    if (onHome && location.hash === `#${id}`) {
      e.preventDefault()
      scrollToHash(id)
    }
  }
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4.45vw,64px)] pb-[47px] pt-[61px]">
        <div className="flex flex-col gap-[40px] md:flex-row md:justify-between">
          <div>
            <p className="font-p700 text-[clamp(36px,4.4vw,49px)] leading-[1.15] text-cream">Stay in your rhythm.</p>
            <div className="mt-[16px] flex items-start gap-[12px]">
              <LogoMark reversed className="mt-[12px]" />
              <div>
                <p className="font-script text-[48px] leading-[54px] tracking-[-1.4px] text-sun">Almy</p>
                <p className="font-p500 mt-[3px] text-[12px] leading-[16.2px] tracking-[0.3px] text-sage">A little more you.</p>
              </div>
            </div>
            <p className="font-p400 mt-[21px] text-[14px] leading-[18.2px] text-sage">Music for every version of you.</p>
          </div>
          <nav aria-label="Footer" className="md:w-[340px] md:pt-[4px] xl:mr-[36px]">
            <ul className="flex flex-col gap-[18.8px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link to={{ pathname: '/', hash: `#${item.id}` }} onClick={onSection(item.id)} className="font-p500 text-[14px] leading-[18.2px] text-cream transition-colors hover:text-sun">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => scrollToTop()}
                  className="font-p500-symbols text-left text-[14px] leading-[18.2px] text-cream transition-colors hover:text-sun"
                  style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
                >
                  Back to top ↑
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-[16px] h-px w-full bg-olive" />
        <div className="mt-[32px] flex flex-col gap-[12px] pb-[calc(env(safe-area-inset-bottom))] md:flex-row md:items-center md:justify-between">
          <p className="font-p400 text-[12px] leading-[15.6px] text-sage">Listen to yourself. Follow your heart.</p>
          <p className="font-p500 text-[10px] leading-[13px] text-sage md:w-[348px]">MADE FOR THE WAY YOU FEEL.</p>
        </div>
      </div>
    </footer>
  )
}
