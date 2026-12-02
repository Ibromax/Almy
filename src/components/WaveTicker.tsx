import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef } from 'react'

type Props = {
  phrases?: string[]
  /** px per second — the Figma loop moves 1017px in 10s */
  speed?: number
  background?: string
  color?: string
  label?: string
}

const DEFAULT_PHRASES = ['MORE FEELING', 'MORE DISCOVERY', 'MORE YOU', 'MORE FEELING']

/**
 * A continuous marquee whose words ride a travelling sine wave.
 * Horizontal velocity is constant; each word's height and tilt come from its on-screen x,
 * so the ribbon undulates like a sound wave without ever jumping at the loop seam.
 */
export default function WaveTicker({ phrases = DEFAULT_PHRASES, speed = 101.7, background = '#ef5a32', color = '#fff9ed', label = 'More feeling, more discovery, more you' }: Props) {
  const reduce = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)

  // One "set" = the phrases separated by slashes, matching the Figma ribbon spacing.
  const tokens = useMemo(() => phrases.flatMap((p) => [...p.split(' ').map((w) => ({ text: w, slash: false })), { text: '/', slash: true }]), [phrases])
  const COPIES = 4

  useEffect(() => {
    const root = rootRef.current
    const row = rowRef.current
    if (!root || !row) return
    const spans = Array.from(row.querySelectorAll<HTMLSpanElement>('[data-w]'))
    let lefts: number[] = []
    let widths: number[] = []
    let setWidth = 0
    let viewW = 0
    const measure = () => {
      spans.forEach((s) => (s.style.transform = 'none'))
      lefts = spans.map((s) => s.offsetLeft)
      widths = spans.map((s) => s.offsetWidth)
      const firstOfSecondSet = spans[tokens.length]
      setWidth = firstOfSecondSet ? firstOfSecondSet.offsetLeft - spans[0].offsetLeft : row.scrollWidth / COPIES
      viewW = root.clientWidth
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)

    if (reduce) {
      // Calm alternative: a still, gently curved line of text.
      spans.forEach((s, i) => {
        const x = lefts[i] + widths[i] / 2
        s.style.transform = `translate3d(0, ${Math.sin(x / 260) * 4}px, 0)`
      })
      return () => {
        ro.disconnect()
        window.removeEventListener('resize', measure)
      }
    }

    let raf = 0
    let start = performance.now()
    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(root)

    const amplitude = () => Math.min(11, Math.max(6, viewW / 130))
    const wavelength = () => Math.max(520, Math.min(980, viewW * 0.62))
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible || !setWidth) return
      const t = (now - start) / 1000
      const shift = (t * speed) % setWidth
      const A = amplitude()
      const L = wavelength()
      const k = (Math.PI * 2) / L
      const phase = t * 1.25
      for (let i = 0; i < spans.length; i++) {
        const x = lefts[i] - shift
        // Wrap whole sets so the strip is always covered — seam positions are identical by construction.
        const cx = x + widths[i] / 2
        const y = A * Math.sin(k * cx - phase) + A * 0.35 * Math.sin(k * 2.3 * cx + phase * 0.6)
        const slope = A * k * Math.cos(k * cx - phase)
        const rot = Math.atan(slope) * (180 / Math.PI) * 0.55
        spans[i].style.transform = `translate3d(${-shift}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`
      }
    }
    raf = requestAnimationFrame(frame)
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else {
        start = performance.now() - 0
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', measure)
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduce, speed, tokens])

  return (
    <div ref={rootRef} className="relative h-[96px] overflow-hidden max-sm:h-[80px]" style={{ background }} role="marquee" aria-label={label}>
      <div ref={rowRef} aria-hidden className="font-p600 absolute left-[64px] top-0 flex h-full items-center whitespace-pre text-[27px] leading-[35.1px] max-sm:left-[20px] max-sm:text-[22px]" style={{ color }}>
        {Array.from({ length: COPIES }).flatMap((_, c) =>
          tokens.map((tok, i) => (
            <span key={`${c}-${i}`} data-w className="inline-block will-change-transform" style={{ marginRight: tok.slash ? '0.5em' : '0.3em', marginLeft: tok.slash ? '0.2em' : 0 }}>
              {tok.text}
            </span>
          )),
        )}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[64px]" style={{ background: `linear-gradient(to right, ${background}, transparent)` }} />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[64px]" style={{ background: `linear-gradient(to left, ${background}, transparent)` }} />
    </div>
  )
}
