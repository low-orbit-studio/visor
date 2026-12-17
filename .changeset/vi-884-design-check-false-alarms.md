---
"@loworbitstudio/visor": minor
---

VI-884: `visor check design` no longer reports comments, sizes inside token names (`var(--profile-6px)`), colors in `var()` fallbacks, or font names inside other words (`onInteractOutside`). New `--changed-since <ref>` reports only findings on lines added since the merge base with `<ref>`; it exits 1 with a reason when git can't answer, even with `--no-fail`.
