// @vitest-environment node
/**
 * VI-883 — close() has a time limit. Under a full sweep Chromium can take
 * longer to close than vitest's 10s hook timeout, which failed every suite's
 * `afterAll(close)`. A fake browser server whose close() never settles proves
 * close() gives up, kills the process and returns inside its limit.
 */

import { expect, it, vi } from "vitest"

const kill = vi.fn(async () => {})

vi.mock("playwright", () => ({
  chromium: {
    launch: async () => ({ newPage: async () => ({}), close: () => new Promise<void>(() => {}) }),
    launchServer: async () => ({
      wsEndpoint: () => "ws://fake",
      close: () => new Promise<void>(() => {}),
      kill,
    }),
    connect: async () => ({ newPage: async () => ({}), close: () => new Promise<void>(() => {}) }),
  },
}))

it("close returns within its limit when the browser hangs", async () => {
  const { CLOSE_LIMIT_MS, close, launch, ready } = await import("./render-page")
  expect(await launch()).toBe(true)

  vi.useFakeTimers()
  let returned = false
  void close().then(() => { returned = true })
  await vi.advanceTimersByTimeAsync(CLOSE_LIMIT_MS)
  vi.useRealTimers()

  expect(returned).toBe(true)
  expect(kill).toHaveBeenCalledOnce()
  expect(ready()).toBe(false)
})
