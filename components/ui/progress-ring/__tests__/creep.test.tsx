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
  expect(drawn(container)).toBeGreaterThanOrEqual(0.5)
  vi.useRealTimers()
})
