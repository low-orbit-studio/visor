---
"@loworbitstudio/visor": patch
---

`visor check design` and `visor check diff` no longer report all clear on files they could not read. A path that doesn't exist or can't be read prints the reason and exits 1, even with `--no-fail`. An entry inside the folder that can't be read is skipped and named, and the JSON report gains a `skipped` list.
