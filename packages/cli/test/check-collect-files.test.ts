/**
 * VI-886 — `visor check design` and `visor check diff` never report all clear
 * on files they could not read. Driven through the real Commander tree.
 */
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from "fs"
import { tmpdir } from "os"
import { join } from "path"
import { checkCommand } from "../src/commands/check.js"

let dir: string

async function run(...argv: string[]): Promise<{ exitCode: number; output: string }> {
  const out: string[] = []
  const log = (...args: unknown[]) => void out.push(args.join(" "))
  vi.spyOn(console, "log").mockImplementation(log)
  vi.spyOn(console, "error").mockImplementation(log)
  vi.spyOn(process, "exit").mockImplementation(((code?: number) => {
    throw Object.assign(new Error("exit"), { exitCode: code ?? 0 })
  }) as never)
  process.exitCode = undefined
  let exited: number | undefined
  try {
    await checkCommand().parseAsync(argv, { from: "user" })
  } catch (err) {
    exited = (err as { exitCode?: number }).exitCode
    if (exited === undefined) throw err
  }
  const exitCode = exited ?? Number(process.exitCode ?? 0)
  process.exitCode = undefined
  vi.restoreAllMocks()
  return { exitCode, output: out.join("\n") }
}

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "visor-collect-"))
  writeFileSync(join(dir, "good.tsx"), "export const A = () => <button>hi</button>\n")
  symlinkSync(join(dir, "gone.tsx"), join(dir, "broken.tsx"))
})

afterEach(() => {
  vi.restoreAllMocks()
  rmSync(dir, { recursive: true, force: true })
})

it("a missing path exits 1 with a reason", async () => {
  const missing = join(dir, "nope")
  for (const cmd of ["design", "diff"]) {
    const human = await run(cmd, missing, ...(cmd === "design" ? ["--no-fail"] : []))
    expect(human.exitCode).toBe(1)
    expect(human.output).toContain(`Cannot scan ${missing}`)
    expect(human.output).toContain("ENOENT")

    const json = await run(cmd, missing, "--json", ...(cmd === "design" ? ["--no-fail"] : []))
    expect(json.exitCode).toBe(1)
    const report = JSON.parse(json.output)
    expect(report.success).toBe(false)
    expect(report.error).toContain("ENOENT")
  }
})

it("an unreadable entry is skipped and named while the rest is scanned", async () => {
  const json = await run("design", dir, "--json", "--no-fail")
  expect(json.exitCode).toBe(0)
  const report = JSON.parse(json.output)
  expect(report.success).toBe(true)
  expect(report.summary.filesScanned).toBe(1)
  expect(report.skipped).toEqual([{ path: join(dir, "broken.tsx"), reason: "ENOENT" }])

  const human = await run("design", dir, "--no-fail")
  expect(human.output).toContain("Skipped 1 entry that could not be read")
  expect(human.output).toContain(join(dir, "broken.tsx"))
})

it("check diff names skipped entries too", async () => {
  const json = await run("diff", dir, "--json")
  const report = JSON.parse(json.output)
  expect(report.summary.scanned).toBe(1)
  expect(report.summary.hits).toBe(1)
  expect(report.skipped).toEqual([{ path: join(dir, "broken.tsx"), reason: "ENOENT" }])

  const human = await run("diff", dir)
  expect(human.output).toContain("Skipped 1 entry that could not be read")
  expect(human.output).toContain(join(dir, "broken.tsx"))
})

it("skipped is empty when nothing was skipped", async () => {
  rmSync(join(dir, "broken.tsx"))
  expect(JSON.parse((await run("design", dir, "--json", "--no-fail")).output).skipped).toEqual([])
  expect(JSON.parse((await run("diff", dir, "--json")).output).skipped).toEqual([])
})
