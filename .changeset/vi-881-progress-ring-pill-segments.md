---
"@loworbitstudio/visor": minor
"@loworbitstudio/visor-theme-engine": minor
---

VI-881: ProgressRing's track segments between `ticks` now have round (pill) ends, like the arc's caps, and the gap at each tick stays the notch width. The digits in the middle are centred by their ink (measured in their own font, so a "1"'s side bearings no longer pull them off centre) at one, two and three figures, with the % hung off their top right as a superscript outside the centring. The % now defaults to `--text-secondary` (was `--text-tertiary`), so it meets WCAG AA (4.5:1) on the page.
