import { act, render } from "@testing-library/react"
import { expect, test, vi } from "vitest"
import { ProgressRing } from "../progress-ring"

const drawn = (c: HTMLElement) => Number((c.firstChild as HTMLElement).style.getPropertyValue("--_p"))

test("a jump is not restarted by the creep that follows it", () => {
  vi.useFakeTimers()
  const { container, rerender } = render(<ProgressRing value={10} label="L" jumpDuration={300} />)
  let v = 50
  rerender(<ProgressRing value={v} label="L" jumpDuration={300} />)
  // A paced load keeps creeping about a point and a half a frame after the jump.
  for (let i = 0; i < 20; i++) {
    act(() => { vi.advanceTimersByTime(16) })
    v += 1.5
    rerender(<ProgressRing value={v} label="L" jumpDuration={300} />)
  }
  act(() => { vi.advanceTimersByTime(16) })
  // 336 ms after the jump, past its 300 ms: the ring has finished it and is drawing the latest value.
  expect(drawn(container)).toBeCloseTo(0.8)
  vi.useRealTimers()
})

test("a fast stream of rises over 2 points keeps up instead of restarting the ease", () => {
  vi.useFakeTimers()
  let v = 0
  const { container, rerender } = render(<ProgressRing value={v} label="L" jumpDuration={300} />)
  const seen: number[] = []
  // Rises of 3 every 33 ms, a fast paced load at 30 fps, up to 90.
  for (let i = 0; i < 30; i++) {
    act(() => { vi.advanceTimersByTime(33) })
    v = Math.min(90, v + 3)
    rerender(<ProgressRing value={v} label="L" jumpDuration={300} />)
    seen.push(drawn(container))
  }
  seen.slice(1).forEach((x, i) => expect(x).toBeGreaterThanOrEqual(seen[i]!))
  // No step bigger than the stream's own rises: the end of an ease never snaps.
  seen.slice(1).forEach((x, i) => expect(x - seen[i]!).toBeLessThanOrEqual(0.1))
  expect(seen.at(-1)!).toBeGreaterThanOrEqual(0.6)
  act(() => { vi.advanceTimersByTime(400) })
  expect(drawn(container)).toBeCloseTo(0.9)
  vi.useRealTimers()
})
