/**
 * VI-889 — the main sweep runs this package's tests from packages/theme-engine,
 * CI runs them from the repo root. A schema read relative to process.cwd()
 * passes in one and fails in the other, so every read is relative to the test file.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("schema files are read relative to the test file", () => {
  it("no test reads visor-theme.schema.json from process.cwd()", () => {
    const offenders = readdirSync(__dirname)
      .filter((f) => f.endsWith(".test.ts"))
      .filter((f) => /process\.cwd\(\)[^\n]*visor-theme\.schema\.json/.test(readFileSync(join(__dirname, f), "utf-8")));
    expect(offenders).toEqual([]);
  });
});
