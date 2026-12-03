import { readFileSync } from "fs"
import { resolve } from "path"
import { render } from "@testing-library/react"
import { expect, test } from "vitest"
import { ProgressRing } from "../progress-ring"

const css = readFileSync(resolve(__dirname, "..", "progress-ring.module.css"), "utf-8")

test("each track segment has round ends", () => {
  const { container } = render(<ProgressRing value={42} label="Loading" ticks={[0.6, 0.25]} />)
  const track = container.querySelector(".track") as HTMLElement
  const mask = track.style.getPropertyValue("--_notches")
  const caps = mask.match(/radial-gradient\(circle at [^,]*, #000 calc\(var\(--_ttw\) \/ 2[^,]*, transparent calc\(var\(--_ttw\) \/ 2 \+ var\(--_tf\) \/ 2\)\)/g) ?? []
  // A round cap, half the track's width across, at both ends of the gap at each tick: each segment ends in a pill.
  expect(caps).toHaveLength(4)
  for (const t of [0.25, 0.6]) {
    expect(caps.filter((c) => c.includes(`sin(calc(${t}turn - var(--_cut)))`))).toHaveLength(1)
    expect(caps.filter((c) => c.includes(`sin(calc(${t}turn + var(--_cut)))`))).toHaveLength(1)
  }
  // Each cap's centre sits on the conic's cut, and the cut is the notch plus the cap's own angle, so the gap stays the notch.
  expect(mask).toContain("#000 calc(0.25turn - var(--_cut)), transparent 0 calc(0.25turn + var(--_cut)), #000 0")
  expect(css).toMatch(/--_cut: calc\(var\(--_notch\) \+ atan2\(calc\(var\(--_ttw\) \/ 2\), var\(--_trc\)\)\)/)
  // The caps add; the notched conic and the caps together cut the band.
  expect(track.style.getPropertyValue("--_notch-ops")).toBe("add, add, add, add, intersect")
  expect(css).toMatch(/mask-image:\s*var\(--_notches\),\s*radial-gradient/)
  expect(css).toMatch(/mask-composite: var\(--_notch-ops, intersect\)/)
})
