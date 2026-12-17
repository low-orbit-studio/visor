/**
 * Lines a branch added, for `visor check design --changed-since <ref>` (VI-884).
 *
 * Fails closed: anything git cannot answer throws. An empty result must only
 * ever mean "nothing was added".
 */

import { execFileSync } from "child_process"
import { readFileSync, realpathSync, statSync } from "fs"
import { dirname, join } from "path"
import { ALL_EXTS } from "./design.js"

export interface AddedLines {
  ref: string
  mergeBase: string
  /** Real file path → line numbers added since the merge base. */
  files: Map<string, Set<number>>
}

function git(dir: string, args: string[], reason?: string): string {
  // A git hook sets these for its own repo. With GIT_DIR set, git takes the
  // scanned folder for the repo root and no path would match.
  const { GIT_DIR: _dir, GIT_WORK_TREE: _tree, GIT_INDEX_FILE: _index, ...env } = process.env
  try {
    return execFileSync("git", ["-C", dir, ...args], {
      encoding: "utf-8",
      maxBuffer: Infinity,
      env,
      stdio: ["ignore", "pipe", "pipe"],
    })
  } catch (err) {
    const { stderr, message } = err as { stderr?: string; message: string }
    throw new Error(reason ?? (stderr?.trim() || message))
  }
}

/** Every option here overrides a git config or attribute that changes the output. */
const DIFF_ARGS = [
  "-c", "core.quotePath=false",
  "diff", "-U0", "--text", "--find-renames",
  "--no-color", "--no-ext-diff", "--no-textconv",
  "--src-prefix=a/", "--dst-prefix=b/",
]

/** Only the file types the scan reads, anywhere in the repo. */
const PATHS = ["--", ...[...ALL_EXTS].map(ext => `*${ext}`)]

/** Repo-relative path → added line numbers, read from a unified diff. */
export function parseAddedLines(diff: string): Map<string, Set<number>> {
  const files = new Map<string, Set<number>>()
  let added = new Set<number>()
  let oldLeft = 0
  let newLeft = 0
  let line = 0

  for (const l of diff.split("\n")) {
    // Inside a hunk the counts decide what a line is, so an added line that
    // reads "++ b/x" is never taken for a file header.
    if (oldLeft > 0 || newLeft > 0) {
      if (l[0] === "-") oldLeft--
      else if (l[0] === "+") {
        added.add(line++)
        newLeft--
      } else if (l[0] === " ") {
        line++
        oldLeft--
        newLeft--
      }
      continue
    }
    if (l.startsWith("+++ ")) {
      // git ends a path that has a space with a tab, and quotes one with
      // special characters.
      const raw = l.slice(4).replace(/\t$/, "")
      const path = raw.startsWith('"') ? (JSON.parse(raw) as string) : raw
      added = new Set()
      if (path !== "/dev/null") files.set(path.slice(2), added)
      continue
    }
    const hunk = /^@@ -\d+(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l)
    if (hunk) {
      oldLeft = Number(hunk[1] ?? 1)
      line = Number(hunk[2])
      newLeft = Number(hunk[3] ?? 1)
    }
  }
  return files
}

/**
 * Lines added since the merge base of `ref` and HEAD: committed, staged,
 * unstaged and untracked. Throws with the reason when git cannot answer.
 */
export function addedLinesSince(scanPath: string, ref: string): AddedLines {
  const dir = statSync(scanPath).isDirectory() ? scanPath : dirname(scanPath)
  const root = realpathSync.native(git(dir, ["rev-parse", "--show-toplevel"]).replace(/\n$/, ""))
  const commit = git(
    root,
    ["rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`],
    `"${ref}" is not a commit in this repository.`
  ).trim()
  const mergeBase = git(
    root,
    ["merge-base", commit, "HEAD"],
    `"${ref}" and HEAD have no common ancestor here. A shallow clone needs more history: git fetch --unshallow.`
  ).split("\n")[0]

  // The whole repo, not just scanPath: a path limit would hide the old side of
  // a rename and make every line of a moved file look added.
  const files = new Map<string, Set<number>>()
  for (const [path, lines] of parseAddedLines(git(root, [...DIFF_ARGS, mergeBase, ...PATHS]))) {
    if (lines.size > 0) files.set(join(root, path), lines)
  }
  for (const path of git(root, ["ls-files", "--others", "--exclude-standard", "-z", ...PATHS]).split("\0")) {
    if (!path) continue
    const full = join(root, path)
    let count: number
    try {
      count = readFileSync(full, "utf-8").split("\n").length
    } catch {
      continue // a dangling symlink: the scan cannot read it either
    }
    files.set(full, new Set(Array.from({ length: count }, (_, i) => i + 1)))
  }
  return { ref, mergeBase, files }
}
