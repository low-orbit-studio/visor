import { readFileSync } from "fs"
import { resolve } from "path"
import { render } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { ProgressRing } from "../progress-ring"

// jsdom does no layout, so the test reads the cascade: the real stylesheet (class names are not scoped in tests) applied
// to the real markup. Centred means the digits are the only thing in the flow of the centred box.
const sheet = document.createElement("style")
sheet.textContent = readFileSync(resolve(__dirname, "..", "progress-ring.module.css"), "utf-8")
document.head.appendChild(sheet)
afterEach(() => sheet.remove())

test("the digits are centred without the percent sign", () => {
  for (const n of [0, 7, 58, 100]) {
    const { container, unmount } = render(<ProgressRing value={n} label="Loading" />)
    const value = container.querySelector(".value") as HTMLElement
    const unit = value.querySelector(".unit") as HTMLElement
    // The box being centred holds the digits and nothing else in its flow.
    const digits = [...value.childNodes].filter((c) => c !== unit).map((c) => c.textContent).join("")
    expect(digits).toBe(String(n))
    const box = getComputedStyle(value)
    for (const side of ["padding-left", "padding-right", "margin-left", "margin-right"]) expect(parseFloat(box.getPropertyValue(side) || "0")).toBe(0)
    // The % is out of the flow, hung off the digits' right edge (a superscript), so it takes no width from them.
    const sup = getComputedStyle(unit)
    expect(sup.position).toBe("absolute")
    expect(sup.left).toBe("100%")
    expect(box.position).toBe("relative")
    unmount()
  }
})
