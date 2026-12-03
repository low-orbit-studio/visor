"use client"

import * as React from "react"
import { WarningCircle } from "@phosphor-icons/react"
import { cn } from "../../../lib/utils"
import styles from "./progress-ring.module.css"

export type ProgressRingGradient = "conic" | "linear" | "solid"

export interface ProgressRingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** How far, 0 to 100. The ring never draws less than it already has: start a new load with a new `key`. */
  value: number
  /** What is loading, in the person's words ("Loading Your Projects"). The progressbar's name, and shown under the ring with showLabel. */
  label: string
  /** Show the label under the ring. */
  showLabel?: boolean
  /** A second line under the label (a slow or stalled load). Announced with the label. */
  note?: React.ReactNode
  /** The percentage in the middle. @default true */
  showValue?: boolean
  /** loading; done (full, then hands off: it fades out over --progress-ring-handoff-duration); failed (drained, held where it stopped). */
  state?: "loading" | "done" | "failed"
  /** Where each step ends, 0 to 1: a notch cut through the track at each (the arc covers it once passed). */
  ticks?: number[]
  /** Fade in only after this many ms, so a quick load never flashes the ring (CSS, so server and client markup match). */
  delay?: number
  /** A rise bigger than 2 points eases over this many ms. Overrides --progress-ring-jump-duration. */
  jumpDuration?: number
  /** The jump's easing, 0 to 1 in and out. @default inOutQuad */
  easing?: (k: number) => number
  /** Overrides of the tokens, in px or CSS colours. */
  size?: number
  stroke?: number
  trackWidth?: number
  /** Gradient stops along the arc, start to head (one colour is solid). */
  colors?: string[]
  trackColor?: string
  gradient?: ProgressRingGradient
  /** A linear gradient's angle, in degrees. */
  angle?: number
  cap?: "round" | "flat"
  /** Blur on the ring itself, in px. */
  blur?: number
  /** Backdrop blur through the track, in px (a frosted track over a photo). */
  trackBlur?: number
}

/** InOutQuad: slow out, fast through the middle, slow in. */
export const inOutQuad = (k: number) => (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2)

/** A rise bigger than this (0 to 1) is a jump, and eases; anything smaller draws at once. */
const JUMP = 0.02

const px = (n: number | undefined) => (n === undefined ? undefined : `${n}px`)

/** The track's notch mask, top layer first: a round cap at each segment end, over a solid conic cut with a gap of
 * 2 x --_cut centred on each tick. --_cut is the notch plus a cap's own angle, so each cap's centre sits on the cut and its
 * round end stops a notch short of the tick: the segments are pills and the gap stays 2 x --progress-ring-notch. Each gap
 * closes with a hard stop (`#000 0`), or the track would fade back in across the whole span to the next notch. */
export const notches = (ticks: number[]) => {
  const sorted = [...ticks].sort((a, b) => a - b)
  const cap = (a: string) =>
    `radial-gradient(circle at calc(50% + sin(${a}) * var(--_trc)) calc(50% - cos(${a}) * var(--_trc)), #000 calc(var(--_ttw) / 2 - var(--_tf) / 2), transparent calc(var(--_ttw) / 2 + var(--_tf) / 2))`
  const caps = sorted.flatMap((t) => [cap(`calc(${t}turn - var(--_cut))`), cap(`calc(${t}turn + var(--_cut))`)])
  const gaps = sorted.map((t) => `#000 calc(${t}turn - var(--_cut)), transparent 0 calc(${t}turn + var(--_cut)), #000 0`)
  return [...caps, `conic-gradient(${gaps.join(", ")}, #000 0)`].join(", ")
}

/** How each notch layer composites (top first, as `notches` lists them): the caps add, the conic cuts the band. */
const notchOps = (ticks: number[]) => [...ticks.map(() => "add, add"), "intersect"].join(", ")

let ruler: CanvasRenderingContext2D | null | undefined

/**
 * Centre the digits by their ink, not their advance box: a "1" sits off centre in its cell (side bearings), and the
 * trailing letter-spacing pads the right. Measures the string in the element's own font and nudges it by the difference.
 */
const centreInk = (el: HTMLElement | null) => {
  ruler ??= typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d")
  const text = el?.firstChild?.textContent
  if (!el || !ruler?.measureText || !text) return
  const cs = getComputedStyle(el)
  ruler.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  ruler.letterSpacing = cs.letterSpacing
  const m = ruler.measureText(text)
  el.style.translate = `${(m.width - m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / 2}px 0`
}

const readMs = (el: Element | null) => {
  const style = el ? getComputedStyle(el) : null
  const raw = (style?.getPropertyValue("--progress-ring-jump-duration").trim() || style?.getPropertyValue("--motion-duration-300").trim()) ?? ""
  const n = parseFloat(raw)
  return Number.isFinite(n) ? (raw.endsWith("ms") || !raw.endsWith("s") ? n : n * 1000) : 300
}

/**
 * What the ring draws, 0 to 1. It never goes lower than the frame before. A rise past JUMP eases from where the ring
 * stands to that value over the jump duration, and is not restarted as smaller rises come in (restarting every frame left
 * the first prototype 38 points behind); when it ends the ring draws the latest value. Reduced motion draws at once.
 */
function useDrawn(target: number, root: React.RefObject<HTMLDivElement | null>, jumpDuration?: number, easing = inOutQuad) {
  const [drawn, setDrawn] = React.useState(target)
  const s = React.useRef({ drawn: target, latest: target, jump: null as null | { from: number; to: number; start: number; ms: number } })
  const raf = React.useRef(0)
  const opts = React.useRef({ jumpDuration, easing })
  React.useEffect(() => {
    opts.current = { jumpDuration, easing }
  })
  React.useEffect(
    () => () => {
      cancelAnimationFrame(raf.current)
      raf.current = 0
      s.current.jump = null
    },
    [],
  )
  React.useEffect(() => {
    const cur = s.current
    if (target <= cur.latest) return
    // Each rise is measured against the value before it. While a jump runs, a rise only moves its end: the ease is never
    // restarted, so a fast stream of rises can't hold the ring back and the end of the ease never snaps.
    const rise = target - cur.latest
    cur.latest = target
    if (cur.jump) {
      cur.jump.to = target
      return
    }
    const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || rise <= JUMP) {
      setDrawn((cur.drawn = target))
      return
    }
    cur.jump = { from: cur.drawn, to: target, start: -1, ms: opts.current.jumpDuration ?? readMs(root.current) }
    const tick = (now: number) => {
      const j = cur.jump!
      if (j.start < 0) j.start = now
      const k = Math.min(1, (now - j.start) / Math.max(1, j.ms))
      // Capped at the latest value, so an easing that overshoots never has to step back.
      cur.drawn = k < 1 ? Math.min(cur.latest, Math.max(cur.drawn, j.from + (j.to - j.from) * opts.current.easing(k))) : cur.latest
      setDrawn(cur.drawn)
      if (k < 1) raf.current = requestAnimationFrame(tick)
      else {
        cur.jump = null
        raf.current = 0
      }
    }
    raf.current = requestAnimationFrame(tick)
  }, [target, root])
  return drawn
}

const ProgressRing = React.forwardRef<HTMLDivElement, ProgressRingProps>(function ProgressRing(
  { value, label, showLabel = false, note, showValue = true, state = "loading", ticks, delay, jumpDuration, easing, size, stroke, trackWidth, colors, trackColor, gradient, angle, cap, blur, trackBlur, className, style, ...props },
  ref,
) {
  const root = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => root.current!)
  const p = useDrawn(state === "done" ? 1 : Math.min(100, Math.max(0, value)) / 100, root, jumpDuration, easing)
  const digits = React.useRef<HTMLSpanElement>(null)
  const shown = Math.floor(p * 100 + 1e-9)
  React.useLayoutEffect(() => {
    centreInk(digits.current)
    // Again once a web font has loaded, or the first measure was in the fallback font.
    document.fonts?.ready.then(() => centreInk(digits.current))
  }, [shown, state, showValue])
  const [from, via, to] = colors?.length ? [colors[0], colors[Math.floor((colors.length - 1) / 2)], colors[colors.length - 1]] : []
  const vars = Object.fromEntries(
    Object.entries({
      "--_p": String(p),
      "--progress-ring-size": px(size),
      "--progress-ring-stroke": px(stroke),
      "--progress-ring-track-width": px(trackWidth),
      "--progress-ring-from": from,
      "--progress-ring-via": colors && colors.length > 2 ? via : undefined,
      "--progress-ring-to": to,
      "--progress-ring-track": trackColor,
      "--progress-ring-angle": angle === undefined ? undefined : `${angle}deg`,
      "--progress-ring-blur": px(blur),
      "--progress-ring-track-blur": px(trackBlur),
      "--progress-ring-delay": delay === undefined ? undefined : `${delay}ms`,
      "--progress-ring-jump-duration": jumpDuration === undefined ? undefined : `${jumpDuration}ms`,
      "--progress-ring-gradient": gradient,
      "--progress-ring-cap": cap,
    }).filter(([, v]) => v !== undefined),
  )
  return (
    <div
      ref={root}
      data-slot="progress-ring"
      data-state={state}
      data-delay={delay === undefined ? undefined : ""}
      data-empty={p === 0 ? "" : undefined}
      className={cn(styles.root, className)}
      style={{ ...vars, ...style } as React.CSSProperties}
      {...props}
    >
      <div
        className={styles.ring}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        // Read in round tens: a progressbar is read when the person moves to it, not announced as it moves.
        aria-valuenow={Math.floor(p * 10 + 1e-9) * 10}
      >
        <span className={styles.frost} aria-hidden="true" />
        <span className={styles.frost} aria-hidden="true" />
        <span className={styles.frost} aria-hidden="true" />
        <span
          className={styles.track}
          aria-hidden="true"
          // On the track, not the root: the caps read the track's own grown radius and width.
          style={ticks?.length ? ({ "--_notches": notches(ticks), "--_notch-ops": notchOps(ticks) } as React.CSSProperties) : undefined}
        />
        <span className={styles.arcBlur} aria-hidden="true">
          <span className={styles.arc} />
          <span className={styles.headBand}>
            <span className={styles.head} />
          </span>
          <span className={cn(styles.arc, styles.sheen)} />
        </span>
        <span className={styles.center} aria-hidden="true">
          {state === "failed" ? (
            <WarningCircle weight="bold" className={styles.icon} />
          ) : showValue ? (
            <span ref={digits} className={styles.value}>
              {shown}
              {/* Out of the flow, so only the digits are centred. */}
              <span className={styles.unit}>%</span>
            </span>
          ) : null}
        </span>
      </div>
      {/* The words, announced as they change (the progressbar itself is not a live region). */}
      <div role="status" className={showLabel ? styles.words : styles.srOnly}>
        <span className={styles.label}>{label}</span>
        {note ? <span className={styles.note}>{note}</span> : null}
      </div>
    </div>
  )
})

export { ProgressRing }
