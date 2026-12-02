import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const positions = new Map<string, number>()
let activeKey = ''

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToHash(hash: string, smooth = true) {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id) return
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY
  window.scrollTo({ top, behavior: smooth && !prefersReduced() ? 'smooth' : 'auto' })
}

export function scrollToTop(smooth = true) {
  window.scrollTo({ top: 0, behavior: smooth && !prefersReduced() ? 'smooth' : 'auto' })
}

/** Mounted once: remembers scroll per history entry and handles same-page hash links. */
export function useScrollManager() {
  const location = useLocation()
  const prevPath = useRef(location.pathname)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    const onScroll = () => {
      if (activeKey) positions.set(activeKey, window.scrollY)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const samePage = prevPath.current === location.pathname
    prevPath.current = location.pathname
    if (!samePage) return
    activeKey = location.key
    if (location.hash) scrollToHash(location.hash)
  }, [location.key, location.pathname, location.hash])
}

/** Called by each page on mount (after the page transition swaps it in). */
export function usePageScroll() {
  const location = useLocation()
  const navType = useNavigationType()
  useLayoutEffect(() => {
    activeKey = location.key
    const saved = positions.get(location.key)
    if (location.hash) {
      window.scrollTo(0, 0)
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(location.hash, false)))
    } else if (navType === 'POP' && saved !== undefined) {
      window.scrollTo(0, saved)
      requestAnimationFrame(() => window.scrollTo(0, saved))
    } else {
      window.scrollTo(0, 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Section currently in the middle of the viewport. */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')
  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }
    let observer: IntersectionObserver | null = null
    // Sections mount with the page transition; wait a frame so they exist.
    const raf = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id)
          })
        },
        { rootMargin: '-45% 0px -50% 0px' },
      )
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el) observer!.observe(el)
      })
      const hero = document.getElementById('top')
      if (hero) observer.observe(hero)
    })
    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled])
  return active
}
