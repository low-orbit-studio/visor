/**
 * VI-881 — prove the ProgressRing's digits are centred by their ink, not their advance box. Renders the ring with the real
 * render harness (Chromium, 2x) in light and dark, finds the ring's box, splits the ink inside it into column runs (gaps
 * over 3 device px), drops the run that sits only in the upper half (the %), and prints the digits' ink centre against
 * the ring's centre, in device px (2x). Exits 1 if any is off by more than 1 px.
 *
 * Usage: npx tsx scripts/progress-ring-centring.ts [--all] [--out <dir>]
 *   --all   every whole value 0 to 100 (default: 0, 1, 7, 10, 11, 19, 58, 100)
 *   --out   keep the PNGs there (progress-ring-<n>-<mode>.png)
 * Wrap it in a Playwright lock when other suites may be running.
 */
import { mkdtempSync } from "fs"
import { tmpdir } from "os"
import { join } from "path"
import sharp from "sharp"
import { FIXTURES, renderCommand } from "../packages/cli/src/commands/render"

const args = process.argv.slice(2)
const outDir = args.includes("--out") ? args[args.indexOf("--out") + 1]! : mkdtempSync(join(tmpdir(), "ring-centring-"))
const values = args.includes("--all") ? Array.from({ length: 101 }, (_, n) => n) : [0, 1, 7, 10, 11, 19, 58, 100]

/** The digits' ink centre minus the ring's centre, in device px at 2x (positive: right of centre). */
export async function digitOffset(png: string): Promise<number> {
  const { data, info } = await sharp(png).raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  const px = (x: number, y: number) => (y * w + x) * c
  const bg = [data[0]!, data[1]!, data[2]!]
  const ink = (x: number, y: number) => {
    const i = px(x, y)
    return Math.abs(data[i]! - bg[0]!) + Math.abs(data[i + 1]! - bg[1]!) + Math.abs(data[i + 2]! - bg[2]!) > 60
  }
  // The ring is the first band of inked rows from the top (the label sits below a gap).
  const rows = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => ink(x, y)).some(Boolean))
  const top = rows.indexOf(true)
  let bottom = top
  while (bottom + 1 < h && rows[bottom + 1]) bottom++
  let left = w
  let right = 0
  for (let y = top; y <= bottom; y++)
    for (let x = 0; x < w; x++)
      if (ink(x, y)) {
        left = Math.min(left, x)
        right = Math.max(right, x)
      }
  const cx = (left + right) / 2
  const cy = (top + bottom) / 2
  // Inside the ring only: a disc well inside the track (a box's corners would reach it).
  const r = ((right - left) / 2) * 0.65
  const inside = (x: number, y: number) => (x - cx) ** 2 + (y - cy) ** 2 < r * r && ink(x, y)
  const x0 = Math.ceil(cx - r)
  const x1 = Math.floor(cx + r)
  const y0 = Math.ceil(cy - r)
  const y1 = Math.floor(cy + r)
  const runs: { from: number; to: number; maxY: number }[] = []
  let gap = Infinity
  for (let x = x0; x <= x1; x++) {
    let maxY = -1
    for (let y = y0; y <= y1; y++) if (inside(x, y)) maxY = y
    if (maxY < 0) {
      gap++
      continue
    }
    if (gap > 3 || !runs.length) runs.push({ from: x, to: x, maxY })
    else {
      const run = runs[runs.length - 1]!
      run.to = x
      run.maxY = Math.max(run.maxY, maxY)
    }
    gap = 0
  }
  const digits = runs.filter((run) => run.maxY > cy)
  if (!digits.length) throw new Error(`no digits found in ${png}`)
  return (digits[0]!.from + digits[digits.length - 1]!.to) / 2 - cx
}

async function main() {
  const fixtures = FIXTURES["progress-ring"]!
  for (const n of values) fixtures[`n${n}`] = { export: "ProgressRing", props: `{ value: ${n}, label: "Loading Your Projects", showLabel: true, ticks: [0.25, 0.6] }` }
  let worst = 0
  const lines: string[] = []
  for (const n of values) {
    const row: string[] = []
    for (const mode of ["light", "dark"]) {
      const out = join(outDir, `progress-ring-${n}-${mode}.png`)
      await renderCommand("progress-ring", process.cwd(), { theme: "neutral", mode, fixture: `n${n}`, width: "320", height: "300", out, json: true })
      const off = await digitOffset(out)
      worst = Math.max(worst, Math.abs(off))
      row.push(`${mode} ${off >= 0 ? "+" : ""}${off.toFixed(1)}`)
    }
    lines.push(`${String(n).padStart(3)}  ${row.join("  ")}`)
  }
  console.error(lines.join("\n"))
  console.error(`worst ${worst.toFixed(1)} device px; PNGs in ${outDir}`)
  process.exit(worst <= 1 ? 0 : 1)
}

main()
