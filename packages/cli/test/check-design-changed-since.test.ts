/**
 * VI-884 — `visor check design --changed-since <ref>`, run through the real
 * Commander tree against a throwaway git repository.
 */
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { execFileSync } from "child_process"
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "fs"
import { tmpdir } from "os"
import { dirname, join } from "path"
import { checkCommand } from "../src/commands/check.js"

// Run from a git hook, GIT_DIR would point these commands at the real repo.
const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env

let repo: string

function git(...args: string[]): string {
  return execFileSync(
    "git",
    ["-C", repo, "-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", ...args],
    { encoding: "utf-8", env, stdio: ["ignore", "pipe", "pipe"] }
  )
}

function write(path: string, ...lines: string[]): void {
  mkdirSync(dirname(join(repo, path)), { recursive: true })
  writeFileSync(join(repo, path), lines.join("\n") + "\n")
}

function commit(message: string): void {
  git("add", "-A")
  git("commit", "-qm", message)
}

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
    await checkCommand().parseAsync(["design", ...argv], { from: "user" })
  } catch (err) {
    exited = (err as { exitCode?: number }).exitCode
    if (exited === undefined) throw err
  }
  const exitCode = exited ?? Number(process.exitCode ?? 0)
  process.exitCode = undefined
  vi.restoreAllMocks()
  return { exitCode, output: out.join("\n") }
}

/** `file:line` of every hardcoded-hex finding, plus the parsed report. */
async function hexSince(ref: string, path = repo) {
  const { output } = await run(path, "--changed-since", ref, "--json", "--no-fail")
  const report = JSON.parse(output)
  const found = report.errors
    .filter((f: { rule: string }) => f.rule === "hardcoded-hex")
    .map((f: { file: string; line: number }) => `${f.file.slice(repo.length + 1)}:${f.line}`)
    .sort()
  return { found, report }
}

beforeEach(() => {
  // On macOS tmpdir() is under a symlink, so this also covers real-path matching.
  repo = mkdtempSync(join(tmpdir(), "visor-since-"))
  git("init", "-q", "-b", "main")
  write("src/old.css", ".a { color: #aaaaaa; }", ".b { color: red; }")
  write("src/same.css", ".a { color: #aaaaaa; }")
  write("src/moved.css", ".a { color: #aaaaaa; }", ".b { top: 0; }", ".c { top: 0; }", ".d { top: 0; }")
  commit("base")
  git("checkout", "-qb", "feature")
})

afterEach(() => {
  vi.restoreAllMocks()
  rmSync(repo, { recursive: true, force: true })
})

it("reports only findings on added lines", async () => {
  // main moves on after the branch point: its lines are not the branch's.
  git("checkout", "-q", "main")
  write("src/same.css", ".a { color: #aaaaaa; }", ".main { color: #999999; }")
  commit("main moves on")
  git("checkout", "-q", "feature")

  write("src/old.css", ".a { color: #aaaaaa; }", ".b { color: red; }", ".c { color: #111111; }")
  write("src/a b/ü.css", ".a { color: #222222; }")
  renameSync(join(repo, "src/moved.css"), join(repo, "src/renamed.css"))
  commit("committed")
  write("src/old.css", ".top { color: #333333; }", ".a { color: #aaaaaa; }", ".b { color: red; }", ".c { color: #111111; }")
  write("src/staged.css", ".a { color: #444444; }")
  git("add", "src/staged.css")
  write("src/untracked.css", "", ".a { color: #555555; }")

  const { found, report } = await hexSince("main")
  expect(found).toEqual([
    "src/a b/ü.css:1", "src/old.css:1", "src/old.css:4", "src/staged.css:1", "src/untracked.css:2",
  ])
  expect(report.summary.filesScanned).toBe(4)
  expect(report.summary.errorCount).toBe(report.errors.length)
  expect(report.changedSince).toEqual({ ref: "main", mergeBase: git("merge-base", "main", "HEAD").trim() })

  // A folder or a single file as the scan path gives the same answer.
  expect((await hexSince("main", join(repo, "src"))).found).toEqual(found)
  expect((await hexSince("main", join(repo, "src/old.css"))).found).toEqual(["src/old.css:1", "src/old.css:4"])
})

it("says the scan was limited to added lines", async () => {
  const clean = await run(repo, "--changed-since", "main")
  expect(clean.exitCode).toBe(0)
  expect(clean.output).toContain("on lines added since main")
  write("src/new.css", ".a { color: #111111; }")
  const red = await run(repo, "--changed-since", "main")
  expect(red.exitCode).toBe(1)
  expect(red.output).toContain("on lines added since main")

  const full = await run(repo, "--json", "--no-fail")
  expect(JSON.parse(full.output)).not.toHaveProperty("changedSince")
})

it("fails closed when git cannot resolve the ref", async () => {
  write("src/new.css", ".a { color: #111111; }")
  for (const ref of ["no-such-branch", "", "--output=pwned", "main..feature"]) {
    const human = await run(repo, "--changed-since", ref, "--no-fail")
    expect(human.exitCode, ref).toBe(1)
    expect(human.output, ref).toContain("is not a commit in this repository")
    expect(human.output, ref).not.toContain("No design anti-patterns")
  }
  const json = await run(repo, "--changed-since", "no-such-branch", "--json", "--no-fail")
  expect(json.exitCode).toBe(1)
  expect(JSON.parse(json.output)).toEqual({ success: false, error: expect.stringContaining("no-such-branch") })

  git("checkout", "-q", "--orphan", "unrelated")
  commit("unrelated history")
  const orphan = await run(repo, "--changed-since", "main", "--no-fail")
  expect(orphan.exitCode).toBe(1)
  expect(orphan.output).toContain("no common ancestor")

  rmSync(join(repo, ".git"), { recursive: true })
  const bare = await run(repo, "--changed-since", "main", "--no-fail")
  expect(bare.exitCode).toBe(1)
  expect(bare.output).toContain("not a git repository")
})

it("reads the same lines whatever the user's git config says", async () => {
  write("src/old.css", ".a { color: #aaaaaa; }", "++ b/src/same.css", ".c { color: #111111; }")
  write('src/q"t.css', ".a { color: #222222; }")
  git("add", "-A")
  const expected = ['src/old.css:3', 'src/q"t.css:1']
  expect((await hexSince("main")).found).toEqual(expected)

  for (const [key, value] of [
    ["color.ui", "always"], ["diff.noprefix", "true"], ["diff.mnemonicPrefix", "true"],
    ["diff.relative", "true"], ["diff.context", "5"], ["diff.interHunkContext", "9"],
    ["diff.external", "true"], ["diff.up.textconv", "sed 1d"], ["core.quotePath", "true"],
  ]) git("config", key, value)
  writeFileSync(join(repo, ".git/info/attributes"), "old.css diff=up\nq*.css -diff\n")
  expect((await hexSince("main", join(repo, "src"))).found).toEqual(expected)
})

it("works from inside a git hook, where GIT_DIR is set", async () => {
  write("src/new.css", ".a { color: #111111; }")
  vi.stubEnv("GIT_DIR", join(repo, ".git"))
  try {
    expect((await hexSince("main", join(repo, "src"))).found).toEqual(["src/new.css:1"])
  } finally {
    vi.unstubAllEnvs()
  }
})

it("always reports kit-taxonomy-missing, which is about the project", async () => {
  const { exitCode, output } = await run(repo, "--changed-since", "main", "--composition", "--json")
  expect(exitCode).toBe(1)
  expect(JSON.parse(output).errors.map((f: { rule: string }) => f.rule)).toEqual(["kit-taxonomy-missing"])
})

it("a dropped once-per-project finding does not hide the same finding on an added line", async () => {
  const usage = 'import { Input } from "@/components/ui/input"'
  write("package.json", "{}")
  write("src/a.tsx", usage)
  commit("existing usage")
  git("branch", "-f", "main")
  write("src/a.tsx", usage, "export const a = 1")
  write("src/b.tsx", usage)
  const { output } = await run(repo, "--changed-since", "main", "--json")
  expect(JSON.parse(output).warnings.map((f: { rule: string; file: string }) => [f.rule, f.file.slice(repo.length + 1)]))
    .toEqual([["missing-visor-base-layer", "src/b.tsx"]])
})
