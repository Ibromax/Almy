import { useReducedMotion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { tracks } from '@/data/music'
import MusicCard from './MusicCard'

// Geometry measured from the Figma "Playlist orbit" steps (1440 × 540 stage):
// neighbouring cards sit 288px apart, drop 29·k² px along the arc and tilt 9° per step.
const STAGE_W = 1440
const STAGE_H = 540
const CENTER_X = 720
const CENTER_Y = 203
const STEP_X = 288
const DROP = 29
const TILT = 9
const CARD_W = 236
const CARD_H = 318
/** One step every ~3.05s (2.8s transition + 0.25s delay in the prototype) */
const BASE_SPEED = 1 / 3.05
const HALF = tracks.length / 2

const easeOut = (t: number) => {
  // cubic-bezier(0, 0, 0.58, 1) approximation from the prototype's prev/next transition
  return 1 - Math.pow(1 - t, 2.4)
}

function wrap(t: number) {
  const n = tracks.length
  return ((((t + HALF) % n) + n) % n) - HALF
}

export default function MusicArc() {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [scale, setScale] = useState(1)
  const scaleRef = useRef(1)

  // Motion state lives in refs so the animation never re-renders React.
  const pos = useRef(3) // "Open road" centred, as in the Figma frame
  const vel = useRef(reduce ? 0 : BASE_SPEED)
  const hovering = useRef(false)
  const focused = useRef(false)
  const drag = useRef<{ id: number; startX: number; startPos: number; lastX: number; lastT: number; vx: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const tween = useRef<{ from: number; to: number; start: number; dur: number } | null>(null)
  const rotations = useRef<number[]>(tracks.map(() => 0))

  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const s = Math.min(1, Math.max(0.72, el.clientWidth / STAGE_W))
      scaleRef.current = s
      setScale(s)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    if (containerRef.current) io.observe(containerRef.current)

    const render = () => {
      for (let i = 0; i < tracks.length; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const t = wrap(i - pos.current)
        const x = CENTER_X + STEP_X * t - CARD_W / 2
        const y = CENTER_Y + DROP * t * t - CARD_H / 2
        const r = TILT * t
        const opacity = Math.max(0, Math.min(1, 3 - Math.abs(t)))
        rotations.current[i] = r
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(3)}deg)`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(10 - Math.round(Math.abs(t)))
        const hidden = opacity < 0.2
        if (el.inert !== hidden) el.inert = hidden
        el.style.visibility = opacity === 0 ? 'hidden' : 'visible'
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible) return
      const paused = hovering.current || focused.current || !!drag.current || reduce
      const target = paused ? 0 : BASE_SPEED
      if (tween.current) {
        const tw = tween.current
        const k = Math.min(1, (now - tw.start) / tw.dur)
        pos.current = tw.from + (tw.to - tw.from) * easeOut(k)
        if (k >= 1) {
          tween.current = null
          vel.current = 0
        }
      } else if (!drag.current) {
        // Ease velocity toward its target so pausing and resuming glide rather than snap.
        vel.current += (target - vel.current) * (1 - Math.exp(-dt * (paused ? 5 : 1.6)))
        if (Math.abs(vel.current) < 0.0004 && paused) vel.current = 0
        pos.current += vel.current * dt
      }
      render()
    }
    render()
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [reduce])

  const go = (dir: 1 | -1) => {
    const from = pos.current
    const base = tween.current ? tween.current.to : Math.round(from)
    tween.current = { from, to: base + dir, start: performance.now(), dur: reduce ? 250 : 600 }
  }

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hovering.current = true
  }
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hovering.current = false
  }
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    tween.current = null
    drag.current = { id: e.pointerId, startX: e.clientX, startPos: pos.current, lastX: e.clientX, lastT: performance.now(), vx: 0, moved: false }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const now = performance.now()
    const ddt = Math.max(1, now - d.lastT)
    d.vx = d.vx * 0.6 + ((e.clientX - d.lastX) / ddt) * 0.4
    d.lastX = e.clientX
    d.lastT = now
    pos.current = d.startPos - dx / (STEP_X * scaleRef.current)
  }
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (d.moved) {
      suppressClick.current = true
      window.setTimeout(() => (suppressClick.current = false), 0)
      // Flick momentum, converted to steps per second; it then eases back to the base speed.
      vel.current = Math.max(-3, Math.min(3, (-d.vx * 1000) / (STEP_X * scaleRef.current)))
    }
  }

  const large = scale < 0.86

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none overflow-hidden"
      style={{ height: STAGE_H * scale, touchAction: 'pan-y' }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onFocus={() => (focused.current = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) focused.current = false
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Playlist orbit. Hover to pause, drag or use the arrows to explore."
    >
      <div className="orbit-stage absolute left-1/2 top-0" style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})`, transformOrigin: '50% 0' }}>
        {tracks.map((track, i) => (
          <div key={track.id} ref={(el) => void (cardRefs.current[i] = el)} className="absolute left-0 top-0 will-change-transform" style={{ transformOrigin: '50% 50%' }}>
            <MusicCard track={track} large={large} stageScale={scale} getRotation={() => rotations.current[i]} shouldCancelClick={() => suppressClick.current} />
          </div>
        ))}
      </div>

      <div className="absolute left-1/2 flex -translate-x-1/2 gap-[42px]" style={{ top: 472 * scale }}>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous mix"
          className="font-inter flex h-[52px] w-[62px] items-center justify-center rounded-[999px] bg-coral text-[26px] leading-[33.8px] text-cream transition-transform duration-300 ease-almy hover:scale-105 active:scale-95"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next mix"
          className="font-inter flex h-[52px] w-[62px] items-center justify-center rounded-[999px] bg-coral text-[26px] leading-[33.8px] text-cream transition-transform duration-300 ease-almy hover:scale-105 active:scale-95"
        >
          →
        </button>
      </div>
    </div>
  )
}
