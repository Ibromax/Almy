import { animate, useReducedMotion } from 'motion/react'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { coverSrc, getTrack } from '@/data/music'
import Picture from './Picture'

type Flight = { id: string; rect: DOMRect; rotate: number }
type Ctx = { flightId: string | null; launch: (trackId: string, from: HTMLElement, rotate?: number, scale?: number) => boolean }

const FlightCtx = createContext<Ctx>({ flightId: null, launch: () => false })
export const useCoverFlight = () => useContext(FlightCtx)

/**
 * Carries a card's artwork across the route change so the selected mix keeps its identity:
 * the cover lifts from the orbit, waits for the detail page, then settles into its hero artwork slot.
 */
export function CoverFlightProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const [flight, setFlight] = useState<Flight | null>(null)
  const [landed, setLanded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const launch = useCallback(
    (trackId: string, from: HTMLElement, rotate = 0, scale = 1) => {
      if (reduce) return false
      // The bounding-box centre is rotation-invariant; the layout size times the stage scale is the visual size.
      const r = from.getBoundingClientRect()
      const width = from.offsetWidth * scale
      const height = from.offsetHeight * scale
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      setLanded(false)
      setFlight({ id: trackId, rect: new DOMRect(cx - width / 2, cy - height / 2, width, height), rotate })
      return true
    },
    [reduce],
  )

  useEffect(() => {
    if (!flight || !ref.current) return
    const el = ref.current
    let raf = 0
    let cancelled = false
    const started = performance.now()
    let last: DOMRect | null = null
    let stableFrames = 0

    // Explicit keyframes so the lift unwinds the card's own tilt rather than spinning the long way round.
    animate(el, { rotate: [flight.rotate, 0], scale: [1, 1.06] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] })

    const finish = () => {
      animate(el, { opacity: 0 }, { duration: 0.25 }).then(() => {
        if (!cancelled) setFlight(null)
      })
    }

    const seek = () => {
      if (cancelled) return
      const target = document.querySelector<HTMLElement>(`[data-flight-target="${flight.id}"]`)
      if (target) {
        const t = target.getBoundingClientRect()
        if (last && Math.abs(last.top - t.top) < 0.5 && Math.abs(last.left - t.left) < 0.5 && Math.abs(last.width - t.width) < 0.5) stableFrames++
        else stableFrames = 0
        last = t
        if (stableFrames > 3 || performance.now() - started > 1800) {
          const radius = getComputedStyle(target).borderRadius
          animate(
            el,
            { left: t.left, top: t.top, width: t.width, height: t.height, scale: 1, rotate: 0, borderRadius: radius },
            { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
          ).then(() => {
            if (cancelled) return
            setLanded(true)
            requestAnimationFrame(finish)
          })
          return
        }
      } else if (performance.now() - started > 2200) {
        setLanded(true)
        finish()
        return
      }
      raf = requestAnimationFrame(seek)
    }
    raf = requestAnimationFrame(seek)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [flight])

  const track = flight ? getTrack(flight.id) : null
  const src = track ? coverSrc(track) : null

  return (
    <FlightCtx.Provider value={{ flightId: flight && !landed ? flight.id : null, launch }}>
      {children}
      {flight && src && (
        <div
          ref={ref}
          aria-hidden
          className="pointer-events-none fixed z-70 overflow-hidden shadow-[0px_30px_60px_0px_rgba(31,36,20,0.28)]"
          style={{ left: flight.rect.left, top: flight.rect.top, width: flight.rect.width, height: flight.rect.height, borderRadius: 13, transform: `rotate(${flight.rotate}deg)` }}
        >
          <Picture png={src.png} webp={src.webp} loading="eager" className="size-full object-cover" />
        </div>
      )}
    </FlightCtx.Provider>
  )
}
