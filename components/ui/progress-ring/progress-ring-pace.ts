"use client"

// Paces a ProgressRing by a load's real steps ("Time Held by Steps"): the ring is held to the steps that have landed,
// creeps toward the next at the usual pace, never moves backward and reaches the end only when the data arrives.
// The pure functions below take any clock, so a test or a lab can replay a load; useProgressRingPace runs them per frame.
// The ring itself eases the jump when a step lands early.
//
// plan: each step's expected gap in ms (this device's own history, or your first guess), the last being the reply after
// the last step. marks: when each step landed, ms since the read started, in step order. A step this person never
// reaches lands with the one before it.

import { useEffect, useRef, useState } from "react"

const share = (plan: number[], i: number) => plan.slice(0, i + 1).reduce((a, b) => a + b, 0) / plan.reduce((a, b) => a + b, 0)
const creep = (x: number) => (x <= 1 ? 0.8 * x : 0.8 + 0.15 * (1 - Math.exp(-(x - 1))))

/** Where each step ends on the ring, 0 to 1 (the reply's end, 1, left out). */
export const stepEnds = (plan: number[]) => plan.slice(0, -1).map((_, i) => share(plan, i))

/** The ticks worth drawing: steps that take next to no time share a tick with the one before, and none sits on the end. */
export const ringTicks = (plan: number[]) => stepEnds(plan).filter((x, i, all) => x < 0.985 && (i === 0 || x - all[i - 1]! > 0.015))

/** What the rule says at t, before the data arrives: never 1. */
export function heldTarget(t: number, marks: number[], plan: number[]): number {
  const i = Math.min(marks.length, plan.length - 1) - 1 // the last landed step, -1 for none
  const from = i < 0 ? 0 : share(plan, i)
  const to = share(plan, i + 1)
  const since = t - (i < 0 ? 0 : marks[i]!)
  const next = Math.max(1, plan[i + 1]!)
  const stepped = from + (to - from) * creep(since / next)
  // Paced by the expected total, but never past 90% of the next step's share until that step lands.
  const v = Math.max(stepped, Math.min(t / plan.reduce((a, b) => a + b, 0), from + 0.9 * (to - from)))
  // A step later than expected keeps closing a share of the gap to 95%: it slows, never freezes, never reaches the end.
  const overdue = since - next
  return overdue > 0 ? v + (0.95 - v) * (1 - Math.exp(-overdue / 3000)) : v
}

/** Reduced motion: only the finished steps' share, changed only when a step lands. */
export const landedShare = (marks: number[], plan: number[]) => (marks.length ? share(plan, Math.min(marks.length, plan.length - 1) - 1) : 0)

/** How the wait reads: slow past 1.5 times the usual total, stalled once a step is 3 seconds overdue. */
export function pace(t: number, marks: number[], plan: number[]): "normal" | "slow" | "stalled" {
  const i = Math.min(marks.length, plan.length - 1) - 1
  const overdue = t - (i < 0 ? 0 : marks[i]!) - plan[i + 1]!
  if (overdue > 3000) return "stalled"
  return t > 1.5 * plan.reduce((a, b) => a + b, 0) ? "slow" : "normal"
}

/** One frame, 0 to 1: never below the frame before, 1 once the data has arrived. `reduced`: only the landed steps. */
export function frame(prev: number, t: number, marks: number[], plan: number[], opts: { arrived?: boolean; reduced?: boolean } = {}): number {
  if (opts.arrived) return 1
  return Math.max(prev, opts.reduced ? landedShare(marks, plan) : heldTarget(t, marks, plan))
}

export interface PaceInput {
  /** When the read started (performance.now()), or null before it has. */
  start: number | null
  /** When each step landed, ms after start, in step order. */
  marks: number[]
  /** Each step's expected gap in ms. */
  plan: number[]
  /** The data has arrived: the ring goes to 100. */
  arrived?: boolean
  /** The read failed: the ring holds where it stopped. */
  failed?: boolean
}

/** Drives a ProgressRing one animation frame at a time: its value (0 to 100), whether the wait is slow or stalled, and its ticks. */
export function useProgressRingPace({ start, marks, plan, arrived, failed }: PaceInput) {
  const [shown, setShown] = useState({ value: 0, pace: "normal" as ReturnType<typeof pace> })
  const drawn = useRef(0)
  const input = useRef({ marks, plan, arrived, failed })
  useEffect(() => {
    input.current = { marks, plan, arrived, failed }
  })
  useEffect(() => {
    drawn.current = 0
    if (start === null) return
    const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    const tick = () => {
      const { marks, plan, arrived, failed } = input.current
      const t = performance.now() - start
      if (!failed) drawn.current = frame(drawn.current, t, marks, plan, { arrived, reduced })
      setShown({ value: drawn.current * 100, pace: arrived || failed ? "normal" : pace(t, marks, plan) })
      if (!failed && drawn.current < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start])
  return { ...shown, ticks: ringTicks(plan) }
}
