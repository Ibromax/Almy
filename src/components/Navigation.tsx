import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HeaderLogo, LogoMark } from './Brand'
import { Magnetic } from './Motion'
import { scrollToHash, scrollToTop, useActiveSection } from '@/lib/scroll'

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'stories', label: 'Stories' },
] as const

function useNavState() {
  const location = useLocation()
  const onHome = location.pathname === '/'
  const section = useActiveSection(['about', 'playlists', 'stories', 'get-app'], onHome)
  const active = onHome ? section : location.pathname.startsWith('/music') ? 'playlists' : null
  // Same-page links scroll immediately; the router records the hash in history.
  const onSectionClick = (id: string) => (e: MouseEvent) => {
    if (!onHome) return
    if (location.hash === `#${id}`) {
      e.preventDefault()
      scrollToHash(id)
    }
  }
  return { active, onHome, onSectionClick }
}

function NavLinks({ variant, active, onSectionClick }: { variant: 'header' | 'pill'; active: string | null; onSectionClick: (id: string) => (e: MouseEvent) => void }) {
  return (
    <ul className={`flex items-center ${variant === 'header' ? 'gap-[clamp(28px,3.4vw,54px)]' : 'gap-[6px]'}`}>
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id
        return (
          <li key={item.id}>
            <Link
              to={{ pathname: '/', hash: `#${item.id}` }}
              onClick={onSectionClick(item.id)}
              aria-current={isActive ? 'true' : undefined}
              className={`font-p500 relative isolate block text-[14px] leading-[18.2px] transition-colors ${variant === 'header' ? 'py-[8px] text-ink hover:text-coral' : `rounded-[30px] px-[14px] py-[9px] ${isActive ? 'text-cream' : 'text-ink hover:text-coral'}`}`}
            >
              {variant === 'pill' && isActive && <motion.span layoutId="nav-pill-active" className="absolute inset-0 -z-10 rounded-[30px] bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="relative">{item.label}</span>
              {variant === 'header' && isActive && (
                <motion.span layoutId="nav-header-active" className="absolute -bottom-[6px] left-1/2 size-[6px] -translate-x-1/2 rounded-full bg-coral" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function GetAppButton({ onSectionClick, compact = false }: { onSectionClick: (id: string) => (e: MouseEvent) => void; compact?: boolean }) {
  return (
    <Magnetic>
      <Link
        to={{ pathname: '/', hash: '#get-app' }}
        onClick={onSectionClick('get-app')}
        className={`font-p500 inline-flex items-center justify-center whitespace-nowrap rounded-[30px] bg-ink text-cream transition-colors hover:bg-coral ${compact ? 'px-[18px] py-[10px] text-[14px] leading-[18.2px]' : 'px-[24px] py-[17px] text-[16px] leading-[20.8px]'}`}
      >
        Get the app
      </Link>
    </Magnetic>
  )
}

function MenuButton({ open, onClick, light = false }: { open: boolean; onClick: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className={`relative flex size-[48px] items-center justify-center rounded-full ${light ? 'bg-cream text-ink' : 'bg-ink text-cream'}`}
    >
      <span className="relative block h-[12px] w-[18px]">
        <span className={`absolute left-0 block h-[2px] w-full rounded bg-current transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
        <span className={`absolute left-0 block h-[2px] w-full rounded bg-current transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
      </span>
    </button>
  )
}

export default function Navigation() {
  const { active, onHome, onSectionClick } = useNavState()
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const reduce = useReducedMotion()
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.key])

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const onLogo = (e: MouseEvent) => {
    if (onHome && !location.hash) {
      e.preventDefault()
      scrollToTop()
    }
  }

  return (
    <>
      <header className="relative z-30 mx-auto w-full max-w-[1440px] px-[clamp(20px,4.45vw,64px)]">
        <div className="flex h-[111px] items-center justify-between max-sm:h-[88px]">
          <Link to="/" onClick={onLogo} aria-label="Almy home" className="rounded-[8px]">
            <HeaderLogo />
          </Link>
          <nav aria-label="Primary" className="ml-auto mr-[clamp(32px,16.3vw,235px)] max-lg:hidden">
            <NavLinks variant="header" active={active} onSectionClick={onSectionClick} />
          </nav>
          <div className="mr-[clamp(0px,3.6vw,52px)] max-lg:hidden">
            <GetAppButton onSectionClick={onSectionClick} />
          </div>
          <div className="lg:hidden">
            <MenuButton open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </div>
        <div className="h-px w-full bg-line" />
      </header>

      {/* Compact floating navigation once the header has scrolled away */}
      <AnimatePresence>
        {compact && !menuOpen && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed left-1/2 top-[max(12px,env(safe-area-inset-top))] z-40 -translate-x-1/2"
          >
            <div className="flex items-center gap-[10px] rounded-[40px] border border-line bg-cream/85 p-[6px] pl-[10px] shadow-[0px_14px_28px_0px_rgba(31,36,20,0.12)] backdrop-blur-md">
              <Link to="/" onClick={onLogo} aria-label="Almy home" className="rounded-full">
                <LogoMark className="!size-[36px]" />
              </Link>
              <nav aria-label="Primary compact" className="max-md:hidden">
                <NavLinks variant="pill" active={active} onSectionClick={onSectionClick} />
              </nav>
              <span className="max-md:hidden">
                <GetAppButton onSectionClick={onSectionClick} compact />
              </span>
              <span className="md:hidden">
                <MenuButton open={menuOpen} onClick={() => setMenuOpen(true)} />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] flex flex-col bg-ink px-[24px] pb-[max(32px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] text-cream"
            initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-script text-[38px] leading-[44px] tracking-[-1.4px] text-sun">Almy</span>
              <MenuButton open onClick={() => setMenuOpen(false)} light />
            </div>
            <motion.ul className="mt-[56px] flex flex-col gap-[8px]" initial="hide" animate="show" transition={{ staggerChildren: 0.07, delayChildren: 0.2 }}>
              {[...NAV_ITEMS, { id: 'get-app', label: 'Get the app' }].map((item, i) => (
                <motion.li key={item.id} variants={{ hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <Link
                    to={{ pathname: '/', hash: `#${item.id}` }}
                    onClick={(e) => {
                      onSectionClick(item.id)(e)
                      setMenuOpen(false)
                    }}
                    className="font-p700 flex items-baseline gap-[16px] border-b border-olive py-[14px] text-[40px] leading-[48px] tracking-[-1.5px]"
                  >
                    <span className="font-p600 text-[12px] leading-[15.6px] tracking-normal text-sun">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <p className="font-p400 mt-auto text-[14px] leading-[18.2px] text-sage">Listen to yourself. Follow your heart.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
