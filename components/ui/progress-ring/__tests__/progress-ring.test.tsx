import { act, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { ProgressRing, inOutQuad, notches } from "../progress-ring"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

const drawn = (container: HTMLElement) => Number((container.firstChild as HTMLElement).style.getPropertyValue("--_p"))

test("progress ring never moves backward and reports its value", () => {
  const { container, rerender } = render(<ProgressRing value={20} label="Loading Your Projects" jumpDuration={300} />)
  const bar = screen.getByRole("progressbar", { name: "Loading Your Projects" })
  expect(bar.getAttribute("aria-valuenow")).toBe("20")

  // A jump eases (InOutQuad), frame by frame, and never draws lower than the frame before.
  rerender(<ProgressRing value={70} label="Loading Your Projects" jumpDuration={300} />)
  const frames = [drawn(container)]
  for (let i = 0; i < 25; i++) {
    act(() => {
      vi.advanceTimersByTime(16)
    })
    frames.push(drawn(container))
  }
  frames.slice(1).forEach((v, i) => expect(v).toBeGreaterThanOrEqual(frames[i]!))
  expect(frames.some((v) => v > 0.2 && v < 0.7)).toBe(true)
  expect(drawn(container)).toBe(0.7)
  expect(bar.getAttribute("aria-valuenow")).toBe("70")

  // A lower value is never drawn.
  rerender(<ProgressRing value={30} label="Loading Your Projects" jumpDuration={300} />)
  act(() => {
    vi.advanceTimersByTime(400)
  })
  expect(drawn(container)).toBe(0.7)
  expect(bar.getAttribute("aria-valuenow")).toBe("70")

  // Done is full.
  rerender(<ProgressRing value={30} state="done" label="Loading Your Projects" jumpDuration={300} />)
  act(() => {
    vi.advanceTimersByTime(400)
  })
  expect(bar.getAttribute("aria-valuenow")).toBe("100")
})

test("a small rise draws at once, with no easing", () => {
  const { container, rerender } = render(<ProgressRing value={40} label="Loading" />)
  rerender(<ProgressRing value={41} label="Loading" />)
  expect(drawn(container)).toBe(0.41)
})

test("each notch closes with a hard stop, so the track never fades back in between notches", () => {
  const mask = notches([0.6, 0.2])
  expect(mask.indexOf("0.2turn")).toBeLessThan(mask.indexOf("0.6turn"))
  expect(mask.match(/transparent 0 calc\([^)]*\)\), #000 0/g)).toHaveLength(2)
})

test("InOutQuad", () => {
  expect([inOutQuad(0), inOutQuad(0.25), inOutQuad(0.5), inOutQuad(1)]).toEqual([0, 0.125, 0.5, 1])
})

test("a jump eases with InOutQuad, slow out of the start", () => {
  const { container, rerender } = render(<ProgressRing value={20} label="Loading" jumpDuration={300} />)
  rerender(<ProgressRing value={70} label="Loading" jumpDuration={300} />)
  for (let i = 0; i < 5; i++) {
    act(() => {
      vi.advanceTimersByTime(16)
    })
  }
  // About 70 to 80 ms into 300: InOutQuad stands at most 0.28 here; linear would be past 0.3.
  expect(drawn(container)).toBeGreaterThan(0.2)
  expect(drawn(container)).toBeLessThanOrEqual(0.28)
})

test("the percentage in the middle is the value, for every whole value 0 to 100", () => {
  for (let n = 0; n <= 100; n++) {
    const { container, unmount } = render(<ProgressRing value={n} label="Loading" />)
    expect(container.querySelector('[role="progressbar"]')!.textContent).toBe(`${n}%`)
    unmount()
  }
})
