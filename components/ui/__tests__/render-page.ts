/**
 * Real-browser page harness for component tests (VI-655, VI-656).
 *
 * Bundles a component with one of its `visor render` fixtures exactly the way
 * `visor render` does, loads it in Chromium (or WebKit) against the real tokens and theme
 * CSS, and hands back the page. Chromium and esbuild are optional deps, so
 * `launch()` resolves to false where they are missing and callers self-skip.
 */

import { readFileSync } from "node:fs"
import {
  FIXTURES,
  buildEntrySource,
  buildHtml,
  pascalCase,
  resolveComponentFile,
  resolveThemeCssFile,
  resolveResetCssFile,
  resolveTokensCssFile,
} from "../../../packages/cli/src/commands/render"
import { forceSquircleFallback } from "../../../packages/theme-engine/src/generate-css"

const REPO_ROOT = process.cwd()
export const THEME = "neutral"

export interface Bundle { css: string; js: string }
export interface PageLike {
  setContent(html: string, opts: { waitUntil: "load" }): Promise<void>
  evaluate(expression: string): Promise<unknown>
  waitForFunction(expression: string, arg?: unknown, opts?: { timeout: number }): Promise<unknown>
  addStyleTag(opts: { content: string }): Promise<unknown>
  screenshot(opts: { clip?: { x: number; y: number; width: number; height: number } }): Promise<Buffer>
  hover(selector: string): Promise<void>
  mouse: { move(x: number, y: number): Promise<void>; down(): Promise<void>; up(): Promise<void> }
  emulateMedia(opts: { reducedMotion: "reduce" | "no-preference" }): Promise<void>
  close(): Promise<void>
}
interface BrowserLike { newPage(opts?: { viewport: { width: number; height: number }; deviceScaleFactor?: number }): Promise<PageLike>; close(): Promise<void> }
interface ServerLike { wsEndpoint(): string; close(): Promise<void>; kill(): Promise<void> }
interface EngineLike { launchServer(): Promise<ServerLike>; connect(wsEndpoint: string): Promise<BrowserLike> }

let browser: BrowserLike | null = null
// A browser server rather than a plain launch, so close() can kill a browser that hangs on close (VI-883).
let server: ServerLike | null = null
let esbuild: { build(opts: Record<string, unknown>): Promise<{ outputFiles?: Array<{ path: string; text: string }> }> } | null = null
const bundles = new Map<string, Bundle>()

/** Launch Chromium (or WebKit). Resolves false when playwright, the browser or esbuild is not installed. */
export async function launch(engine: "chromium" | "webkit" = "chromium"): Promise<boolean> {
  for (const mod of ["playwright", "@playwright/test"]) {
    try {
      const engines = (await import(mod)) as Record<typeof engine, EngineLike>
      server = await engines[engine].launchServer()
      browser = await engines[engine].connect(server.wsEndpoint())
      esbuild = (await import("esbuild")) as unknown as typeof esbuild
      return true
    } catch {
      await server?.kill().catch(() => {})
      browser = null
      server = null
    }
  }
  return false
}

/** Resolves true when `p` settles within `ms`, false when the time runs out first. */
function within(p: Promise<unknown>, ms: number): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined
  return Promise.race([
    p.then(() => true, () => true),
    new Promise<boolean>((done) => { timer = setTimeout(() => done(false), ms) }),
  ]).finally(() => clearTimeout(timer))
}

/** How long close() waits for a clean close before it kills the browser. */
export const CLOSE_LIMIT_MS = 3000

/**
 * Close the browser, killing it if a clean close takes longer than
 * CLOSE_LIMIT_MS. Under a full sweep a clean close can outlast vitest's 10s
 * hook timeout, so close() always finishes within twice the limit (VI-883).
 * No parameters: suites pass it straight to `afterAll`.
 */
export async function close(): Promise<void> {
  const s = server
  browser = null
  server = null
  if (s && !(await within(s.close(), CLOSE_LIMIT_MS))) await within(s.kill(), CLOSE_LIMIT_MS)
}

export const ready = (): boolean => browser !== null

const resetCss = () => readFileSync(resolveResetCssFile(REPO_ROOT)!, "utf-8")
const tokensCss = () => readFileSync(resolveTokensCssFile(REPO_ROOT)!, "utf-8")
const themeCss = () => readFileSync(resolveThemeCssFile(REPO_ROOT, THEME)!, "utf-8")

/** The bundled CSS and JS of one fixture, cached per fixture. */
export async function bundle(component: string, fixture: string): Promise<Bundle> {
  const key = `${component}/${fixture}`
  const cached = bundles.get(key)
  if (cached) return cached
  const spec = FIXTURES[component][fixture]
  const result = await esbuild!.build({
    stdin: {
      contents: buildEntrySource(resolveComponentFile(REPO_ROOT, component)!, spec, spec.export ?? pascalCase(component)),
      resolveDir: REPO_ROOT,
      loader: "tsx",
      sourcefile: "render-page-entry.tsx",
    },
    bundle: true,
    format: "iife",
    platform: "browser",
    jsx: "automatic",
    write: false,
    outdir: "render-page-out",
    define: { "process.env.NODE_ENV": '"production"' },
    banner: { js: "globalThis.process = globalThis.process || { env: {} };" },
    logLevel: "silent",
  })
  const out: Bundle = { css: "", js: "" }
  for (const f of result.outputFiles ?? []) {
    if (f.path.endsWith(".css")) out.css += f.text
    else if (f.path.endsWith(".js")) out.js += f.text
  }
  bundles.set(key, out)
  return out
}

/**
 * Open a fixture with transitions and animations off. `scopeCss` is applied to
 * #theme-scope, the element the theme class sits on; `componentCss` replaces
 * the bundle's CSS; `extraCss` is appended after it. `theme` swaps the default
 * neutral light theme for other theme CSS, its scope class and mode. `motion`
 * keeps animations on under that reduced-motion preference. `scale` sets the
 * device pixel ratio. `forceSquircle` draws the squircle fallback in any
 * engine (VI-841, `forceSquircleFallback`).
 */
export async function open(
  component: string,
  fixture: string,
  opts: {
    scopeCss?: string
    componentCss?: string
    extraCss?: string
    theme?: { css: string; className: string; mode: "light" | "dark" }
    motion?: "reduce" | "no-preference"
    /** Device pixels per CSS pixel. Default 1. */
    scale?: number
    forceSquircle?: boolean
  } = {},
): Promise<PageLike> {
  const b = await bundle(component, fixture)
  const page = await browser!.newPage({ viewport: { width: 720, height: 480 }, deviceScaleFactor: opts.scale ?? 1 })
  if (opts.motion) await page.emulateMedia({ reducedMotion: opts.motion })
  const force = opts.forceSquircle ? forceSquircleFallback : (css: string) => css
  const html = buildHtml({
    resetCss: resetCss(),
    tokensCss: tokensCss(),
    themeCss: force(opts.theme?.css ?? themeCss()),
    componentCss: force(opts.componentCss ?? b.css) + `\n#theme-scope { ${opts.scopeCss ?? ""} }\n${opts.extraCss ?? ""}`,
    bundleJs: b.js,
    themeClass: opts.theme?.className ?? `${THEME}-theme`,
    mode: opts.theme?.mode ?? "light",
  })
  await page.setContent(html, { waitUntil: "load" })
  await page.waitForFunction("document.getElementById('root') && document.getElementById('root').childElementCount > 0", undefined, { timeout: 10000 })
  // Pixel comparisons between two loads race a late web font under load.
  await page.evaluate("document.fonts.ready.then(function () { return true })")
  if (!opts.motion) await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; }" })
  return page
}

/**
 * VI-841: call first in any test of the unforced squircle fallback (the real
 * `@supports not (corner-shape: squircle)` gate). An engine that draws
 * `corner-shape` natively never takes that path, so the test would pass while
 * testing nothing.
 */
export async function requireNoCornerShape(page: Pick<PageLike, "evaluate">): Promise<void> {
  if ((await page.evaluate(`CSS.supports("corner-shape", "squircle")`)) !== false) {
    throw new Error("this WebKit draws corner-shape natively; the fallback is not being tested")
  }
}

/**
 * Compare two PNG screenshots in the browser (no image dependency): how many
 * pixels differ, and the largest per-channel difference out of 255. Chromium
 * re-rasterises rounded corners with ±1/255 jitter when pages render
 * concurrently, so "nothing visible changed" is `max <= 2`, not byte equality.
 */
export async function pixelDelta(a: Buffer, b: Buffer): Promise<{ n: number; max: number }> {
  const page = await browser!.newPage()
  const result = (await page.evaluate(`(async function () {
    async function decode(b64) {
      var img = await createImageBitmap(await (await fetch("data:image/png;base64," + b64)).blob());
      var c = new OffscreenCanvas(img.width, img.height), x = c.getContext("2d");
      x.drawImage(img, 0, 0);
      return { w: img.width, h: img.height, d: x.getImageData(0, 0, img.width, img.height).data };
    }
    var A = await decode(${JSON.stringify(a.toString("base64"))}), B = await decode(${JSON.stringify(b.toString("base64"))});
    if (A.w !== B.w || A.h !== B.h) return { n: A.w * A.h, max: 255 };
    var n = 0, max = 0;
    for (var i = 0; i < A.d.length; i += 4) {
      var d = 0;
      for (var k = 0; k < 4; k++) d = Math.max(d, Math.abs(A.d[i + k] - B.d[i + k]));
      if (d) { n++; if (d > max) max = d; }
    }
    return { n: n, max: max };
  })()`)) as { n: number; max: number }
  await page.close()
  return result
}

/**
 * Widest resting edge anywhere under #root, in px: the host outline, the
 * ::after outline, and any border that carries colour. Width is read raw — a
 * transparent edge still counts, because the switch has to zero the width.
 */
export const REST_EDGE = `(function () {
  var widest = 0;
  var read = function (cs) { return cs.outlineStyle === "none" ? 0 : parseFloat(cs.outlineWidth) || 0; };
  var visible = function (c) { return c !== "transparent" && !/rgba\\([^)]*,\\s*0\\)$/.test(c); };
  var els = document.querySelectorAll("#root *");
  for (var i = 0; i < els.length; i++) {
    var cs = getComputedStyle(els[i]);
    widest = Math.max(widest, read(cs), read(getComputedStyle(els[i], "::after")));
    ["Top", "Right", "Bottom", "Left"].forEach(function (s) {
      if (cs["border" + s + "Style"] !== "none" && visible(cs["border" + s + "Color"])) {
        widest = Math.max(widest, parseFloat(cs["border" + s + "Width"]) || 0);
      }
    });
  }
  return widest;
})()`
