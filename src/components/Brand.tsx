import { asset } from '@/lib/assets'

export function LogoMark({ reversed = false, className = '' }: { reversed?: boolean; className?: string }) {
  return <img src={asset(reversed ? '276db.svg' : 'ff22d.svg')} alt="" width={52} height={52} className={`block size-[52px] shrink-0 ${className}`} />
}

export function HeaderLogo() {
  return (
    <span className="flex items-center gap-[4px]">
      <LogoMark className="max-sm:size-[42px]" />
      <span className="font-script text-[48px] leading-[54px] tracking-[-1.4px] text-ink max-sm:text-[38px] max-sm:leading-[44px]">Almy</span>
    </span>
  )
}
