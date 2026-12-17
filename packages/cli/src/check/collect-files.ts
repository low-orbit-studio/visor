import { readdirSync, statSync } from "fs"
import { extname, join, resolve } from "path"

/** An entry under the scanned folder that could not be read, and why. */
export interface SkippedEntry {
  path: string
  reason: string
}

export interface CollectedFiles {
  files: string[]
  skipped: SkippedEntry[]
}

/**
 * The files under `pathArg` with one of `exts`, shared by `check design` and
 * `check diff` (VI-886). A path that can't be read throws, so the caller
 * fails rather than reporting a green on 0 files. An entry inside it that
 * can't be read (a broken or looping symlink, a folder without read
 * permission) is skipped and named, and the rest is still scanned.
 */
export function collectFiles(pathArg: string, exts: Set<string>, skipDirs: Set<string>): CollectedFiles {
  const root = resolve(pathArg)
  const skipped: SkippedEntry[] = []
  const files: string[] = []

  if (!statSync(root).isDirectory()) {
    return { files: exts.has(extname(root)) ? [root] : [], skipped }
  }

  function recurse(dir: string, entries: string[]) {
    for (const entry of entries) {
      if (entry.startsWith(".") || skipDirs.has(entry)) continue
      const full = join(dir, entry)
      try {
        if (statSync(full).isDirectory()) recurse(full, readdirSync(full))
        else if (exts.has(extname(full))) files.push(full)
      } catch (err) {
        skipped.push({ path: full, reason: (err as NodeJS.ErrnoException).code ?? String(err) })
      }
    }
  }
  recurse(root, readdirSync(root))
  return { files, skipped }
}
