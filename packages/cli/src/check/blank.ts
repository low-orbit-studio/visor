/**
 * Blanking helpers for the text rules in `design.ts` (VI-884).
 *
 * Each one overwrites the part a rule must not read with spaces. Length and
 * line breaks stay the same, so a finding's line number is still right.
 */

import { parseJsx } from "./jsx-ast.js"

/** `.` skips every line terminator, so only visible characters are replaced. */
function blank(text: string): string {
  return text.replace(/./g, " ")
}

/** Strings and unquoted url() are matched first so a comment mark inside one is kept. */
const CSS_STRING_URL_OR_COMMENT_RE =
  /"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'|url\(\s*(?!["'\s])(?:\\.|[^)\\\n])*\)|\/\*[\s\S]*?(?:\*\/|$)/gi

export function blankCssComments(source: string): string {
  return source.replace(CSS_STRING_URL_OR_COMMENT_RE, m => (m.startsWith("/*") ? blank(m) : m))
}

/**
 * Blank the comments Babel found. A file that cannot be parsed comes back
 * unchanged, which leaves the rules' own line-prefix checks to skip comments.
 */
export function blankCodeComments(source: string): string {
  const ast = parseJsx(source) as { comments?: { start: number; end: number }[] } | null
  let out = ""
  let pos = 0
  for (const { start, end } of ast?.comments ?? []) {
    if (start < pos) continue
    out += source.slice(pos, start) + blank(source.slice(start, end))
    pos = end
  }
  return out + source.slice(pos)
}

/** A custom property name, including escapes (`--space-1\.5px`). */
const CUSTOM_PROPERTY_RE = /(?<![\w-])--(?:[\w-]|[\u0080-\uffff]|\\.)+/g

export function blankCustomPropertyNames(line: string): string {
  return line.replace(CUSTOM_PROPERTY_RE, blank)
}

/** `var(--name,` up to the comma. The name may hold a template `${…}`. */
const VAR_WITH_FALLBACK_RE = /(?<![\w-])var\(\s*(?=--|\$\{)(?:\$\{[^}]*\}|[^\s,()"'`$])+\s*,/gi

/** Blank every `var()` fallback, up to the parenthesis that closes that `var(`. */
export function blankVarFallbacks(source: string): string {
  let out = ""
  let pos = 0
  for (const m of source.matchAll(VAR_WITH_FALLBACK_RE)) {
    const start = m.index + m[0].length
    if (start < pos) continue // nested in a fallback that is already blank
    let end = start
    for (let depth = 1; end < source.length; end++) {
      if (source[end] === "(") depth++
      else if (source[end] === ")" && --depth === 0) break
    }
    if (end === source.length) continue // never closed: hide nothing
    out += source.slice(pos, start) + blank(source.slice(start, end))
    pos = end
  }
  return out + source.slice(pos)
}
