---
"@loworbitstudio/visor": minor
"@loworbitstudio/visor-theme-engine": minor
---

VI-880: add ProgressRing, a large ring that shows how far a load really is. `<ProgressRing value={n} label="…" />` is a `role="progressbar"` (value in round tens) that never draws less than it already has; a rise of more than 2 points eases over `jumpDuration` (300ms, `--progress-ring-jump-duration`) with `easing` (InOutQuad), and reduced motion draws at once. Props for size, stroke and track width, gradient stops (`colors`), `gradient` (conic, linear, solid) and `angle`, `cap` (round, flat), `blur`, `trackBlur`, step `ticks` (notches in the track), `note`, `delay`, and `state` (loading, done hand-off, failed). `useProgressRingPace({ start, marks, plan, arrived, failed })` paces it by a load's real steps. The theme engine adds the `progress-ring` component-token family (size, stroke, from/via/to, track and frost, sheen, words, timing). `npx visor add progress-ring`.
