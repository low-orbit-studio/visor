import { expect, test } from "vitest"
import { frame, landedShare, pace, ringTicks } from "../progress-ring-pace"

// A four-step read: each step's usual gap in ms, the last being the reply after the last step.
const PLAN = [200, 600, 100, 300]
const NORMAL = { marks: [180, 850, 940], end: 1250 }
// The second step lands 3.5 s late.
const STALLED = { marks: [190, 4400, 4500], end: 4800 }

const replay = (load: { marks: number[]; end: number }, reduced = false) => {
  let v = 0
  const out: [number, number][] = []
  for (let t = 0; t <= load.end + 100; t += 16) {
    v = frame(v, t, load.marks.filter((m) => m <= t), PLAN, { arrived: t >= load.end, reduced })
    out.push([t, v])
  }
  return out
}

test("never backward, never full before the data arrives, full once it does", () => {
  for (const load of [NORMAL, STALLED]) {
    const drawn = replay(load)
    drawn.slice(1).forEach(([, v], i) => expect(v).toBeGreaterThanOrEqual(drawn[i]![1]))
    expect(Math.max(...drawn.filter(([t]) => t < load.end).map(([, v]) => v))).toBeLessThan(1)
    expect(drawn.at(-1)![1]).toBe(1)
  }
})

test("a stalled load keeps moving: never still for more than a second", () => {
  const drawn = replay(STALLED).filter(([t]) => t < STALLED.end)
  let since = 0
  let longest = 0
  for (let i = 1; i < drawn.length; i++) {
    if (drawn[i]![1] - drawn[since]![1] >= 0.01) since = i
    longest = Math.max(longest, (i - since) * 16)
  }
  expect(longest).toBeLessThanOrEqual(1000)
  expect(pace(4000, [190], PLAN)).toBe("stalled")
})

test("reduced motion shows only the landed steps", () => {
  const shares = [0, 1, 2, 3].map((n) => landedShare(NORMAL.marks.slice(0, n), PLAN))
  const values = replay(NORMAL, true).filter(([t]) => t < NORMAL.end).map(([, v]) => v)
  expect(values.every((v) => shares.includes(v))).toBe(true)
})

test("steps that take next to no time share a tick, and none sits on the end", () => {
  expect(ringTicks([200, 600, 1, 300])).toHaveLength(2)
  expect(ringTicks([200, 600, 100, 1])).toHaveLength(2)
})
