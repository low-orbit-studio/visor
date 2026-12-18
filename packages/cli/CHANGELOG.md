# Changelog

## 1.69.0

### Minor Changes

- 32557c2: VI-884: `visor check design` no longer reports comments, sizes inside token names (`var(--profile-6px)`), colors in `var()` fallbacks, or font names inside other words (`onInteractOutside`). New `--changed-since <ref>` reports only findings on lines added since the merge base with `<ref>`; it exits 1 with a reason when git can't answer, even with `--no-fail`.

### Patch Changes

- 61258e6: `visor check design` and `visor check diff` no longer report all clear on files they could not read. A path that doesn't exist or can't be read prints the reason and exits 1, even with `--no-fail`. An entry inside the folder that can't be read is skipped and named, and the JSON report gains a `skipped` list.

## 1.68.0

### Minor Changes

- 4700ed4: VI-878: PhotoDrop's file mode takes an optional `file.preview`, a picture of the picked file (a photo's own URL). Once a file is picked, the tile draws that picture in place of the icon; the name, the hint and Remove stay the same.

## 1.67.0

### Minor Changes

- b63661a: VI-881: ProgressRing's track segments between `ticks` now have round (pill) ends, like the arc's caps, and the gap at each tick stays the notch width. The digits in the middle are centred by their ink (measured in their own font, so a "1"'s side bearings no longer pull them off centre) at one, two and three figures, with the % hung off their top right as a superscript outside the centring. The % now defaults to `--text-secondary` (was `--text-tertiary`), so it meets WCAG AA (4.5:1) on the page.

### Patch Changes

- Updated dependencies [b63661a]
  - @loworbitstudio/visor-theme-engine@0.51.0

## 1.66.0

### Minor Changes

- a0db81d: VI-880: add ProgressRing, a large ring that shows how far a load really is. `<ProgressRing value={n} label="…" />` is a `role="progressbar"` (value in round tens) that never draws less than it already has; a rise of more than 2 points eases over `jumpDuration` (300ms, `--progress-ring-jump-duration`) with `easing` (InOutQuad), and reduced motion draws at once. Props for size, stroke and track width, gradient stops (`colors`), `gradient` (conic, linear, solid) and `angle`, `cap` (round, flat), `blur`, `trackBlur`, step `ticks` (notches in the track), `note`, `delay`, and `state` (loading, done hand-off, failed). `useProgressRingPace({ start, marks, plan, arrived, failed })` paces it by a load's real steps. The theme engine adds the `progress-ring` component-token family (size, stroke, from/via/to, track and frost, sheen, words, timing). `npx visor add progress-ring`.

### Patch Changes

- Updated dependencies [a0db81d]
  - @loworbitstudio/visor-theme-engine@0.50.0

## 1.65.0

### Minor Changes

- fedea36: VI-876: Lightbox images take an optional `downloadUrl` (a "Download Full Res" link beside Close) and `caption` (shown under the photo).

### Patch Changes

- 6787a15: VI-872: `PhoneInput`'s country button is named with its dial code in plain words ("... currently selected United States +1"), not only in parentheses, so axe's label-in-name check passes. Nothing on screen changes.
- f268abf: VI-875: `FieldControl` grows for a textarea on its own, without `tall`. Single-line fields and an explicit `tall` look the same as before.
- a8f0e4d: VI-877: `PhoneInput` now applies its module's `width: 100%` wrapper class, so the input and its country list fill the field instead of shrinking in a flex parent.

## 1.64.1

### Patch Changes

- 65cd02a: VI-869: `OTPInput` lets a full code be corrected. Retyping the digit a box already holds moves to the next box without calling `onChange`, and clearing a box leaves the other digits where they are. While a box is empty, `onChange` still emits the digits present, joined.

## 1.64.0

### Minor Changes

- f836eb6: `npx visor add before-after-compare` ships BeforeAfterCompare, a before/after capture pair for review surfaces. Four modes: Side by Side (top-aligned, stacking under 768px), Swipe (a clip-path divider that is a `role="slider"` the arrow keys move), Flip (an instant blink on click or Space) and Diff (a pixel diff in the browser, changed regions boxed, with a stat line). Keys 1 to 4 switch mode and Z toggles a synced 2.5x loupe; a faint crosshair follows the pointer on both images. In Side by Side and Diff a click drops a numbered mark at the same spot on both images (0 to 1 coordinates plus capture CSS pixels), and `markLine` writes it as `n. <label> at x X, y Y`. A capture under 600px wide draws at its CSS width, never scaled up, in a bezel concentric with its screen. The pixel engine is the new `capture-diff` registry lib (`lib/capture-diff.ts`), shared with FidelityMirror: its new `onDiff` prop runs the same diff when both sides are image sources and reports the result, with no visible change.
- 64c1fca: Add OptionCards (VI-864): a radiogroup of 2–4 lettered option cards, each with a label, a one-line detail and its pros and cons, a Recommended mark on at most one card, and a selection ring that slides to the picked card (a CSS transition, off under reduced motion). Arrows move and select, A/B/C pick while focus is in the group, and the cards stack under 900px.
- 28e44cb: feat: add DecisionDock (VI-865), a floating answer bar with keys and a sent state
  
  `npx visor add decision-dock` ships a frosted bar, sticky at the bottom of the view, carrying the item's context and its answer buttons, each with its key. `kind="approve"` is Needs Work (N) and Approve (A); `kind="pick"` is Needs Work and Send X (Enter), disabled with no key until `choice` is set; `kind="run"` is Needs Work and I Ran It (R). Needs Work opens a note in place that sends with ⌘↵ and closes with Esc. An answer calls `onAnswer(verdict, note?)` and turns the bar into a sent state: a drawn check, the verdict line and a progress bar that calls `onAdvance` when it fills (`--decision-dock-advance`, 1.2s). Over a photo (`data-glass="on"`) it reads the glass layer. Below 640px it spans the screen and the buttons share the row. CSS keyframes only, no animation library.
- aefb6c0: InfographicBar gets a selectable mode, a band of counts that is also a list's filter (VI-868). Pass `value`, `defaultValue` or `onValueChange` and the band becomes a radiogroup: each cell is a radio with `aria-checked`, arrow keys move focus and selection together, and `onValueChange` reports the cell's `id`. A pressed plate slides between cells: a lifted plate on a light page, a 9% ink wash in dark, with the hairline dividers hidden beside it. The selectable band has no border and sits on one tint (the page mixed 6% toward the ink), draws a 44px count over a 13px sentence-case caption, and keeps cells at least 124px wide with a 4px concentric inset. The read-only band is unchanged.

## 1.63.1

### Patch Changes

- 8cb7e79: FieldError's icon sits at the top left: centred on the message's first line, so a message that wraps runs on below it instead of the icon centring against every line (VI-862). `field.error-icon-size` now sets the icon's width and height, so a theme sizes it even when the icon was passed a fixed size.
- Updated dependencies [8cb7e79]
  - @loworbitstudio/visor-theme-engine@0.49.1

## 1.63.0

### Minor Changes

- b0162d0: Spinner glyph slot (VI-860): a theme sets `components.spinner.glyph` to a mask image (a `data:` URI) and the ring Spinner draws that glyph in place of its border ring, inked with `glyph-color` (default tone) or `primary-edge-color` (primary tone). A theme that leaves it unset renders exactly as before.

### Patch Changes

- ac40652: NumberInput invalid look (VI-821): when its input carries `aria-invalid="true"`, NumberInput draws the same invalid fill and inset ring Input draws, from the shared `--input-bg-invalid` and `--control-invalid-*` tokens, and keeps the ring while focused. Under `data-glass="on"` it takes the Field box's glass error look (the glass hover fill and an ink line).
- Updated dependencies [b0162d0]
  - @loworbitstudio/visor-theme-engine@0.49.0

## 1.62.0

### Minor Changes

- 76bf5ae: Field gains `FieldControl`, the box a control sits in: an Input, Textarea or Select trigger inside fills it and goes bare, and the box draws the fill, the shared control edge, the focus ring (2px on keyboard focus, valid or invalid) and the invalid look from the control's `aria-invalid`. `tall` lets the box grow with a Textarea. Glass is off by default; inside `data-glass="on"` the box takes the glass layer's control fill, hover fill, ring, ink and blur. `FieldLabel` takes `optional`, which adds an "optional" mark inside the label. The error colour is now a theme value, `field.error-color` (unset, `--text-error`); under glass the error line and the invalid edge take the glass layer's on-photo ink. The theme engine's `field` family gains `gap`, `text-inset`, the label's weight, line height and optional mark, the hint's size, colour and line height, the error line's colour, weight, line height, icon gap and size, the invalid fill, line and width, and the box's height, corners, fill, hover fill, focus ring colour and width, padding, type, placeholder colour and tall heights and padding. Each falls back to what Field drew before, so a theme that binds none of them renders unchanged.

### Patch Changes

- Updated dependencies [76bf5ae]
  - @loworbitstudio/visor-theme-engine@0.48.0

## 1.61.0

### Minor Changes

- d1b2ebf: Profile Menu takes `trigger="avatar"` for a top bar's account menu: the round avatar alone, ringed in the theme's key colour (`--primary`) on hover and while open, opening downward and aligned to the end, with the name and email in the menu header. The avatar menu renders in place beside its trigger and draws on Popover's skin: the `popover` hooks (corners, inset, fill, shadow, row fill) and, inside `data-glass="on"`, the glass layer's fill, lift, blur, shadow and ink; on a plain page it stays solid with no blur. Over a photo the avatar itself takes the glass control fill, blur and ink. Its rows sit softly in the panel with a gap between them. Profile Menu also takes `defaultOpen` (its first open leaves focus where it is) and `modal` (default true). `DropdownMenuContent` gains an optional `container`, the element it portals into (default: the end of the page). The default `"row"` trigger is unchanged.
- 503a779: `npx visor add photo-backdrop` ships PhotoBackdrop, the photo behind a surface, lifted from the Honcho kit's backdrop without its `motion` dependency. Changing `current` fades the new background in over the last once its photo has loaded, settling from a 1.06 zoom, as CSS animations (`--photo-backdrop-*` variables, defaulting to the theme's `--motion-duration-page` and in-out curve); reduced motion drops the zoom and makes the fade near-instant. Upcoming photos preload one at a time at low priority after the photo on screen, `focal` keeps the subject in frame, `--photo-backdrop-fallback` shows until the first photo loads, and a `srcSet` builder prop replaces Honcho's file naming. With no `current` it renders nothing.
  
  visor-core's glass switch now also matches any element holding a PhotoBackdrop as a direct child (`:has(> [data-slot="photo-backdrop"])`), so glass is on exactly where a photo is drawn.

## 1.60.0

### Minor Changes

- b9440b0: Card gets a glass variant and an editable state. `variant="glass"` draws a glass fill and an edge on two `aria-hidden` layers placed before the content, so a blurred field inside still blurs the photo. Under `data-glass="on"` the layers read the glass layer (fill, lift, blur, shadow, and an edge blended `soft-light`); everywhere else they draw the card surface and a 1px border with no blur. `editable` renders the card as a `<button type="button">` with a pen in the corner; on hover the fill steps up, the shadow deepens and the pen fills with the key colour, without moving the card, and `data-flash` plays a 1.6s ring in the key colour after a save. `as` picks the element (`div`, `section`, `main` or `button`). The theme engine gains a `card` family: `radius`, `glass-bg`, `glass-filter`, `glass-shadow`, `glass-display`, `edge-display`, `editable-hover-bg`, `editable-hover-shadow`, `pen-size` and `pen-inset`, each falling back to what Card drew before, so a plain `<Card>` renders as it did.
- f8d6cef: ToggleGroup's option rows take a `description` line and, on a single group, a round mark. `description` on a `ToggleGroupItem` adds a second line under the label; the label stays the row's accessible name and the description becomes its accessible description, after any `aria-describedby` id the caller passes. `mark` on a single option group puts a round mark on each row that fills with a check in the theme's key colour (`--interactive-primary-bg`) when the row is picked. The multiple-choice box now draws the same Phosphor bold check. The row's blur now reads the glass layer: it is `--glass-on-control-blur` inside `data-glass="on"` and none everywhere else, so plain pages get solid rows. The theme engine adds `option-description-text` and `option-description-font-size` to the `toggle-group` family and drops `option-blur`, which the glass layer's `control-blur` replaces; a theme that still binds `option-blur` must remove it. Without the new props, rows render the markup they did before.
- f73086d: Popover takes skin hooks, reads the glass layer and can stay mounted. With `forceMount` on `PopoverContent`, the panel renders in place after its trigger and never unmounts: it fades in and out with a small rise (no rise under reduced motion), is `inert` while closed so the keyboard and screen readers skip it, leaves focus on the trigger when it opens and returns focus to the trigger on close when focus was inside it. The caller places it with its own class. The theme engine gains a `popover` family: `radius`, `padding`, `bg`, `shadow`, `duration`, `easing`, `rise`, `item-bg` and `item-bg-hover`, each falling back to the look Popover drew before, so an unbound theme renders as it did. Inside `data-glass="on"` an in-place panel takes the glass layer's fill, lift, blur, shadow and ink (a bound `bg` or `shadow` still wins); elsewhere it stays solid with no blur. In a stay-mounted panel, menu rows (ghost Buttons) draw a soft tint of the ink, the glass layer's control fill over a photo, instead of the theme's solid ghost fill. A Popover without `forceMount` still portals, keeps the theme's ghost fill, unmounts on close and moves focus into the panel as before.
- fab71e2: Stepper gains a `rail` variant: a side list of form sections, used vertically. Each `StepperTrigger` is one row-wide button holding a dot mark and its label (the trigger's children), with no circles, glyphs or separators; the current row's mark stretches to a pill and its trigger carries `aria-current="step"`. The four states are one ink at 100/64/40/24%: the theme's `--text-primary`, or under `data-glass="on"` the glass ink in light (dark ink on the light glass panel) and, in dark, the glass layer's scrim ink (white) with FormDeck's soft label shadow. The default and prominent variants are unchanged. The theme engine adds a `stepper` component-token family (`rail-gap`, `rail-padding`, `rail-mark-gap`, `rail-font-size`, `rail-font-weight`, `rail-letter-spacing`, `rail-mark-size`, `rail-mark-active-width`) and three glass values for the dark photo look: `scrim` (dark glass under white labels on a photo, default `rgb(0 0 0 / 0.55)`, so white clears 4.5:1 over any photo, even pure white), `scrim-ink` (default white) and `ink-shadow`. visor-core's `[data-glass="on"]` switch already copies every glass key generically, so with no switch change its built `tokens.css` now also sets `--glass-on-scrim`, `--glass-on-scrim-ink` and `--glass-on-ink-shadow` (and `[data-glass="off"]` clears them): that new output is visor-core's bump.
- 04d9aab: feat: add PhotoDrop (VI-812), a squircle photo or file drop tile lifted from the Honcho kit
  
  `npx visor add photo-drop` ships a squircle tile for one photo or file. The real file input covers it, so click, drop and keyboard go through the browser's picker; hovering, focusing or dragging a file over it wakes the dashed edge into marching ants, and a picked photo fills the same shape with a camera badge. `size` sets the side (220, or 128 in file mode); the squircle clip and edge are one JS superellipse path at any size. `progress` (0 to 1, or `"indeterminate"`) draws a ring in the key colour along the edge and dims the photo; `failed` draws the error edge and a Try Again pill that calls `onRetry`; `locked` shows a lock badge, "Locked" and `lockedReason`; `readOnly` shows the photo only. Locked, read-only and uploading render no input. `onPick(url, file)` hands over the preview URL and the File. Animations are CSS only. Glass is off by default: the tile never blurs, and under `data-glass="on"` it takes the glass layer's control fill and its badges blur with the control blur. Every visual value is a `--photo-drop-*` variable over Visor tokens.
- e301c76: Add RichText, safe markup for text that comes from a database: `*bold*`, `_italic_`, `[label](url)`, blank-line paragraphs, single-newline line breaks and `- ` lists, and nothing else. It never parses HTML, so tags show as plain text, and a link renders only for `http:`, `https:` and `mailto:` (with `target="_blank"` and `rel="noreferrer"`); any other scheme renders its label as plain text. Paragraphs and lists are block spans, so it can sit inside a `<p>`; `elements` renders bare `p`/`ul`/`li`/`a`/`b`/`i` for a host that styles them. `dashes` draws Satoshi's en dash at en-dash width, and `dashes(text)` is exported for plain strings. Link text inherits the host's ink; the theme engine adds the `rich-text` component family with `link-underline` (`--rich-text-link-underline`, default the host's ink at 40%). The cross-platform-manifest-sync rule skips a React manifest that declares `flutter_sibling: none`. `npx visor add rich-text`.
- de74162: Add ScrollHint and useKeepGoing for long forms. ScrollHint is a "More Below" pill pinned to a scroll box's bottom edge while there is more to scroll; render it as the box's last child. `useKeepGoing(boxRef, pending)` returns `more`, `below` (a pending field sits below the fold, so the main button can read "Keep Going") and `go()`, which scrolls the next pending field a fifth of the way down the box and focuses it on a fine pointer. The pill is a solid chip by default and turns to the page colour at 70% with the glass layer's control blur inside `data-glass="on"`. It shows and hides in CSS, with no animation dependency. The new `scroll-hint` component-token family (`bg`, `border`, `color`, `glass-bg`, `gap`) skins it. `visor render` fixtures can now set `element` to mount a hook-driven part. `npx visor add scroll-hint`.
- 6ed91b5: feat: add AnimatedTitle (VI-815), lifted from the Honcho kit's TitleWords and rebuilt in CSS
  
  `npx visor add animated-title` ships a title drawn word by word with CSS keyframes and a per-word `animation-delay` (word i starts at `delay + i × stagger`), with no animation library. `animation="blur"` (default) lifts each word 6px into focus from a 14px blur (1.1s, 60ms apart); `rise` slides it up out of a mask (1.05s, 55ms apart); `weight` fades it in from weight 300 to 520 (1.3s, 50ms apart). The curve is the theme's `--motion-easing-enter`; durations and staggers are `--animated-title-duration` / `--animated-title-stagger` with the kit's numbers as defaults. `play={false}` holds the words on their first frame, `delay` (ms) sets `--animated-title-delay`, `format` draws each word, and `as` picks the element (default `h2`). Screen readers read the full title once from a visually hidden copy; the words are `aria-hidden`. Under reduced motion the title shows settled with no animation.
- 268f607: ThemeToggle reads the glass layer. Inside `data-glass="on"` it takes the glass layer's control fill, hover fill, ring and ink and blurs the photo behind it with the control blur, the same values Button's `glass` variant reads; everywhere else it stays a solid button with no `backdrop-filter`. It stays round where a theme draws squircle corners. ThemeToggle and PhotoPicker take their easing from `--motion-easing-enter`, and PhotoPicker's draw wave from `--motion-duration-enter` when the theme sets it. `visor render` gains a `glass` fixture for both.
- 38d159a: Add `TabsList variant="keyed"`: a wrapping row of 36px tabs with one highlight (a 1px key-colour edge over a 10% key fill) that slides in x and y to the active tab over 450ms. It re-measures on resize, font load and when tabs are added, removed or reordered, and jumps under `prefers-reduced-motion`. Resting labels sit at 55% ink (80% on hover, full when active); a leading 16px icon sits at 45% and takes the key colour when active. Extra children after the label render inside the trigger. `size="compact"` narrows the side padding to 10px. Four new `tabs` component tokens skin it: `keyed-key`, `keyed-fill`, `keyed-ink`, `keyed-radius` (`--tabs-keyed-*`). `npx visor add tabs`.

### Patch Changes

- dce2224: Button: under the glass switch (`data-glass="on"`), the outline variant takes the glass control's wash, ink, ring and blur, so no button over a photo is a bare edge (VI-829).
- Updated dependencies [b9440b0]
- Updated dependencies [f8d6cef]
- Updated dependencies [f73086d]
- Updated dependencies [fab71e2]
- Updated dependencies [e301c76]
- Updated dependencies [de74162]
- Updated dependencies [38d159a]
  - @loworbitstudio/visor-theme-engine@0.47.0

## 1.59.1

### Patch Changes

- 698b375: VI-841: `forceSquircleFallback(css)`, a test-only hook that draws the Safari squircle fallback in any engine. It turns every `@supports not (corner-shape: squircle)` gate into `@media all` and turns native `corner-shape` off, so fallback tests keep working in a Playwright WebKit that draws `corner-shape` natively (1.64+). Production CSS is unchanged. The concentric scan (`visor-core/test-utils`) now reads a box drawing the fallback as a squircle even where the engine also reports a native corner.
- Updated dependencies [698b375]
  - @loworbitstudio/visor-theme-engine@0.46.0

## 1.59.0

### Minor Changes

- 0decc45: VI-840: add ReachRings and a stepped RadioGroup variant. `<ReachRings levels={4} value={n} icon={…} size="default" | "compact" />` draws concentric rings, the innermost a filled core holding the icon, and lights `value + 1` of them from the centre out (0 = the core alone, `levels - 1` = every ring, -1 = none), 70ms apart over a 500ms ease-out, with no transition under `prefers-reduced-motion`. It is `aria-hidden`; 148px across with 20px steps, or 112px with 15px steps compact. `<RadioGroup variant="stepped">` draws one row of equal tiles in a well, each `RadioGroupItem` an `icon` over its `title`; the chosen tile takes a 12% key fill, a 35% key hairline and a lit top edge, a disabled tile drops to 35% and is skipped by the arrow keys, and `size="compact"` sets the labels at 10px. The theme engine adds the `reach-rings` (key, ring, glyph, core-ink) and `radio-step` (key, well, well-radius, ink, icon-size, selected-bg, selected-border) component-token families. `npx visor add reach-rings`.

### Patch Changes

- Updated dependencies [0decc45]
  - @loworbitstudio/visor-theme-engine@0.45.0

## 1.58.0

### Minor Changes

- 41713ad: Alert: the soft appearance draws on glass inside the glass layer's `data-glass="on"` switch — the glass fill and blur, a full hairline outline and every tone in the glass ink instead of its tone colour. There the neutral note (`default` and `info`) also draws its icon at `--alert-icon-size`, so every tone's text starts in one column. Off the switch it renders exactly as before.
- c30e747: KeyValueList takes skin hooks and reads the glass layer. The theme engine gains a `key-value-list` family: label `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-transform`, `color` and `padding-top`; value `font-size`, `font-weight`, `line-height`, `color`, `text-wrap`, `overflow-wrap` and `font-variant-numeric`; the horizontal `columns`, `item-gap` and `item-align`; `item-padding`, `row-gap` and a `divider` between rows of a one-column list; and `panel-bg`, `panel-border-color`, `panel-radius` and `panel-padding`. Each falls back to the look KeyValueList drew before, so an unbound theme renders as it did. A new `surface="panel"` draws the theme's card surface and border, and inside `data-glass="on"` turns to the glass layer's fill, lift and blur with its edge cleared; a list with no surface never blurs. A new `as="span"` renders spans throughout, so the list fits inside a `<button>` tile.
- 2d6c540: OfflineBanner gains `variant="pill"`, a compact inline pill for a top bar, and a `detail` prop shown after the label as `· {detail}` (with a detail the root drops its `aria-label`, so the status reads the whole text). The pill is solid by default and reads the glass layer's control fill, ring, ink and blur inside `data-glass="on"`. Text gains `size="eyebrow"`, an all-caps row label whose weight and colour come from its own hooks unless the caller passes `weight` or `color`. StatusDot reads `--status-dot-size` (6px unset) and `--status-dot-color` (each tone's token unset). Chip's default variant now honours `--chip-bg` and `--chip-text-color`. The theme engine gains a `status-dot` family (`size`), an `offline-banner` family (`pill-height`, `pill-padding-x`, `pill-gap`, `pill-font-size`, `pill-font-weight`, `pill-detail-font-weight`, `pill-detail-opacity`, `pill-icon-size`, `pill-bg`, `pill-text-color`, `pill-border`) and the Text family's `eyebrow-*` keys (`font-size`, `text-transform`, `letter-spacing`, `font-weight`, `color`, `gap`). Every hook falls back to what each component drew before, so an unbound theme renders as it did.
- a00873c: SegmentedControl's well reads the glass layer. Inside `data-glass="on"` the well blurs the photo behind it with the glass layer's control blur and, when the theme leaves `segmented-control.track-bg` unbound, takes the glass layer's control fill; a theme's own `track-bg` still wins. Everywhere else the well is solid with no `backdrop-filter`, so a page without glass renders exactly as before. The theme engine's `segmented-control` family description and the schema say so.
- 1e85e96: SegmentedProgress sections (VI-809): with `steps`, each step takes a `weight` (its share of the width), a step with `onSelect` is a button for jumping back to it, a current step's `fill` (0 to 1) sets how far its segment is filled, and `revealLabels` hides pending labels and fades them in as their steps fill. Under `data-glass="on"` the labels read the glass layer's control ink (`components.glass.control-ink`) and the track its fill and blur; elsewhere they keep the theme's text inks and a solid track. Steps that set none of these render as before.
- ac3c226: VI-824: Button's outline face gets its own hooks, so a theme can draw the Honcho kit's outline squircle button. New `components.button` keys `outline-bg` (resting fill), `outline-padding`, `outline-font-weight`, `outline-ring-color` and `outline-backdrop-filter` (so it can frost over a photo like the glass icon button) set the outline variant alone, over the size and family padding, weight and the shared control edge. Unbound, the outline renders exactly as before.
- 2556e35: **Visual change to defaults.** Nested corners are now concentric by default. In SegmentedControl, the ToggleGroup `outline` track, the default Tabs list and ThemeSwitcher, the selected item's radius (the item, the sliding indicator, the hover fill and the focus ring) is now worked out in CSS as the track radius minus the track's padding and border. A theme can no longer let the two drift apart. On the default theme, SegmentedControl and outline ToggleGroup items go from 6px to 3px at sm and md, from 8px to 7px at lg and from 4px to 3px at xs. Tabs triggers are now pills inside the pill list. ThemeSwitcher is still a pill inside a pill. A theme that binds only `--segmented-control-radius` (or `--tabs-list-radius`) gets matching inner corners. `--segmented-control-radius: 999px` on its own now gives a round switch.
  
  `--segmented-control-item-radius`, `--segmented-control-indicator-radius`, `--toggle-group-xs-item-radius` and `--tabs-trigger-radius` still work as explicit overrides. Leave them unset to get the derived radius. The default ToggleGroup variant (no track) and the line Tabs variant are unchanged. `@loworbitstudio/visor-core/test-utils` exports `expectConcentric(outer, inner)` and `measureConcentric`. They measure the gap from the bounding rects and check inner = max(0, outer − gap) to within 0.5px. Re-copy with `npx visor add segmented-control toggle-group tabs theme-switcher --overwrite`.
- db1e285: VI-839: squircle themes draw squircles in Safari. Where `corner-shape` is missing (Safari on macOS and iOS), a `corners: squircle` theme's base layer now defines `--squircle-radius` and `--squircle-clip`, and Button, Dialog, SegmentedControl, ToggleGroup, Meter, Badge and Chip draw the squircle from them: a circle at 0.54 of the radius under a `clip-path: shape()` that trims only what it draws outside the squircle, so focus rings and shadows stay whole, and edges redrawn on a squircle ring layer (`--squircle-ring`). Inputs, cards and tabs stay round in Safari: their halo or shadow hugs the box, which Safari cannot shape to a clip. Chromium and round themes are unchanged. The concentric scan (`visor-core/test-utils`) reads a fallback box as its squircle.

### Patch Changes

- c45c2fa: **Nested corners are concentric across the catalog (VI-838).** Tabs triggers and the ThemeSwitcher's end segment now sit the same distance from the track's end as from its top. The SegmentedControl / ToggleGroup sliding indicator is placed from fractional rects (it was up to 1px off one end) and follows its items when they resize, for example when web fonts land. The contract Meter's track is now a pill, with the bar inset 9px all round as a pill inside it (radius derived from the track). BillingSlider's colour layers clip to the rail's rounded ends. Menu items in Select, TimePicker, DropdownMenu, ContextMenu, Menubar and Combobox take the menu radius minus its padding (Select and TimePicker go from 2px to 4px on the default theme), and Menubar triggers fill the bar's height. Re-copy with `npx visor add tabs theme-switcher toggle-group segmented-control meter billing-slider select time-picker dropdown-menu context-menu menubar combobox --overwrite`.
  
  `@loworbitstudio/visor-core/test-utils` now exports `scanConcentric`, which finds every rounded box drawn inside another on a page (open shadow roots included) and checks inner = outer − gap with an even gap on both axes. Run it with `page.evaluate(scanConcentric, { root: "main" })`.
- Updated dependencies [c30e747]
- Updated dependencies [2d6c540]
- Updated dependencies [a00873c]
- Updated dependencies [ac3c226]
- Updated dependencies [2556e35]
- Updated dependencies [db1e285]
  - @loworbitstudio/visor-theme-engine@0.44.0

## 1.57.0

### Minor Changes

- b2e8d18: Spinner takes a `delay` (milliseconds): it shows nothing until the wait passes, then fades in, so a quick load never flashes it. The delay is a CSS `animation-delay`, so server and client markup match, and under reduced motion the ring stops turning but still fades in. A new `showLabel` option shows the `label` as visible words beside the spinner, in one `role="status"` wrapper that the delay fades as a whole. Callers that set neither render exactly as before. The theme engine's `spinner` family gains `appear-duration`, `label-gap`, `label-font-size`, `label-font-weight` and `label-color`.
- 36eb4f8: NumberInput takes skin hooks for its field and its − and + buttons, and reads the glass layer. The theme engine gains a `number-input` family: `bg`, `bg-focus`, `border`, `radius`, `height`, `value-width`, `value-font-size`, `value-font-weight`, `button-size`, `button-inset`, `button-radius`, `button-color`, `button-hover-bg` and `icon-size`, each falling back to the look NumberInput drew before, so an unbound theme renders as it did. Inside `data-glass="on"` the field takes the glass layer's control fill, focused fill, ring, ink and blur; elsewhere it stays solid with no blur. ArrowUp and ArrowDown now step the value by `step` and hold at `min` and `max` (a caller's `onKeyDown` runs first and can cancel the step), the − button disables at `min` and the + button at `max`, and from empty the first press lands on `min` when one is set.
- f97d81e: VI-807: Button gets the Honcho kit's pill. New `components.button` hooks (`lg-height`, `lg-padding`, `default-shadow`, `default-shadow-hover`, `outline-text`, `outline-bg-hover`, `hover-scale`, `press-scale`, `press-transform`, `press-duration`, `motion-duration`, `motion-easing`) add the kit's height, lift, grow and press; unbound, none changes a pixel. A `glass` variant is a solid ringed control on a plain page and reads the glass layer's control fill, ring, ink and blur under `data-glass="on"`. `ArrowSwap`, exported beside `Button`, is two arrows in a one-arrow window that slide on the button's hover or keyboard focus.

### Patch Changes

- 2e296ca: PhotoPicker type-checks under a consumer's `noUncheckedIndexedAccess` without non-null assertions: the wave-animation index reads are guarded. Behaviour is unchanged. PhotoPicker is now covered by the strict-index check.
- Updated dependencies [b2e8d18]
- Updated dependencies [36eb4f8]
- Updated dependencies [f97d81e]
  - @loworbitstudio/visor-theme-engine@0.43.0

## 1.56.0

### Minor Changes

- a806b8c: VI-796: corner shape and motion as theme values. A theme can set `corners: squircle`, which emits `--corner-shape: squircle` and binds `corner-shape` to every element in the `visor-base` layer; browsers without `corner-shape` draw round. `motion.easing-out` sets `--motion-easing-ease-out`, and the opt-in `duration-enter`, `duration-exit`, `duration-page`, `duration-stagger` and `duration-enter-delay` keys emit `--motion-duration-<role>` only when a theme sets them. Themes that set none of these emit the same CSS as before.

### Patch Changes

- bd602ae: VI-795: the glass layer. Themes bind glass per tone under `components.glass` (fill, blur, edge, lift, shadow, on-photo ink, and control fill, hover fill, ring, ink and blur). visor-core adds the `[data-glass="on"]` / `[data-glass="off"]` switch, which copies those values (or Visor's defaults) into `--glass-on-*` variables that components read with their solid look as the fallback. Glass is off unless a container turns it on.
- Updated dependencies [bd602ae]
- Updated dependencies [a806b8c]
  - @loworbitstudio/visor-theme-engine@0.42.0

## 1.55.0

### Minor Changes

- 787bdee: feat: add ThemeToggle and PhotoPicker (VI-793), lifted from Honcho Backstage
  
  `npx visor add theme-toggle` ships a round light/dark button. Dark shows the sun and light shows the moon; on a press the icon going away turns 100deg and shrinks to 0.3 as it fades while the other springs in (turn 600ms, scale 500ms on the spring, fade 300ms, press dips to 0.94). Controlled (`value`, `onValueChange`), keyed off its own `data-tone`, named "Switch light or dark" by default. Reduced motion cross-fades in place. Size, background, hover background, ring, colour, icon size and easing are `--theme-toggle-*` variables over Visor tokens.
  
  `npx visor add photo-picker` ships a grid of 4:3 photo thumbnails, one chosen: `aria-pressed` buttons, each named by its label or "Photo N", a 2px ring on the chosen one and a 1.08 zoom on hover. A staggered draw wave rises from the top left on mount and whenever `play` changes (except to `false`), and `load` holds the thumbnails back until it has been true once. Columns are `--photo-picker-columns` (5) and `--photo-picker-columns-narrow` (3, at 760px and under); every other visual value is a `--photo-picker-*` variable. The consumer supplies the popover or panel.

## 1.54.0

### Minor Changes

- 0e937fb: StatCard takes theme hooks for its edge, corners, elevation and inset (`--stat-card-border`, `--stat-card-radius`, `--stat-card-shadow`, `--stat-card-padding`), the rule above the footer (`--stat-card-footer-border`) and its type (`--stat-card-label-*`, `--stat-card-value-*`, `--stat-card-footer-*` font size, weight, line height, tracking and colour), bindable as `components.stat-card` in a theme. Every hook falls back to the look that shipped, so unbound themes render unchanged. Paper binds a borderless summary card: no edge, no footer rule, 24px corners, no shadow, the desk hero value, and desk label and second-line type.

### Patch Changes

- Updated dependencies [0e937fb]
  - @loworbitstudio/visor-theme-engine@0.41.0

## 1.53.1

### Patch Changes

- a02e42c: Dialog: `--dialog-overlay-blur` and `--dialog-backdrop-filter` now blur in Next.js builds (VI-788).
  
  Lightning CSS, which Next.js uses for CSS modules, kept only the `-webkit-backdrop-filter` line when it followed an unprefixed `backdrop-filter` with a `var()` value, so Chrome, Edge and Firefox lost the blur. The prefixed line now comes first and both survive. Values and defaults are unchanged. Re-copy with `npx visor add dialog --overwrite`.
- 71aada4: Lightbox type-checks under a consumer's `noUncheckedIndexedAccess` without non-null assertions: the touch and preload index reads are guarded. Behaviour is unchanged. Lightbox is now covered by the strict-index check.
- d5c8da0: VI-790: `phone-input` keeps its full-screen country picker inside `portal.container`.
  
  Below 500px wide, intl-tel-input swaps the dropdown for a full-screen picker that ignores `dropdownParent` and appends to `document.body`. Inside a modal Dialog that put the picker under the dialog and outside its focus trap. With `portal` set, the full-screen picker is now appended to `portal.container` and carries `portal.scopeClassName`, like the dropdown. Without `portal`, nothing changes.
  
  `intl-tel-input` and `@intl-tel-input/react` bumped `^29.2.3` → `^29.5.11` (`fullscreenParent` arrived in 29.4.0).

## 1.53.0

### Minor Changes

- d2abeec: OTPInput takes five size hooks for its cells: `--otp-cell-width`, `--otp-cell-height`, `--otp-cell-font-size`, `--otp-cell-radius` and `--otp-gap`. Each falls back to today's value, so unbound renders unchanged. `--otp-cell-width: 100%` on a widened component stretches the cells to share the row.
- f3255f8: Dialog takes theme hooks for its panel and page scrim: `--dialog-max-width`, `--dialog-radius`, `--dialog-bg`, `--dialog-padding`, `--dialog-shadow`, `--dialog-backdrop-filter`, `--dialog-overlay-bg` and `--dialog-overlay-blur`, bindable under `components.dialog`. Unbound, Dialog and ConfirmDialog render as before in both densities.
- b7f81a2: SegmentedControl size hooks (VI-785). Six new keys in the `segmented-control` family let a theme set the segment box and corners: `item-height` (`--segmented-control-item-height`, the pill follows it), `track-padding` (`--segmented-control-track-padding`), `item-padding-x` (`--segmented-control-item-padding-x`) `font-size` (`--segmented-control-font-size`), `item-radius` (`--segmented-control-item-radius`, the hover fill and focus ring) and `indicator-radius` (`--segmented-control-indicator-radius`, the pill; bind `999px` with `radius` for a fully round switch). Each falls back to the chosen size's ToggleGroup value (height xs 24px, sm 28px, md 36px, lg 44px), so a theme that binds none of them renders every size pixel-identical to before. Re-copy with `npx visor add segmented-control --overwrite`.
- 05e3be7: Lightbox motion: the photo scales up on open and, on next / previous, slides in 40px from the side it comes from once loaded; the counter, close button and arrows ease in just after. Reduced motion fades only. Tune with `--lightbox-slide-distance`, `--lightbox-image-duration` and `--lightbox-controls-duration`. Settled frames are unchanged.
- fa85739: ToggleGroup option variant (VI-787).
  
  `variant="option"` draws each item as a full-width tap-to-pick row: a lettered key on the left (A, B, C…, from a CSS counter, filled when picked), the label, and in a `type="multiple"` group a check box on the right that fills when picked. Hover and picked fills, and a 1px inset ring when picked. A column by default; `columns={2}` lays the rows out two up. The group keeps ToggleGroup's semantics: single is a radiogroup of radios, multiple a group of pressed buttons, arrow keys move and Space/Enter picks. A new `shortcuts` prop makes the letters keys while focus is in the group.
  
  Every colour, size, radius and the backdrop blur is a `--toggle-group-option-*` hook, bindable from a theme as the new `components.toggle-group.option-*` keys (23 keys, listed on Component Tokens). Each falls back to a Visor token. The default and outline variants are unchanged. Re-copy with `npx visor add toggle-group --overwrite`.

### Patch Changes

- Updated dependencies [f3255f8]
- Updated dependencies [b7f81a2]
- Updated dependencies [fa85739]
  - @loworbitstudio/visor-theme-engine@0.40.0

## 1.52.0

### Minor Changes

- 4963dfc: AdminShell (VI-781): below 48rem the sidebar is hidden and the main column takes the full width. A menu button at the start of the topbar (44px, `aria-expanded`, `aria-controls`) opens the sidebar as a sheet from the left, over a blurred `--overlay-bg` scrim. Esc, a scrim tap and a tap on any link in the sheet close it, and so does widening past 48rem. Focus moves into the sheet and stays there, and returns to the menu button on close. The page behind is `inert` and does not scroll. The slide is off under reduced motion. With `hideTopbar`, a phone still gets a bar holding only the menu button. Desk width and the icon rail are unchanged. Re-copy with `npx visor add --block admin-shell --overwrite`.

## 1.51.0

### Minor Changes

- 849c717: Add ResizableSplit, two panes side by side with a draggable divider. `minStart` and `minEnd` hold each pane's minimum width; `size` (controlled) or `defaultSize` sets the start pane's width in px, and `onSizeChange` reports it, so an app can remember it per device. The divider is a focusable `role="separator"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`: arrows step by `step` (16px), Shift + arrows four times that, Home and End go to the minimums. A drag captures the pointer and turns off pointer events on both panes, so an iframe cannot swallow it. The new `resizable-split` component-token family (`divider-color`, `divider-hover-color`, `divider-active-color`) draws the line at rest, on hover and while dragging. `npx visor add resizable-split`.

### Patch Changes

- Updated dependencies [849c717]
  - @loworbitstudio/visor-theme-engine@0.39.0

## 1.50.0

### Minor Changes

- 983abd5: Banner takes `intent="neutral"` (ink ground, page-coloured text, no rule) with `--banner-neutral-bg` and `--banner-neutral-text-color`, plus a `--banner-*-description-color` hook per intent. Paper binds the neutral face (18px corners, no rule, no shadow) in light and dark.

### Patch Changes

- a82dba2: ProfileMenu (VI-773): the trigger marks its identity and caret `data-admin-shell-label`, so in AdminShell's rail the trigger folds to its avatar, centred, and the menu still opens upward. Outside the rail nothing changes.
- Updated dependencies [983abd5]
  - @loworbitstudio/visor-theme-engine@0.38.0

## 1.49.0

### Minor Changes

- aea7420: VI-766: add ProportionBar, one measured total split into named parts with widths proportional to value. `parts` takes `{ label, value, fill? }`; without `fill` a part reads `--proportion-bar-fill-1` to `-4` by position, `"hatched"`, `"striped"` and `"alert"` are built in, and any other string is the part's CSS background. Parts are told apart by the ground between them, only the outer ends round, and a sliver still draws at 4px. `size` is `default` (30px) or `thin` (8px); `legend` adds swatch, label and value, with the alert part named in `--proportion-bar-alert-text`; an empty bar draws one neutral track. The bar is a `role="img"` whose name sums it ("186.5 h: On a package 92.25 h, …"). The theme engine adds the `proportion-bar` component-token family, and `paper` binds it to its money and hours colours (Slate / Deep ocean fills, Tide, Emerald stripes, coral alert). `npx visor add proportion-bar`.
- bde0a16: Add BillingSlider, a range slider for how many hours a package bills. It takes `min` (the floor), `max` (the end, computed by the caller), `step` (0.25), `marks[]` (notches; past the mark with `hatchPast` the filled range stripes), `evidence` (`value` worked as a solid strip along the foot with a tick, `agent` as a dotted extension, `proposed` as a pale one with a dashed tick; a tick past `max` becomes an arrow), `gap` (stripes between the thumb and the evidence tick) and a Paper `hue`. The thumb is a tall pill with a value bubble while it has focus. Arrows step, Shift + arrows step four times, Home and End go to the floor and the end, Enter calls `onValueCommit`, Escape goes back to `savedValue`, and `valueText` sets `aria-valuetext`. `status="saving"` pulses the thumb; `size="lg"` is the hero track. The new `billing-slider` component-token family (`track-bg`, `thumb-bg`, `thumb-grip`, `gap-color`) is bound on Paper, with the gap in Emerald (money at stake). `npx visor add billing-slider`.
- 9647c9c: Add LayerChart, a zoomable icicle, and SpanStrip, its day span strip. `LayerChart` takes a tree (`data`), a `measure` accessor (zero leaves the chart; a parent with no value sums its children), a `focusId` or `defaultFocusId` and `onFocusChange(id, node, reason)`. Rows are layers: the focus's ancestors as compressed path rows, the focus row, then three layers below it at falling heights, with a gutter naming each layer. A click (or `Enter`) opens a block to full width and its children open below it, animated over 480ms (none under reduced motion); `Esc` goes up a layer and `←` `→` move along the main row. Fills take one Paper project hue per top-level node (`hue`, or `"tide"` for the studio's investment), lighter by depth, and a `kind`: `solid`, `covered` (pale with a dot grid), `not-billable` (hatched, the label on a plate), `unresolved` (coral, the only coral), plus `today` (paler). Labels step down by width, children under 6px fold into one "+n" block at least 24px wide, and every block is a button named with its value. `renderBlock` is a slot at the foot of wide blocks (an estimate Meter), `renderCard` the hover card, and `band` an optional band under the rows where it is measured, with a note where it is not. `SpanStrip` draws a day's spans as 5-minute cells in lanes (attended and calls; agent in its own lane) on a time axis, with a legend of totals. New `layer-chart` component tokens (`investment-*`, `alert-fill`, `alert-text`, `duration`, `easing`, `ground`); Paper binds the investment hue to Tide and the unresolved fill to coral mixed into the page. `npx visor add layer-chart`.

### Patch Changes

- Updated dependencies [aea7420]
- Updated dependencies [bde0a16]
- Updated dependencies [9647c9c]
  - @loworbitstudio/visor-theme-engine@0.37.0

## 1.48.0

### Minor Changes

- 626b60b: Add Meter, a thin meter for use against a limit. It takes `value`, `max`, `marks[]`, `hue` and a label slot (`children`). `hue` is a Paper project-hue angle: the track reads `--paper-hue-<angle>-fill-strong` and the fill `--paper-hue-<angle>-ink`, with neutral fallbacks on other themes (or set `--meter-hue-fill`, `--meter-hue-fill-strong` and `--meter-hue-ink` yourself). A mark with `threshold` is the heads-up point: once `value` reaches it the label's `<strong>` turns weight 800 in ink, never the alert colour. `variant: "limit"` draws a 3px ceiling tick, and `label`/`caption` write text under a tick (`hideWhenNarrow` drops it under 30rem). `size="contract"` is the 30px engagement meter with `zones` (solid or hatched bands behind the fill). Use past `max` stripes coral by default (`overflow="alert"`, unresolved) or in ink (`overflow="ink"`, billable overage); `scale` lines several meters up. The track carries `role="meter"` and takes its name from the label. `npx visor add meter`.
- 372e834: AdminShell (VI-770): the sidebar folds to an icon rail and back. `collapsible` draws a fold button beside the logo ("Collapse the sidebar" / "Expand the sidebar", with `aria-expanded`), and ⌘\ (Ctrl+\ off a Mac) toggles it; `collapseShortcut` picks another key or `false`. `storageKey` remembers the choice in localStorage (a private window opens expanded), `defaultCollapsed` sets the start, and `collapsed` / `onCollapsedChange` make it controlled. The shell and sidebar carry `data-collapsed`, and labels marked `data-admin-shell-label` are hidden visually in the rail but keep naming their items. The rail is desk-only. The theme engine adds `rail-width` (68px), `rail-duration` and `rail-easing` to the `admin-shell` family, and Paper folds on its 480ms `cubic-bezier(0.2, 0.8, 0.2, 1)`.

### Patch Changes

- Updated dependencies [372e834]
  - @loworbitstudio/visor-theme-engine@0.36.0

## 1.47.0

### Minor Changes

- 6cf2100: InlineEdit (VI-760): `onCommit` may return a promise. While it runs the field stays open, read-only and `aria-busy`; if it rejects or resolves to `{ error: string }`, the message shows under the field like FieldError, the typed text stays, and Enter retries. Escape gives up and restores the value.

## 1.46.0

### Minor Changes

- a639d0b: Add the `kanban-board` block: stage columns in one row, cards that move between columns by native drag and drop or by keyboard (Space, Left/Right, Space; Escape cancels) with aria-live announcements, arrow-key focus between cards, a count and total in each column header, and collapsed side rails that expand on click and accept drops. `npx visor add kanban-board`.

### Patch Changes

- a0571e0: `visor add data-table` and `visor add --block admin-list-page` now install `@tanstack/react-table@^8.21.3` instead of the latest major. The data table is written for the v8 API, so an unpinned install resolved to v9 and failed the consumer's type check. Registry dependencies may now carry a version range (`name@range`).
- ed87108: VI-753: AdminShell's rules are now theme tokens. The block reads `--admin-shell-sidebar-border`, `--admin-shell-sidebar-header-border`, `--admin-shell-sidebar-footer-border`, `--admin-shell-topbar-bg` and `--admin-shell-topbar-border`, each falling back to the value it drew before, so an unbound theme renders unchanged. The theme engine adds them as the `admin-shell` component-token family (`components.admin-shell` in `.visor.yaml`). The `paper` theme binds the borders to `none` and the topbar to `var(--surface-page)`, so its shell is borderless without app CSS.
- Updated dependencies [ed87108]
- Updated dependencies [58091ed]
  - @loworbitstudio/visor-theme-engine@0.35.0

## 1.45.1

### Patch Changes

- 5681508: `visor theme register --group "Low Orbit"` (or "Client") works again. Since the overlay pattern (W015), `theme-config.ts` holds only the stock group and `visor theme sync` builds the custom groups from each YAML's `group`, so register failed with `Group "Low Orbit" not found` for every custom theme. For a group outside `theme-config.ts`, register now checks that the YAML sits in `custom-themes/` with that `group` and edits nothing; `visor theme sync` (the docs `predev`) adds it to the switcher. Stock-group registration is unchanged.
- 7589183: VI-749: add `paper`, Low Orbit's shared theme (`@loworbitstudio/visor-core/themes/paper`, `.paper-theme`). Light is "Paper" and dark is "Paper at night", set in Satoshi, from Flight Deck's codified tokens. It ships the Paper desk scale (desktop density: `--paper-desk-*` type roles, 36px controls, 10/14/20/24/28 corners) and the 12 project hues as theme data (`--paper-hue-<angle>-fill`, `-fill-strong`, `-ink`, `-solid`, per mode). Every text pair a Visor component draws clears WCAG AA in both modes (VI-746). The theme engine gains a test that pins those pairs; its runtime code is unchanged. `visor theme register` keeps a `custom-themes/` YAML on the `theme sync` path even when a stock group shares its label, so registering a custom Low Orbit theme no longer edits `theme-config.ts`.
- Updated dependencies [7589183]
  - @loworbitstudio/visor-theme-engine@0.34.1

## 1.45.0

### Minor Changes

- 77d1f5f: VI-739: the Combobox works from the keyboard.
  
  - Typing highlights the first match; Arrow Down opens the list and moves the highlight down, Arrow Up moves it up, Home/End jump to the ends (no wrap), disabled options are skipped, and the highlighted option scrolls into view.
  - Enter picks the highlighted option, Escape closes the list (a second Escape clears the text), Tab picks nothing.
  - Focus stays in the input: it carries `aria-activedescendant`, and each `ComboboxItem` gets a stable `id` plus `data-highlighted` while highlighted. Mouse hover moves the same highlight.

## 1.44.0

### Minor Changes

- cfc6b7e: VI-733: the Button draws what its theme keys say.
  
  - The compact (`dlg`) destructive face reads new theme keys `components.button.dlg-destructive-bg`, `-bg-hover` and `-text`; unset, it keeps the subtle error face. It does not read `--interactive-destructive-*`, which the solid destructive button owns and tokens.css always defines.
  - New theme key `components.button.icon-gap`: the gap between an icon and its label (default 8px).
  - A string child that is only whitespace (the `" "` in `<Icon/> {label}`) no longer becomes an empty label span, and adjacent strings join into one label.

### Patch Changes

- Updated dependencies [cfc6b7e]
  - @loworbitstudio/visor-theme-engine@0.34.0

## 1.43.0

### Minor Changes

- 3257e78: VI-699: new theme keys for the Button, the focus halo and the refused field. Unset, each keeps today's look.
  
  - **Button.** `components.button` gains `default-bg`, `default-bg-hover`, `default-text` (apart from `interactive-primary-*`), a new `hero` variant with `hero-bg`, `hero-bg-hover`, `hero-text`, `ghost-text` and `ghost-text-hover`, and `md-height`, `md-padding` and `dlg-padding`. Unset, `hero` renders as `default`.
  - **Focus halo.** `components.control` gains `focus-halo-color` and `focus-halo-width`, apart from `border-focus` and `--focus-ring-width`.
  - **Refused field.** `components.control` gains `invalid-ring-color` and `invalid-halo-color`; `components.input` gains `bg-invalid` (the former unlisted `--input-bg-invalid`), now read by Input, Textarea, Select and TagInput.

### Patch Changes

- 5e68dcb: VI-716: `npx visor add --block design-system-deck` now works on first install into a plain Next.js app.
  
  - **Registry.** The deck depended on `slide-header` (the item is `deck-slide-header`), so the CLI threw "Registry item not found". The deck now also declares `color-bar` and `design-system-specimen`; the specimen block ships `icon-map.tsx` and declares `color-bar` and `font-showcase`; `lib/color-utils` is a registered item (`culori`, `@types/culori`) that `color-bar` and `color-swatch` depend on. Also fixed, found by the new gate: `button` now depends on `tooltip`, which it imports, and `sphere-playground` on `slider-control`.
  - **Layout.** The deck fills the viewport by default (`100dvh`, capped by a sized parent) and sets `border-box` inside itself at zero specificity. Before, a host without a global reset got slides 16vw wider than the screen (centered content shifted right, the rest clipped), and a page with no sized parent couldn't scroll the deck at all.
  - **Keyboard.** A deck that fills the viewport takes focus on mount, and a dot click hands focus back, so up and down move one slide each without clicking first. Keys typed into form fields and arrow-driven widgets (radio, tabs, toggle group, slider, select) no longer move the deck.
  - **Strict consumers.** The deck's whole install set now compiles under `noUncheckedIndexedAccess`, including `button`, `spinner-orb` and `font-showcase`.
  
  New gates: a registry closure test (every dependency name exists, every relative import is installed, every package import is declared) over the source registry, and the VI-628 strict-index check now covers the deck's install set computed from the registry, and fails rather than passes when the compiler can't start.
- Updated dependencies [3257e78]
  - @loworbitstudio/visor-theme-engine@0.33.0

## 1.42.0

### Minor Changes

- 898bcec: RadioGroup card variant gains `indicator="dot"`: a ring on every card and a dot inside the chosen one, coloured by `--radio-card-ring`, `--radio-card-ring-selected` and `--radio-card-dot`. `check` stays the default.
- 898bcec: RadioGroup card theme keys (VI-720): a `radio-card` component-token family (`ring`, `ring-selected`, `dot`) sets `--radio-card-ring`, `--radio-card-ring-selected` and `--radio-card-dot` from a theme yaml's `components:` block. Unbound, the dot indicator reads what it did before.

### Patch Changes

- Updated dependencies [898bcec]
  - @loworbitstudio/visor-theme-engine@0.32.0

## 1.41.0

### Minor Changes

- 885fe1c: ConfirmDialog: `onCloseAutoFocus`, passed straight to DialogContent, so a consumer can choose where focus lands when the dialog closes. Default close-focus behaviour is unchanged.

## 1.40.0

### Minor Changes

- 8883a78: ConfirmDialog: `container` (passed straight to Dialog, so the dialog renders inside the host app's theme root), `iconTreatment="none"` (no icon or icon container), and `showCloseButton` (default `true`; Escape and the focus trap are kept). DialogContent gains `showCloseButton`. Defaults render exactly as before.

### Patch Changes

- Updated dependencies [e1f17fb]
  - @loworbitstudio/visor-theme-engine@0.31.1

## 1.39.0

### Minor Changes

- c2cd8c2: Kit parts for Animal's Phase 2 (VI-713, VI-714, VI-715). Every addition is opt-in:
  a consumer that sets none of the new props renders exactly as before.
  
  - **Text (VI-715):** a `family` variant, `body` (the default, adding no class) and
    `mono` (`--font-mono`, falling back to `ui-monospace, monospace`), composing with
    every size and weight. Two new inks: `color="success"` (`--text-success`) and
    `color="amber"` (`--text-amber`, falling back to `--text-warning`).
  - **SegmentedProgress (VI-713):** a `steps` prop puts a label under each segment
    (12px `sm`, 14px `md`, rebindable through `--segmented-progress-sm-label-font-size`
    and `--segmented-progress-md-label-font-size`) and adds a `failed` state (the error
    red, its label bold in `--text-error` with a warning icon; a done label carries a
    check-circle). The fills draw in left to right once on mount, 140ms apart, and draw
    static under `prefers-reduced-motion`. With `steps` the bar is `aria-hidden` and a
    visually hidden summary ("Step 2 of 3: Bank Details", or your `summary`) is read in
    its place. The current segment's fill reads `--button-strong-fill`, falling back to
    the primary. Without `steps`, the markup is unchanged.
  - **SuccessFeedback (VI-714):** `SuccessPanel`, the end-of-flow screen: a round
    success seal, a heading announced once on mount through `SuccessLiveRegion`, a
    description, an optional check list and an action slot. Icons are slots, each
    defaulting to a check-circle.

## 1.38.0

### Minor Changes

- 6a40167: ToggleGroup theme keys (VI-709).
  
  A new `toggle-group` component-token family lets a theme set the group's look,
  with no tokens on the group itself. Every key falls back to what the group read
  before, so a theme that sets none of them renders exactly as it did:
  
  - `track-bg` (`--toggle-group-track-bg`): the outline track's fill. Falls back to
    `transparent`, at zero specificity, so a consumer class still sets it.
  - `selected-bg` and `selected-text`: the selected option's fill (the sliding
    indicator, or the item in the default variant and a multiple group) and ink.
    They fall back to `--interactive-primary-bg` and `--interactive-primary-text`.
  - `unselected-text`: every other option's ink. Falls back to `--text-primary`.
  - `xs-font-size`, `xs-padding-x`, `xs-track-radius` and `xs-item-radius`: the
    compact size's label, option sides, track corners and option corners.
    SegmentedControl, built on ToggleGroup, takes the `xs` option keys too; it
    keeps its own track, pill and inks.

### Patch Changes

- Updated dependencies [6a40167]
  - @loworbitstudio/visor-theme-engine@0.31.0

## 1.37.0

### Minor Changes

- 5bf6d8b: Alert gains `appearance="soft"` (VI-698): the inline alert Animal Booking and Blacklight each built locally, now one Visor component. A soft tinted fill (`--surface-{tone}-soft`) with no edge and no shadow, an outline tone icon (`WarningOctagon`, `Warning`, `CheckCircle`, 32px; `Info` at 24px for the neutral `default` note, which `info` falls back to), and the body in secondary ink. New `icon` prop replaces the tone's icon; new `AlertLead` sets a bold lead inline in the description. Under `soft`, `role` defaults to `alert` for `destructive` and `status` for the rest; an explicit `role` still wins. An Alert without `appearance` renders exactly as before. The soft sizes are a new `alert` component-token family (`components.alert`: `icon-size`, `icon-size-note`, `soft-padding`, `gap`, `radius`, `font-size`, `lead-font-weight`). The `alert` registry item now depends on `@phosphor-icons/react`. Under `soft`, the outer margins of whatever sits at the text's edges are trimmed, so a paragraph (as MDX wraps multi-line children, styled by prose) stays level with the icon. New render fixtures: `alert` `default` / `soft` / `soft-warning` / `soft-paragraph` / `soft-success` / `soft-note` / `soft-actions`. A render fixture can now compose other components through `with` (bundled from source, reachable as `__with["<name>"]`), so `soft-actions` draws a real `Button` row.

### Patch Changes

- Updated dependencies [5bf6d8b]
  - @loworbitstudio/visor-theme-engine@0.30.0

## 1.36.0

### Minor Changes

- 8f6311b: Select and Switch inside a dark, borderless, class-scoped theme (VI-693).
  
  `SelectContent` takes an optional `container`, forwarded to the Radix Portal, as
  `TooltipContent` does. Pass the root of a class-scoped theme and the open menu
  mounts inside it, so it reads that theme's tokens instead of the page's. Unset,
  it portals to `document.body` as before.
  
  Switch gains four colour keys in the `switch` component-token family, each
  falling back to the token it read before, so every existing theme renders
  exactly as it did:
  
  - `knob-bg` (`--switch-knob-bg`) and `knob-bg-checked`
    (`--switch-knob-bg-checked`), the knob fill per state. Both fall back to
    `--surface-page`. A dark theme binds `knob-bg`: its black page colour is a
    black knob that a dark track cannot hold at 3:1 (WCAG 1.4.11).
  - `track-hover-bg` (`--switch-track-hover-bg`) and `track-hover-bg-checked`
    (`--switch-track-hover-bg-checked`), the track fill under the pointer per
    state. Both fall back to `--border-strong`, which a borderless theme sets
    transparent, so the hovered track vanished.

### Patch Changes

- 5fcb187: Typography slots accept `text-transform` (VI-687). `typography.heading | display | body | mono` take `none`, `uppercase`, `lowercase` or `capitalize`, and the engine emits `--font-<slot>-text-transform` only when a theme sets it, so existing themes are byte-identical. A theme such as Animal's, which sets `typography.display.text-transform: uppercase`, now validates and generates. The Flutter adapter does not emit it. `Heading` reads `--font-heading-text-transform`; `PageHeader` (display title) and `SectionIntro` read `--font-display-text-transform`; both inherit when the token is unset.
- Updated dependencies [5fcb187]
- Updated dependencies [8f6311b]
- Updated dependencies [206e7cb]
- Updated dependencies [0c5daa8]
  - @loworbitstudio/visor-theme-engine@0.29.0

## 1.35.0

### Minor Changes

- d6c624b: feat: add PositionPicker (VI-672), a 3x3 anchor grid
  
  `npx visor add position-picker` ships nine targets in a grid, one chosen, the value a `{ y: 'top' | 'center' | 'bottom', x: 'left' | 'center' | 'right' }` pair. It is a radio group in two dimensions: arrow keys move in both axes (wrapping), `Home` and `End` jump to the ends, and each target is named ("Top left"). Controlled (`value`, `null` for none) or uncontrolled (`defaultValue`), with `onValueChange`.
  
  `variant="on-image"` fills a positioned photograph frame with no ground of its own and gives every target its own scrim ring, so each keeps 3:1 over any photograph without a filter on the photo. Every target's hit area is at least 24x24 at every size; on a small thumbnail the grid grows to the target size rather than shrinking the targets. `renderTarget` swaps the drawn dot for a glyph, such as alignment icons in the occupied row. The standalone grid's resting edge reads the shared `--control-edge-*` tokens, so `--control-edge-width: 0` turns it off while focus survives.
- 1074624: Sidebar works as an icon rail. `SidebarMenuButton` now implements `asChild` (Radix Slot, so a Next `<Link>` can be the item) and `tooltip` (shown on an icon rail, naming the button for assistive tech, portaled into the Sidebar so a scoped theme reaches it). `Sidebar` takes `position="contained"` so a rail sits under an app bar instead of pinning to the viewport. `SidebarProvider` takes `keyboardShortcut` and skips Cmd/Ctrl+B (and its `preventDefault`) when only `collapsible="none"` sidebars are mounted. `SidebarProvider` now includes a `TooltipProvider`. The `blacklight-app` render theme binds `tooltip-bg` / `tooltip-text`, and `visor render sidebar` adds an icon-rail fixture.
  
  The sidebar menu button's focus ring is now drawn inset, so the overflow-clipped icon rail shows it on all four sides. Tooltip has a dark-mode default (`--text-primary` ground under `--text-inverse` ink) so it is legible in stock dark themes with no override; light mode and any `--tooltip-bg` / `--tooltip-text` binding are unchanged.
- 3a13410: Add BottomNav, a bottom navigation bar of icon destinations for phone widths. Each destination takes an `icon` (a Phosphor-style component), a `label` (visually hidden unless `showLabels`), an `href` (renders a link) or `onSelect` (a button), and an optional `mark`. The active destination sets `aria-current="page"` and renders its icon at `weight="fill"`, so colour is never the only cue. `mark` draws a solid 8px accent dot and never draws a number: the accessible name composes the meaning ("Inbox, 3 unread", `markLabel` changes the word). A `group` on a destination draws a hairline before the first destination of each new group, hidden from assistive tech. The bar pads for `env(safe-area-inset-bottom)`, targets are 48px, and the resting top edge is a hairline drawn as an inset shadow from `--hairline-width` and `--hairline` (`--hairline-width: 0` removes it with no layout shift, focus stays visible). When `fixed` (the default) the bar publishes its rendered height, safe-area pad included, as `--bottom-nav-height` on the document root, so `scroll-padding-bottom: var(--bottom-nav-height)` keeps a focused field clear of it (WCAG 2.4.11). `npx visor add bottom-nav`.

### Patch Changes

- c2e418a: `visor render` puts the theme class on `<body>` instead of the inner `#theme-scope` div, so portaled panels (popover, select, dialog, tooltip, date-picker and the rest) render on the theme under test, as they do in a real app. Adds `select --fixture open` and a `tooltip` fixture.

## 1.34.0

### Minor Changes

- 80cd286: DatePicker opens its calendar on the month of `value` instead of the device's current month (VI-654), and takes `align` (default `"start"`), `sideOffset` (default `4`), `collisionPadding` (default `0`) and `defaultOpen` for the popover; defaults are unchanged. The trigger and popover edges now draw from the shared `--control-edge-*` tokens as an outline instead of a visible `border`. New render fixtures: `date-picker` `default` / `align-end`.
- c37e71f: OTPInput takes `invalid` (VI-670): every cell gets `aria-invalid` and the invalid edge, and the digits are kept so the code can be fixed. A new `errorMessage` prop is shown under the cells in the error text colour and is the `role="alert"` live region (4.1.3), so the error is not colour alone (1.4.1). A new `trailing` prop renders beside the cells for a working indicator (Spinner) or a resend action. The first cell now carries `autocomplete="one-time-code"` and accepts a whole autofilled code (WCAG 3.3.8). The resting edge moves from a `border` to the shared `--control-edge-*` tokens, so `--control-edge-width: 0` turns it off while focus and invalid survive. New render fixtures: `otp-input` `default` / `invalid` / `trailing`.
- d30f5ca: Separator takes `label` (VI-671): text centred on a horizontal rule, with the rule drawn on both sides on the same `--border-default` token. A labelled separator is never decorative: it exposes `role="separator"` named by the label, so the word is read. `label` is ignored on a vertical separator. The rule reads the new `--separator-color` (`components.separator.color`), falling back to `--border-default`, so a borderless theme can keep it visible. New render fixtures: `separator` `default` / `labelled`.
- 31bfa9a: ToggleGroup shows a visible keyboard focus ring and exposes the right role (VI-690). `.item:focus-visible` now draws a solid `--border-focus` outline at `--focus-ring-width`, offset by `--focus-ring-offset`, replacing the 15% halo that measured 1.4:1 on dark planes (WCAG 2.4.7). A single-select ToggleGroup renders `role="radiogroup"` so its radio items have a radiogroup parent (WCAG 4.1.2); multi-select stays a `group` of pressed buttons. SegmentedControl inherits both.

### Patch Changes

- Updated dependencies [d30f5ca]
  - @loworbitstudio/visor-theme-engine@0.28.0

## 1.33.0

### Minor Changes

- bf9af47: Input and NumberInput take `prefix` and `suffix` (VI-662): fixed text inside the field, in the same well as the value, in the secondary text colour. The value never runs under an affix at any length, clicking an affix focuses the input, and the affix is wired to the input with `aria-describedby` so it is described, not announced as the value. The native HTML `prefix` attribute is omitted from the props type and not forwarded; with an affix, `className` lands on the wrapper that draws the well. The well keeps its one edge on the shared `--control-edge-*` tokens, so `--control-edge-width: 0` turns it off; NumberInput's edge now reads those tokens too instead of a `border`. New theme-contract tokens `--input-affix-gap` and `--input-affix-color` (`components.input-affix.gap` / `color`). New render fixtures: `input` `prefix` / `suffix` / `both`, and `number-input` `default` / `prefix` / `suffix`.

### Patch Changes

- Updated dependencies [bf9af47]
  - @loworbitstudio/visor-theme-engine@0.27.0

## 1.32.0

### Minor Changes

- 9975017: Theme keys for the control sizes Blacklight's editor draws visibly differently. Every key is a `components:` entry in `.visor.yaml`, and unset each renders exactly as before.
  
  - **Button weight:** `button.font-weight` sets every size, `button.<size>-font-weight` one size (`dlg` ships at 600, the others at 500).
  - **Input:** `input.md-height`, `md-padding` and `md-radius` make the md shape a theme key. Each falls back to the existing `--input-height-md` / `--input-padding-md` / `--input-radius-md`, so a scope that sets those still applies while the key is unbound; a bound key wins. DialogField's medium well follows `md-padding` and `md-radius`.
  - **Textarea and Select (md):** `textarea.padding` and `radius`, and `select.height`, `padding` and `radius`.
  - **TagInput:** a new `tag-input` family covers the field (`min-height`, `padding`, `radius`) and each held tag (`tag-height`, `tag-padding-x`, `tag-font-size`, `tag-font-weight`, `tag-radius`). The new `entryAs="slot"` prop types the next tag into a dashed slot the shape of a tag (`slot-height`, `slot-padding-x`, `slot-radius`, `slot-min-width`). The slot's edge is the shared drop edge (`--control-drop-edge-*`), so `edges: off` turns it off.
  - **SaveStatus:** `save-status.font-size`, and a new `dot` prop that draws a status dot before the label in every state, in the state's ink. `dot-size` sets the dot, and the new `unsaved-dot-size` sets it while Unsaved (it follows `dot-size`, and it also sizes the `unsavedAs="dot"` dot). The label never moves.
  - **Refused value:** `control.invalid-ring-width` and `control.invalid-halo-width` set the error ring and the soft halo outside it on Input, Textarea and Select. Neither reads `edge-width`, so invalid stays visible with edges off.
- 62797d5: Add SegmentedControl, a single-select pill group with a sliding active indicator. It is a thin wrapper over ToggleGroup (`type="single"`, `variant="outline"`) behind an `options` / `value` / `defaultValue` / `onValueChange` API, with per-option `icon` and `disabled`. One option is always on: clicking the active segment keeps it and `onValueChange` never receives an empty string, controlled or not. `fullWidth` gives equal-width segments that span the container. The resting edge comes from the shared `--control-edge-*` tokens (`--control-edge-width: 0` removes it, focus stays visible), labels are medium weight, and the indicator slides unless `prefers-reduced-motion` is set. `npx visor add segmented-control` also adds `toggle-group`.
  
  The active pill carries a 1px inset state edge at `--control-state-edge-width` (so it survives `edges: off` and shifts nothing), coloured `--text-primary` by default, which keeps the selected state at 3:1 or better against the pill and the well on neutral and blackout.
  
  Each segment reserves its label's width at both the active and the inactive weight (two hidden, `aria-hidden` copies of the text in a one-cell grid with the visible label), so selecting a segment moves nothing even when a theme binds a heavier `active-weight`.
  
  New theme-bindable family `components.segmented-control`: `track-bg`, `radius`, `indicator-bg`, `indicator-text`, `indicator-edge`, `inactive-text` and `active-weight` (`--segmented-control-*`). `radius` unset keeps each size's ToggleGroup radius; `inactive-text` and `active-weight` default to today's ink and medium weight; `indicator-edge: transparent` turns the state edge off. Unbound, the control renders as ToggleGroup's outline treatment on a well: the page nudged 12% toward the ink (about 1.15 to 1.4:1 against the page on blacklight-app, blackout, neutral and Animal), so the track is visible in dark as well as light.

### Patch Changes

- ee58ab5: Fix plain Input vertical centring in real theme fonts. The theme engine now emits `--font-ascent` and `--font-descent` (em ratios) for the body face, and Input's padding nudge reads them, so capitals sit within 0.5px of centre at sm, md and lg in Inter, Outfit, Pitch Sans, PP Model Mono, Product Sans, Satoshi, system-ui and Arial. Faces without measured metrics get no nudge. No clipping and no box-size change.
- Updated dependencies [9975017]
- Updated dependencies [ee58ab5]
- Updated dependencies [62797d5]
  - @loworbitstudio/visor-theme-engine@0.26.0

## 1.31.0

### Minor Changes

- d5f49ac: Add `ActionRow` and `ActionRowList` (`npx visor add action-row`): one tappable list row that is a `button`, or an `a` through `asChild`, with a leading slot, a title, an optional second line and a trailing value, badge or caret. The row is at least 44px tall and has rest, hover, focus-visible, selected, open and disabled states, each reading a token. `selected` sets `aria-current` (`aria-selected` on option, tab, row, gridcell and treeitem roles) and draws a lifted fill with an inset edge at `--control-state-edge-width` (the width focus and invalid use), so `edges: off` keeps it. `ActionRowList` stacks rows in a `ul` with a hairline between them on `--hairline-width`. The trailing slot is non-interactive: a focusable element in it fires a development-only `console.warn`.
  
  The theme engine registers the `action-row` component-token family (`components.action-row.*`: `min-height`, `padding`, `gap`, `radius`, `hover-bg`, `open-bg`, `selected-bg`, `selected-edge-color`, `disabled-opacity`, `title-weight`, `line-color`, `leading-color`, `leading-size`, `trailing-color`) in the contract and both theme schemas, and `ActionRow` joins the `--hairline-width` consumers. Unbound themes render from the semantic surface ramp.
- 803b262: Dialog presents as a bottom sheet and both Dialog and Sheet open inside a container (VI-667). `Dialog` takes `presentation` (`dialog`, `sheet`, or `responsive`, which is a dialog from `breakpoint` up and a sheet below it), with the same content, focus trap and Escape handling in each; the sheet is sized with `dvh` and the visual viewport, keeps the focused field above the on-screen keyboard, appears without the slide under reduced motion, and takes an optional drag handle (`showHandle` on `DialogContent`). `Dialog` and `Sheet` take `container` to cover only that element: the scoped form is not Radix modal mode, so focus is trapped inside the content, only the container's other children go `inert`, and the page outside stays interactive. `DialogHeader` takes a `back` slot and `DialogBack` is exported for it. The render harness gains `dialog` `sheet` and `scoped` fixtures.
- 6952ae6: EmptyState gains `intent="error"` and a `fill` prop. A failed load now wears the empty-state layout: centred icon, heading and description, with the icon and heading in the destructive colour (`--empty-state-error-color` overrides it), `role="alert"` instead of `status`, and an unchipped icon unless `iconWrap` is set. `fill` stretches the empty state to its container and centres it both ways. ErrorPlacard stays for inline, in-card failures; both components' `when_to_use` now point at each other.
- 7ce5a4d: InlineEdit takes `pencil={false}` (VI-677). Without the pencil, the text is the control: a native `button` named "Edit {label}, {value}" that opens the field on click, Enter or Space, takes focus back after Enter or Escape, and underlines on hover and shows the focus ring alone on focus, clear of the glyphs (solid by default; a theme may set `--inline-edit-underline-style: dashed`). Its hit target is at least 24px tall. The default is unchanged, byte for byte.
- 69f7188: RadioGroup takes `variant="card"` (VI-668). Each `RadioGroupItem` becomes a card with `icon`, `title` and `description` slots and a check mark; the chosen card is a lifted fill with a light inset edge, never white. A `disabled` item stays in place and readable, is skipped by the arrow keys, and says why through `aria-describedby` (announced after its description). The title names the item and the description describes it. Edges read the shared `--control-edge-*` tokens: the card and the default dot draw an inset outline over a transparent border, so `--control-edge-width: 0` removes them (an edgeless dot keeps a fill so it still reads as a control); focus and invalid survive. New overrides: `--radio-card-bg`, `--radio-card-selected-bg`, `--radio-card-selected-border`, `--radio-card-border`, `--radio-card-radius`, `--radio-card-icon-size`. The render harness gains `radio-group` fixtures (`default`, `card`).
- a10f9f0: SaveStatus takes `status="syncing"`, for a first sync from an outside source writing rows the user did not type (`labels.syncing` overrides the word; the consumer sets it, `useAutosave` never emits it), and `unsavedAs="dot"`, which draws Unsaved as a dot alone while the label stays as visually hidden text in the live region, so the dot keeps an accessible name. New theme tokens `--save-status-syncing-color` (the Syncing ink) and `--save-status-dot-size`. The slot is now sized from content: as wide as the longest label (overrides included) in the theme's own font plus room for the retry mark, one width in every state, so a default label never truncates. `--save-status-width` still pins it and wins when set (its unbound fallback is now `auto`, was `7.5rem`).
- 4300556: New `time-picker` component: a typeable time field with a clock button that opens a popover of hour and minute columns (plus AM/PM in the 12-hour cycle). `hourCycle` (12 or 24) defaults from the locale, `minuteStep` sets the minute choices and snaps typed times, and the value in and out is always a 24-hour `"HH:MM"` string. The field matches Input at the small size so the two share a baseline in a row, draws its edge from the shared `--control-edge-*` tokens and its popover outline from `--hairline-width`, and the popover accepts a `container` to portal into.
- 9d3154c: MonthCalendar draws events that span several days and opens a detail slot under the selected week (VI-669). An event with `end` draws as one bar across the days it covers, cut at week edges with a continued mark; overlapping spans stack in lanes with "+N" past `maxLanes` (default 3), and the "+N" opens the day. `renderWeekDetail(week)` renders under the week that holds `selectedDate` in the page flow, with an arrow at the selected day; activating a day sets `aria-expanded` and moves focus into the slot, and the slot opens without animation under reduced motion. Events take a `color` token as well as a `series`, and `renderDayMark` puts a consumer mark in each day cell. `start` / `end` are plain `YYYY-MM-DD` calendar dates, never built into a local-time `Date`. The month is now an ARIA grid with arrow-key day movement, each day's name lists its events ("June 12, 2026, Berlin stay, day 2 of 4"), and `onSelectDate` also receives the ISO string. The resting edge reads `--control-edge-width` and the grid lines read `--hairline-width`. `visor render` now resolves blocks from `blocks/`, with `month-calendar` fixtures.

### Patch Changes

- 3e7caa8: Toggle Group, Tabs, Chip, Badge, Select and Input now centre their label's capitals in any font, using the mechanism Button got in VI-682 (spec: `docs/label-centering.md`). Bare text in a toggle-group item, tab trigger, chip or badge is wrapped in a block span (`toggle-group-text`, `tabs-trigger-text`, `chip-text`, `badge-text`) trimmed to the capital-height band, and the Select trigger's value span is trimmed the same way; Input trims its own inner line box. Measured on pixels, every control and size lands within 0.25px in Arial, Product Sans and PP Model Mono (Input at md is held to 0.5px: its inner line box snaps to whole pixels). Box sizes are unchanged. Browsers without `text-box` (Firefox) keep the previous rendering. Badge, Tabs and Select expose `--label-box-height` for the Blink baseline correction; re-bind it alongside a re-bound `--badge-md-padding` or `--tabs-list-height`.
  
  The render harness measurement helper scans a label's own extent, clears corner radii, and places cases on integer positions.
- a8847a2: Fix: Input no longer clips descenders. The label-centring trim (`text-box: trim-both cap alphabetic`) on the native `<input>` cut everything below the baseline ("Typography jpq" rendered as "Tvpoaraphv ipa"), because a native input clips its content to the trimmed line box. Input is no longer trimmed (a native input cannot be trimmed without clipping). To keep it centred, Chromium moves padding from the bottom edge to the top at md and lg (their baseline snaps to a whole px), with the box size unchanged: capitals land within 0.5px at every size in Arial, Product Sans and PP Model Mono; WebKit within 0.34px.
  
  Chip's label and Badge no longer clip accents or descenders either: the chip label's clip box is widened (padding-block cancelled by a negative margin-block, so its layout box is unchanged), and Badge is `overflow: visible` (it is `fit-content`, so there is nothing to hide; in a short badge the ink of an accent or descender is taller than the pill, and it is now drawn rather than cut).
- 6f632ea: Source inspector's component-name list now includes `TimePicker`, `DialogBack`, `DialogScrim`, `SheetScrim`, `Column` and the new dialog, sheet and radio-group contexts.
- Updated dependencies [d5f49ac]
- Updated dependencies [6952ae6]
- Updated dependencies [a10f9f0]
  - @loworbitstudio/visor-theme-engine@0.25.0

## 1.30.0

### Minor Changes

- ec06c84: Tooltip portal container and its own ground and ink tokens (VI-683).
  
  `TooltipContent` takes an optional `container`, forwarded to the Radix Portal.
  Pass the root of a class-scoped theme and the tooltip mounts inside it, so it
  reads that theme's tokens instead of the page's. Unset, it portals to
  `document.body` as before.
  
  The tooltip now reads `--tooltip-bg` and `--tooltip-text`, falling back to
  `--surface-overlay` and `--text-inverse`, so every existing theme renders
  exactly as before. A dark theme, where both of those resolve dark, binds the
  pair instead of retuning `--text-inverse` (the dark ink Calendar, Badge and Chip
  read): as `components.tooltip.bg` / `components.tooltip.text`, or as a flat
  `overrides.dark.tooltip-bg` / `tooltip-text` pass-through.
- fb243be: VI-680: one switch turns every hairline off.
  
  Every hairline rule, divider and ring (the `--hairline` / `--hairline-strong` family) now reads its weight from `--hairline-width` instead of a literal `1px`. Set `--hairline-width: 0` on any ancestor, or `hairlines: off` in a `.visor.yaml`, and every hairline goes. With nothing set the fallback is the old width, so rendering is unchanged.
  
  - Independent of VI-655's `edges` switch: neither touches the other's tokens. Focus and invalid states are untouched.
  - Consumers: Table, Tabs (line), Dialog, DropdownMenu, MatrixTable, BulkActionBar, DocFrame, DocNav, SectionNav, InfographicBar, Popover, SpecimenCard, StructuredPrompt, CoherenceCheck, FidelityMirror, EditableBlock, BrowserFrame and the DialogForm block.
  - Theme engine: new top-level `hairlines: on | off` field and a `hairline` family in the VI-625 component-token contract (`components.hairline.width`). An explicit `components.hairline.width` wins over `hairlines: off`.
  - No layout shift: the box keeps its geometry and only the paint changes (inset outline for rings, border-image for single rules, inset shadow for dividers). Collapsed-border tables (Table cell hairline, MatrixTable) cannot take that treatment and stay real borders.

### Patch Changes

- fcf4bdb: `visor render` now loads visor-core's element reset (resolved from `packages/tokens/dist/reset.css` or the installed `@loworbitstudio/visor-core`) and binds `#theme-scope` to the `--font-body` token, so native controls in a render wear the theme font as they do in a real app.
  
  `Button` now optically centres its label. Bare text is wrapped in a `button-text` span trimmed to the capital-height band (`text-box: trim-both cap alphabetic`), so the label no longer sits up to ~1px high in fonts whose ascent and descent are lopsided (Product Sans, PP Model Mono). Box size is unchanged at every size, and the compact `dlg` size is left as it was. Browsers without `text-box` (Firefox) fall back to the previous rendering.
- Updated dependencies [ec06c84]
- Updated dependencies [fb243be]
  - @loworbitstudio/visor-theme-engine@0.24.0

## 1.29.0

### Minor Changes

- 76323bc: Badge ground and ink tokens (VI-661).
  
  Every Badge variant now reads its background through `--badge-bg` and its label
  colour through `--badge-ink`, each falling back to the value the variant already
  shipped with. Set either on a badge or on any ancestor to tint one badge — an
  accent tint, an on-image scrim — without a variant per tint, and without
  overriding a shared semantic token such as `--surface-muted` that other
  components in the same scope also read. With neither set, every variant renders
  exactly as it did before.
  
  Themes can bind both as `components.badge.bg` and `components.badge.ink`. No
  border is added. StatusBadge renders a Badge, so a token set on an ancestor
  reaches it too.
  
  `visor render badge` gains one fixture per variant (`--fixture neutral`,
  `--fixture filled-info`, …).

### Patch Changes

- Updated dependencies [76323bc]
  - @loworbitstudio/visor-theme-engine@0.23.0

## 1.28.0

### Minor Changes

- 3011510: feat: add TinInput — a write-only, masked 9-digit TIN/EIN input
  
  `npx visor add tin-input` ships a taxpayer-ID field that never re-displays the value:
  
  - The input's value is only ever the grouping mask. Every edit is intercepted before it reaches the DOM, so the digits are never in `input.value` or in any attribute. On blur a complete entry shows `•••-••-1234` and the digits are dropped; focusing it again clears it. Until hydration the field is read-only, so nothing typed on a slow first load is shown.
  - `kind: 'ssn' | 'ein'` sets the grouping. `onValueChange(digits | null)` is the only way the digits leave: the 9 digits once complete, `null` while incomplete or cleared. There is no `value` and no `name`.
  - `lastFour` renders a read-only "On file · ending 1234" with a Replace button that swaps in an empty field. A new `lastFour` brings the echo back.
  - Paste strips spaces and dashes and refuses more than 9 digits with an error rather than truncating. Password-manager ignore attributes are always set, with no reveal toggle and no copy affordance.
  - The hint and error sit below the field, in Visor Field order, and are bound by `aria-describedby`. The committed echo reads as "ending in 1234", and `size="lg"` meets 44px touch targets.
- b448d9a: VI-655: one switch turns every form-control edge off.
  
  Input, Textarea, Select, Checkbox, Switch, TagInput, Chip, FileUpload, EmptyState and the edged Button faces (outline, gated, dlg ghost) now draw their resting edge from one shared set of tokens, `--control-edge-width` / `-color` / `-style`, instead of from `border`. Set `--control-edge-width: 0` on any ancestor, or `edges: off` in a `.visor.yaml`, and every resting edge goes, dashed edges included.
  
  - The edge is an `outline` pulled inside the box over a transparent geometry border, so flipping the switch never moves anything and no consumer needs a `border-color: transparent !important` override.
  - Focus and invalid draw at `--control-state-edge-width`, which the switch does not touch, so both stay visible with edges off.
  - With edges off, an unchecked Checkbox takes a fill (`--checkbox-edgeless-bg`) so it still reads as a box.
  - Dashed edges (FileUpload, EmptyState) read `--control-drop-edge-width`, which follows the switch unless set on its own.
  - Per-component colour overrides (`--input-border`, `--select-border`, `--tag-input-border`, …) still win over the shared colour.
  - **Contract change:** `components.checkbox.border`, `components.chip.border` and `components.empty-state.border` (`--checkbox-border`, `--chip-border`, `--empty-state-border`) are now colour-only, like `--input-border`. Width and style always come from the shared edge, so an override can never push the inset edge outside the box. A binding like `"1px solid red"` becomes `"red"`. No stock or known consumer theme binds them.
  - Theme engine: new top-level `edges: on | off` field and a `control` family in the VI-625 component-token contract (`components.control.*`), plus `checkbox.edgeless-bg`.
  - `visor render` gains fixtures for every governed component.
  
  With no token set, components render as before: geometry, fills, text and straight edges are unchanged, and only the anti-aliasing of rounded corners and dash ends differs by a few levels.
- f22cb84: Theme tokens for size, case and tracking on Field label, Button and Text, the Switch's dimensions, and a warning tone on Text (VI-656).
  
  - **Field** — `components.field`: `label-font-size`, `label-text-transform`, `label-letter-spacing`, `label-color` (both densities).
  - **Button** — `components.button`: `text-transform`, `letter-spacing`, `radius` for every size, plus `{sm,md,lg,dlg}-font-size`, `-text-transform`, `-letter-spacing`, `-radius` for one size.
  - **Text** — `components.text`: `{xs,sm,md,lg,xl}-font-size`, `-text-transform`, `-letter-spacing`, and a new `color="warning"` that reads `--text-warning`.
  - **Switch** — `components.switch`: `track-width`, `track-height`, `knob-inset` (the knob sits that far from the track's outer edge on every side), plus the existing `track-bg` and `edge-color` hooks, now in the contract.
  
  Every hook defaults to what shipped before it existed, so an unbound theme renders unchanged. None draws an edge: the outline Button and the Switch track keep reading the shared `control` edge tokens, so `edges: off` still removes them.
- 03e71cc: Autosave (VI-657): a `useAutosave` hook and a `SaveStatus` readout. There is no Save button.
  
  - **`useAutosave(value, write, { delay = 600, validate, isEqual })`.** Debounces the write and runs one write at a time, so the newest value wins; a response from an older write never overrides a newer state. It flushes a pending change on `pagehide`, when the tab is hidden, on `beforeunload` and on unmount (`write` gets `{ leaving: true }` for `keepalive`). `beforeunload` warns only while a write is in flight. A value `validate` refuses is never written. It reports `saved` · `saving` · `unsaved` · `refused`, with `retry()` and `flush()`.
  - **`SaveStatus`.** Shows Saved / Saving / Unsaved / Couldn't save in a fixed-width slot that never reflows its row; a longer custom label truncates inside the slot. It is an `aria-live="polite"` status region, with a retry mark after a failed save, and it draws no edge.
  - **Tokens.** New `components.save-status` family: `width`, `font-family`, `text-transform` and `letter-spacing`. The retry mark reads the icon Button's `icon-size`, `icon-pad` and `icon-ghost-color`.
  - **Schema fix.** The `field`, `button`, `text` and `switch` families (VI-656) sat under `colors` in `visor-theme.schema.json`. They now sit under `components`, where themes set them.
- 2feb025: New component: `InlineEdit` (VI-658), inline-editable text. It shows the text, then a pencil. A click or Enter turns it into an input in place, at the same size, so nothing moves.
  
  - **Commit and cancel.** Enter, blur and Tab commit the trimmed text through `onCommit`, and only when it changed. Escape restores the text.
  - **Defaults.** While `value` is empty, `defaultValue` shows, muted (`--text-tertiary`). Committing an empty string brings the default back.
  - **Typography from `as`.** `as` sets the element (`span`, `p`, `h1`–`h6`…), and the type comes with it, so a section title renames at its own heading size.
  - **Edges.** At rest, no edge. While editing, the input draws the shared `control` edge, so `edges: off` removes it. Focus keeps its own ring.
  - **The pencil is the icon Button's mark.** It reads `button.icon-size`, `icon-pad` (its hit target, which adds no line height) and `icon-ghost-color`, so the engine's component-token contract now lists InlineEdit as a consumer of those three tokens.
- 45c9081: Button gets an icon-only size, `size="icon"` (VI-659): a square mark around one glyph — the glyph plus a hit-target pad on every side, so width always equals height.
  
  - **Tokens** — `components.button`: `icon-size` (glyph, 1rem), `icon-pad` (hit-target pad, `--spacing-2`), `icon-radius`, and `icon-ghost-color` (ghost ink at rest, secondary; hover comes up to primary).
  - **Accessible name** — an icon-only button renders no text, so it warns in development when it has no `aria-label` or `aria-labelledby`.
  - **Edges** — ghost draws no edge; the outline face uses the shared `control` edge, so `edges: off` removes it.

### Patch Changes

- d8bc0a3: Spinner loads `thinking-orbs` only when an orb mounts (VI-660). The ring used to ship the orb's canvas engine too (about 15KB gzipped), because `spinner.tsx` imports `spinner-orb.tsx` and that file imported `thinking-orbs` statically. It is now a module-level `React.lazy` inside a `Suspense`, and the orb's box is sized inline, so it holds still while the canvas loads. The API is unchanged.
- Updated dependencies [b448d9a]
- Updated dependencies [f22cb84]
- Updated dependencies [03e71cc]
- Updated dependencies [2feb025]
- Updated dependencies [45c9081]
  - @loworbitstudio/visor-theme-engine@0.22.0

## 1.27.0

### Minor Changes

- 37a80a6: VI-653: `Spinner` gains an orb variant — `<Spinner variant="orb" orb="working" />` renders one of the nine thinking-orbs animations (working, searching, solving, listening, connecting, weaving, composing, breathing, shaping) in place of the ring. `size` maps to the orb's presets (xs 20px, sm 32px, md 64px); the ink follows the surrounding text colour, or the primary token with `tone="primary"`. The `label` contract and reduced-motion still frame hold as they do for the ring. `variant` defaults to `"ring"`, so existing call sites render unchanged. `npx visor add spinner` now also copies `spinner-orb.tsx` and installs `thinking-orbs`.

## 1.26.2

### Patch Changes

- Updated dependencies [a34153f]
  - @loworbitstudio/visor-theme-engine@0.21.0

## 1.26.1

### Patch Changes

- Updated dependencies [938b39a]
- Updated dependencies [938b39a]
  - @loworbitstudio/visor-theme-engine@0.20.0

## 1.26.0

### Minor Changes

- 22b3e02: VI-643: `Button` takes a `pending` prop, so a consumer never hand-rolls a busy state again.
  
  `Button` exposed `variant`, `size`, `gated` and `gatedReason` — an authorization affordance, but no busy one. Every consumer therefore invented the same thing badly. In animal-booking alone that is 30 hand-rolled busy flags across 19 components, each shaped `{busy ? "Saving…" : "Save"}` + `disabled={busy}`, producing three defect classes that all trace to the same missing primitive:
  
  - **The control resizes.** `size="dlg"` pins height but not width, and modal footers are `justify-content: flex-end`, so swapping `Save` for `Saving…` moves the button and everything beside it.
  - **Nothing is announced.** A label change is not spoken; `aria-busy` appeared exactly once in that entire codebase.
  - **Fast actions flicker.** With no delay gate and no minimum duration, a 150ms write flashes a busy state for a frame or two.
  
  **What changed**
  
  - `pending?: boolean` — additive and optional. A `<Button>` without it renders byte-identically, and there is a test that asserts exactly that.
  - **The geometry is held.** The idle children stay mounted in the box at zero opacity and the busy glyph paints over them in an absolutely-positioned overlay. The control never resizes. This is deliberately not a leading spinner slot: a leading slot adds its own width plus a gap, which is the visible defect the prop exists to remove.
  - **`aria-busy="true"`** while the action is in flight, and the **accessible name does not change** — `pendingLabel` is decorative (`aria-hidden`), so the control is not renamed mid-action. Button does not invent a `role="status"` region; a caller that needs the message spoken pairs one with it.
  - **Activation is suppressed** for as long as the button looks busy, so `pending` cannot double-submit. Like `gated`, it does *not* set the native `disabled` attribute — the button stays focusable, which matters because it is the user's focus anchor while they wait.
  - **Two thresholds, both themeable.** `--button-pending-delay` (200ms) suppresses the glyph for an action that resolves fast enough that showing one would read as a flicker; `--button-pending-min-duration` (300ms) keeps it legible once shown. Per-call-site overrides are `pendingDelay` and `pendingMinDuration`. Neither custom property is declared on `.base` — an element-level declaration shadows anything a theme emits on `:root`, which is the defect VI-625 fixed on Spinner.
  - The glyph is the `spinner` primitive rather than a second ring, so `prefers-reduced-motion` is already handled. `button` therefore gains `spinner` as a registry dependency.
  
  **Under `asChild`** the state attributes and the activation suppression still apply, but no chrome is injected — Slot takes a single child, so there is nowhere to put the overlay.
  
  **Migration.** None. `pending` is absent on every existing call site and the rendered output is unchanged without it.

### Patch Changes

- 444a4f5: VI-643 follow-up: `pending` and `gated` now stop a FORM SUBMIT, not only an `onClick`.
  
  Suppressing the click handler leaves the browser's own **activation behaviour** intact. So a `<Button type="submit" pending>` inside a `<form>` still submitted, through `onSubmit` — a path the Button never sees. Most buttons either state exists for are submits in a dialog footer, which is exactly where this bites.
  
  Found by measurement in a consumer rather than by reading: a second click on a pending submit mailed a second one-time code. A keyboard Enter on a focused submit button dispatches a click too, so the same fix covers that path.
  
  `preventDefault()` now accompanies the swallowed handler on both states. A Button that is neither pending nor gated is unaffected.

## 1.25.0

### Minor Changes

- 0b0cfd7: VI-638: `typography.scale` now multiplies the `--font-size-*` ramp it always claimed to, and it is the only mechanism that sets type size.
  
  The schema promised "type scale multiplier applied to the font-size ramp." The generator wrote a standalone `font-size: <scale>rem` on the host selector and left the ramp as a literal map. On a theme scoped with `scopePrefix` (the VI-368 body-class repaint pattern), the root element stays at 16px, so the ramp never moved:
  
  ```
  <html> font-size          16px
  <body> computed           13.6px   ← the 0.85 landed here
  var(--font-size-base)     16px     ← and nowhere near here
  ```
  
  An element inheriting the body size and an element asking for `--font-size-base` rendered 17.6% apart — a wider gap than a full step of the ramp they both belong to (12→14 is 16.7%). Reaching for a token got you a size that matched nothing around it.
  
  Two other implementations of the same field went with it:
  
  - The docs adapter turned `scale` into `size-adjust: <scale*100>%` on `@font-face`, and only for `visor-fonts` slots — so a Fontshare or Google theme got nothing, and against a scaled ramp it would have shrunk twice. It is removed. `size-adjust` is a font-metric correction rather than a type-scale one; if a theme needs it, it belongs in its own optional field.
  - The Flutter adapter ignores `scale` entirely. That is unchanged, but the schema now says so instead of implying otherwise.
  
  **What changed**
  
  - `--font-size-*` are multiplied by `typography.scale`, from one ramp definition shared by the core generator and the docs adapter.
  - The bare `font-size` declaration is gone from the primitives block. The page inherits the scaled base through `font-size: var(--font-size-base, 1rem)` — on `body` (nextjs base layer) or the docs scope class, deliberately never on `:root`. The ramp is expressed in `rem`, so scaling the root as well would apply the factor a second time.
  - The `theme-font-scale-adjust` validate rule, which required `size-adjust` on scaled themes, is replaced by `theme-type-scale-ramp`, which checks that the ramp responds, the page is bound to the base step, and no `size-adjust` remains.
  
  **Migration.** `scale: 1` output is byte-identical, so any theme that does not declare a scale is untouched — that is 14 of the 17 currently shipped. On a theme that does (`blacklight`, `blacklight-pro`, `blacklight-aqua`, all at 0.85), the rendered body size does not move; `--font-size-base` moves to meet it, from 16px to 13.6px, and every other step scales with it. Consumers of `var(--font-size-*)` on those themes get the ~15% they asked for when they set the scale, at the point they re-run `visor theme apply`.
  
  A consumer passing `includeBaseLayer: false` supplies its own reset and must now bind the base size itself — on `body`, not `:root`.
- 3c9b72b: VI-639: `--font-weight-semibold` is a step on the weight ramp again, not the theme's heading weight, and the `weights` array a theme declares is now authoritative.
  
  `semibold` was emitted as `typography.heading.weight`, which is a different concept. On any theme whose heading weight is 500 it was identical to `--font-weight-medium`, so a component author asking for a step above medium silently got medium. Where the heading weight is 400 it collapsed onto `normal`. Where it is above 700 it inverted the ramp — `strata` shipped `semibold: 800` over `bold: 700`. Meanwhile `medium: 500` and `bold: 700` were bare literals that ignored the declared `weights` entirely, so a theme declaring `[200, 400, 600, 900]` got tokens naming faces it never fetched.
  
  **Why it could not simply be unpinned.** `--font-weight-semibold` was the *only* channel a theme's heading weight had: `packages/tokens` defined `--weight-heading: var(--font-weight-semibold)`, the engine emitted no per-theme value, and `Heading` defaults to a semibold weight. Changing semibold alone would have flattened every heading in every app.
  
  **What changed**
  
  - **Role primitives.** `--font-weight-heading`, `--font-weight-body` and `--font-weight-display` are emitted per theme from `typography.<slot>.weight`, and the semantic `--weight-heading` / `--weight-body` roles resolve through them. They are `--font-weight-*` primitives rather than the bare `--weight-*` names on purpose: the semantic names live in `@layer visor-semantic`, which wins over `visor-primitives`, so a theme writing them directly would be overridden by the tokens package on a `:root`-scoped consumer.
  - **The named ramp resolves against loaded faces.** On any theme declaring a `weights` array, `normal / medium / semibold / bold` resolve through the CSS font-matching algorithm (CSS Fonts 4 §5.2) against that set. The browser already performs this substitution at render time, so the emitted token becomes the weight that was *already rendering* — verified against Chrome's own engine across 23 target/face combinations. Themes that declare no `weights` array keep the historical literals.
  - **The declared ladder is reachable.** `--font-weight-<n>` is emitted for every weight in the array, following the `--text-N` / `--space-N` precedent from VI-451. Blacklight's 800 had no name before; BL-987 had to write a literal `font-weight: 700`.
  - **`Heading` gains `weight="heading"`, now its default.** It follows `--font-weight-heading`, so heading weight keeps tracking the theme on every shipped theme while `weight="semibold"` becomes a genuine ramp step. The previous four values are unchanged.
  - **Two build-time warnings.** `FONT_WEIGHTS_UNDECLARED` when a theme loads from a hosted source but declares no `weights` array; `FONT_WEIGHT_RAMP_COLLAPSED` when a family cannot separate adjacent named steps. Warnings, not errors — substitution is legal CSS and every shipped theme relied on it.
  
  **Migration.** Eleven of the seventeen shipped themes emit the same rendered weights. Six change, and each is a correction: the three Blacklight themes get `semibold: 700` instead of a second `medium: 500`; `knowmentum` gets `semibold: 500` instead of a `semibold` identical to body; `strata`'s inverted `semibold: 800` becomes `700`; `sked` gets the real `600` it loads instead of `700`. Where `medium` moves (e.g. `500` → `400` on a `[400, 700]` family) the rendered face does not: 500 was already being substituted.
  
  A consumer that relied on `--font-weight-semibold` carrying the theme's heading weight should move to `--font-weight-heading` (or `Heading`'s `weight="heading"`).

## 1.24.1

### Patch Changes

- 2d74eef: VI-636: `phone-input` no longer hands `intl-tel-input` an explicit `undefined` for its two optional pass-through props.
  
  The block spread `countrySelectorMode` and `classNames` into `<IntlTelInput>` unconditionally. v29 validates every option key it is given, and a key set to `undefined` is still an own key — so `Object.entries()` picks it up and it fails validation. A consumer that set neither prop therefore got two `console.warn` lines on every mount:
  
  ```
  [intl-tel-input] Option 'classNames' must be an object; got undefined. Ignoring.
  [intl-tel-input] Option 'countrySelectorMode' must be one of "OFF", "DROPDOWN", "FULLSCREEN", "AUTO"; got undefined. Ignoring.
  ```
  
  Both keys are now carried on a spread object that only holds a key when the consumer actually set one. The props are omitted rather than defaulted: `countrySelectorMode` has no correct default to invent — the library's own default is `AUTO`, and hard-coding that would pin behaviour that is the library's to change.
  
  Behaviour is unchanged. The library already ignored the invalid option and fell back to its default, so this is a console-noise fix only — but the noise landed in every consumer's console, and in one consumer's CI visual lane it was 12 warnings across a 25-test run.

## 1.24.0

### Minor Changes

- 2700100: VI-635: `phone-input` rebuilt on the official `@intl-tel-input/react` v29 wrapper.
  
  The component hand-rolled its own `intl-tel-input` init against v26 — a custom effect, latest-ref plumbing to survive parent re-renders, and a geo-IP fetch on every mount. v29 ships an officially controlled React wrapper that rebinds `onInput` each render and skips writing back to the input while it is focused, so all of that plumbing is now dead weight. It is deleted.
  
  **`onChange` is now E.164-safe.** The signature changes from `(value: string, isValid: boolean)` to `(e164: string | null, isValid: boolean)`, and a partial number is never emitted. The library's own `onChangeNumber` emits `getNumber()` verbatim, which for a partial is a dial-code prefix glued to the formatted national string — typing `21337` yields `"+1213-37"`, hyphens included. Validity is instead derived at emit time, so the emitted value is either a string matching `/^\+[1-9]\d{1,14}$/` or `null`. The display keeps the user's partial typing while the emitted value is `null`, so the control never fights the user.
  
  **The country dropdown is themed through the library's CSS custom properties**, so every theme is correct with no consumer-side CSS:
  
  | Library variable | Visor token |
  |---|---|
  | `--iti-country-selector-bg` | `--surface-popover` |
  | `--iti-border-color` | `--border-default` |
  | `--iti-icon-color` | `--text-secondary` |
  | `--iti-hover-color` | `--surface-interactive-hover` |
  | `--iti-strict-reject-flash-color` | `--surface-error-subtle` |
  
  Each binding falls back to the vendor default, so a theme missing one of these tokens renders exactly as the unstyled library does. v29 sets no colour on the country list and none at all on the search field (an `<input>`, which takes UA `Field`/`FieldText` colours rather than inheriting), so those are pinned explicitly — without it a dark theme rendered a white search box inside a dark panel.
  
  **Controlled usage keeps the user's partial.** Because a partial emits `null`, a controlled parent holds `value={null}` while the user is mid-number. The wrapper writes `value` back to the input whenever its internal update callback changes identity, and it only guards that write behind "is the input focused" — so with an inline `onChange` (a new identity every render) a blur plus any unrelated re-render called `setNumber("")` and erased what the user had typed. The emit callback is identity-stable, which keeps that effect keyed on `value` alone. Covered by a regression test that drives a real controlled parent.
  
  **Other changes:**
  
  - `initialCountry` defaults to `"us"` with `initialCountryLookup: null` — the old code fetched `https://ipapi.co/country/` on every mount, which ad-blockers kill, and whose failure path left the flag unset.
  - `loadUtils` is baked in and not overridable.
  - `readOnly` and `countrySelectorMode` are passed through. `readOnly` alone does **not** close off the dropdown — the selected country stays a `<button>` and opens on click — so a read-only display needs `countrySelectorMode="OFF"` too.
  - `onBlur` now receives the validation error (`(error: ValidationError | null) => void`). The library's error callback does not fire while a number is still partial, and a visibly-present partial that saves as nothing is silent data loss.
  - The country selector stays inline by default. Portaling is exposed as one all-or-nothing `portal={{ container, scopeClassName }}` prop, so a selector portaled out of the tree cannot escape its theme scope.
  - `intl-tel-input` bumped `^26.9.1` → `^29.2.3`; `@intl-tel-input/react` added.
  
  **Migration:** `onChange` consumers must handle `null`. Code that persisted the first argument directly was previously able to store a malformed number; it now stores `null` until the number is complete. `onBlur` handlers that took no argument continue to work.

### Patch Changes

- cbebd46: VI-631: `visor check design --no-fail` now actually suppresses the exit code.
  
  `--no-fail` was a no-op. Commander treats it as a **negatable boolean**, so it sets `fail: false` and never sets a `noFail` key — but both read sites tested `!options.noFail`, which was permanently `true`. Advisory mode was unreachable: a scan with errors exited `1` whether or not the flag was passed, on the human path and the `--json` path alike. This is the mechanism VI-631's warning-only rollout depends on, so a pilot project could not adopt the lint report-first.
  
  Both sites now use the same idiom `check theme-mode` already used — `options.fail !== false` — and the interface documents the Commander mapping so the next reader does not reintroduce it.
  
  `--no-fail` suppresses the **exit code only**: findings, the composition-scope statement and the kit-membership line still print, and `--json` still emits the full payload. It also covers the fail-closed `kit-taxonomy-missing` error, so `--composition` can be adopted advisory-first.
  
  | Invocation | Before | After |
  |------------|--------|-------|
  | blessed fixture, taxonomy asserted | `0` | `0` |
  | seeded violations | `1` | `1` |
  | `--composition`, no taxonomy resolves | `1` | `1` |
  | no flags | `0` | `0` |
  | errors + `--no-fail` | `1` ✗ | `0` ✓ |
  
  `check diff --fail-on-hits` was audited and is correct — it is a positive (non-negatable) flag, so Commander sets `failOnHits` as the code expects. `check theme-mode --no-fail` was already correct and is unchanged. Both are now covered by CLI-level exit-code regression tests that drive the real Commander tree.

## 1.23.0

### Minor Changes

- 6149588: VI-631: The composition lint — `visor check design` and `visor check diff` gain the three assertions they were missing, so a surface can be **proven** to introduce no styling outside the project's kit.
  
  **`inline-style-object` (new, warn).** Nothing detected an inline `style={{}}` object before. The rule is AST-based, built on the existing JSX walker, because regex cannot separate `style={styles.foo}` from `style={{ padding: 8 }}` from a CSS-variable bridge. A CSS Module handle, a `style={{ "--accent": token }}` bridge, a forwarded `{ ...rest }` spread and a computed key are all explicitly **not** flagged.
  
  **`hardcoded-px` — the camelCase blind spot is fixed.** The rule gated on a case-sensitive substring pre-filter, so a JSX style object's `fontSize: "13px"` matched nothing and was skipped, as were `lineHeight`, `borderRadius`, `minWidth` and `maxHeight` (the capital W/H defeated the `width`/`height` alternatives); `marginTop` and `paddingLeft` only matched by substring accident. Coverage was arbitrarily partial. Matching now happens on a **normalized property name**, so `fontSize`, `font-size` and `"font-size"` are one rule and the next camelCase property cannot reintroduce the hole.
  
  **`kit-element-redeclared` (new, warn).** Fires when a surface declares its own `Card`, `StatCard` or `AdminShell` instead of composing the kit's. `native-map.ts` covered lowercase HTML tags only and the JSX scanner returned on any uppercase tag, so this class was invisible. The project's own copy-and-own kit sources are excluded.
  
  **Kit membership resolves against `taxonomy.json`, read as data** — no second kit list inside the CLI. Resolution order: `--taxonomy <path>` → `VISOR_TAXONOMY` → a `"taxonomy"` key in `.visorrc.json` → conventional discovery walking up to the repository root. **It fails closed:** a taxonomy that was asked for (or demanded with the new `--composition` flag) but cannot be loaded reports a `kit-taxonomy-missing` **error** rather than a green it did not earn. When nothing is configured or discovered the assertion does not engage, and the report says `Kit membership: NOT asserted` out loud.
  
  **The new coverage is warning-only.** Both new rules register at `warn`, and the camelCase fix keeps every previously-reported value at `error` while reporting only the newly-covered spellings at `warn`. On a real 250-file application the change added 876 warnings and **zero** new errors, so a first adoption cannot go red on coverage it never had. The newly-covered `hardcoded-px` spellings graduate to errors in a future major.
  
  **The checkers now state their own limit.** Green means *"this surface introduced no styling outside the kit"* — it does **not** mean the surface is on-design. Both commands print that, on the green path as well as the red one, naming arrangement (right elements, wrong order), content (wrong icon, dropped hint) and data/reachability as the uncovered residue. `--json` carries the same statement as a `composition` object.
  
  Also fixed: `check design --json` and `check diff --json` truncated large payloads mid-string when piped, because `process.exit()` raced the stdout flush. Both now set `process.exitCode` and return.
  
  Existing findings are unchanged — every pre-existing fixture reports the same rules, lines and severities as before.

## 1.22.0

### Minor Changes

- ffdcd97: Theme-bindable component tokens for the admin-UI families (VI-625).
  
  A Visor theme could already repaint the Tier-1 semantic surface, which is enough
  to make an admin UI *functional* — but not enough to make it look like one thing.
  Nothing stopped a page inventing its own table-header treatment, chip tracking or
  filter-bar padding, and a fidelity retro on a shipped admin app measured the
  result: the page title rendered five ways, the table header cell four ways, the
  same status chip at five sizes across nine implementations.
  
  Themes can now bind a `components:` block in `.visor.yaml`, keyed by family then
  token:
  
  ```yaml
  components:
    table:
      head-font-family: '"IBM Plex Mono", ui-monospace, monospace'
      head-text-transform: uppercase
      head-letter-spacing: "0.08em"
      head-bg:
        light: "#eceef1"
        dark: "#16161b"
    chip:
      radius: "4px"
      md-font-size: "11px"
  ```
  
  Fifteen families ship: `table`, `data-table`, `chip`, `badge`, `status-badge`,
  `filter-bar`, `page-header`, `empty-state`, `banner`, `sidebar`, `tabs`,
  `skeleton`, `spinner`, `checkbox` and `admin-ui` — 206 tokens in all, including
  the admin-ui pattern's Tier-2 treatment layer (badge casing/tracking, checkbox
  sizing, the data-table surface stack, the marquee font role), which was previously
  prose in a design audit.
  
  **This is purely additive.** Every token is read as
  `var(--token, <the Tier-1 expression that shipped before it>)`, and the engine
  emits nothing at all for a theme with no `components:` block — so an existing
  theme is unchanged. That is proven, not asserted: `npm run parity:component-tokens`
  renders every touched CSS module in Chromium against the previous commit and
  reports zero computed-style deltas across 50 probed elements in both modes, then
  shows a fully-bound theme moving all 50.
  
  Also fixes two hooks that were documented as themeable but never were:
  `--page-header-title-size` / `-title-family` and `--spinner-track-color` /
  `-edge-color` were *declared* on the component's own element, which outranks any
  cascade layer a theme emits into. They now read the same expression as an inline
  fallback — value-preserving, and genuinely bindable.

### Patch Changes

- Updated dependencies [ffdcd97]
  - @loworbitstudio/visor-theme-engine@0.19.0

## 1.21.1

### Patch Changes

- e7c6f9c: VI-619: Fix `visor init --template nextjs` failing in an empty directory.

  `initCommand` wrote `visor.json` into the target directory before shelling out to `create-next-app`. create-next-app refuses to scaffold into a directory that already contains conflicting files, and `visor.json` — which visor itself had just written — was exactly such a conflict, so the scaffold aborted with `create-next-app exited with code 1` on the documented empty-directory onboarding path.

  The `visor.json` write now happens inside the nextjs scaffold, immediately after create-next-app succeeds, so the directory is clean when the scaffolder runs. The bare `visor init` path (and every non-template path) is unchanged — it still writes `visor.json` first, since nothing there shells out. `visor init --for <play>` alone never invoked create-next-app, so it did not share the defect; the combined `--for --template nextjs` case is covered by the same reorder.

- d665fb8: VI-622: Fix `dialog-form` and `command-dialog` floating panels rendering see-through on glass themes.

  Both blocks filled their portaled panels with `var(--surface-card)` — a card-in-flow surface a theme may legitimately make translucent glass (e.g. `blackout`: `rgba(255,255,255,0.04)`). A modal / command palette floats over the dimmed backdrop with no opaque layer behind it, so the translucent fill read straight through to the page. Swapped to `var(--surface-popover)` (the opaque floating-panel token, matching the Dialog atom's opacity intent) with an opaque `--surface-page` fallback:

  - `dialog-form` — `.panel` background
  - `command-dialog` — `.command` and `.list` backgrounds

  On every solid theme `--surface-popover` resolves identically to `--surface-card` (e.g. neutral `#18181b`, space `#0e0e18`), so the panels are pixel-unchanged where they already rendered correctly; only the translucent glass-theme case is fixed.

- 17b3dbd: VI-623: Close the coverage holes in the `floating-panel-opaque-bg` validator so a floating/portaled panel can no longer ship with a translucent `--surface-card` fill (the recurring dialog-form / command-dialog see-through class).

  The rule existed since VI-209 but had four holes that let the blocks through: it scanned only `components/**` (not `blocks/**`), fired only on a hand-maintained name allowlist, matched only `background-color:` (not the `background:` shorthand), and gated on box-shadow. Rewrote it to detect floating panels **structurally** — a `.module.css` is a floating panel when its sibling `.tsx` renders a portaled atom (Radix portal primitive, composed Visor atom by import path, or sonner) — so new floating blocks are covered automatically. It now scans `blocks/**`, matches the shorthand, and flags only when `--surface-card` is the **primary** background token (so `var(--surface-elev, color-mix(…))` is not a false positive). In-flow static surfaces opt out with a `/* opaque-bg-exempt: <reason> */` marker.

  Fixed two latent instances the repaired guard now catches: the `dialog` atom's **editorial** density variant and `session-timeout`'s card — both swapped from `--surface-card` to the opaque `var(--surface-popover, …)`. Identical on solid themes; opaque on glass themes.

- d244694: VI-626: `visor spawn --list-blessed` now reports near-miss builds instead of silently omitting them.

  A directory carrying a full `reference-build/` and an approved `captures/approved/` baseline but no `blessed-manifest.json` was walked straight past by discovery. `--list-blessed --json` reported that as a clean `success: true` with `errors: []` — an operator or agent asking "what can I spawn?" was told about one build with no hint that five more were a single file away from spawnable.

  Discovery now classifies such a directory as a **near-miss** and returns it in a sibling `incomplete[]` array, each entry carrying the directory and a `reason` (`missing blessed-manifest.json`). `spawn --list-blessed` surfaces it in both the JSON payload and a "Near-miss builds (not spawnable)" section of the human output.

  Nothing about blessing changes. Discovery does not synthesize a manifest: a near-miss is excluded from `builds[]`, stays out of the "available builds" hint, and `spawn --from` against one fails with the same loud error as before. `incomplete[]` is deliberately a sibling of `errors[]` — a near-miss is a finding about the catalog, not a failure of the discovery operation — so `success` stays `true` and `errors` stays reserved for unreadable directories and malformed manifests.

- d829b9f: VI-627: Stop `visor spawn` defaulting its blessed-build root to a hardcoded `$HOME` path.

  `spawn` resolved its blessed-build root to `$HOME/Code/low-orbit/low-orbit-playbook/design-prototypes` whenever neither `--blessed-dir` nor `VISOR_BLESSED_DIR` was supplied. That is one developer's machine layout shipped inside a public npm package: on a CI runner, a second machine, or any other clone location it resolved to a directory that does not exist, and `spawn` failed at build discovery with a misleading `Available builds: (none found)` against a path that was never real — sending the reader looking for missing _builds_ when the actual problem was a missing _root_.

  The `$HOME`-relative constant is gone. Resolution is now `--blessed-dir` → `VISOR_BLESSED_DIR` → discovery (the nearest `design-prototypes/` directory found by walking up from the current working directory). When none of the three resolves, `spawn` (and `spawn --list-blessed`) fails with an actionable `No blessed-build root configured. Pass --blessed-dir <path>, set VISOR_BLESSED_DIR, or run from a checkout that contains a 'design-prototypes/' directory.`

  `--blessed-dir` and `VISOR_BLESSED_DIR` behaviour is unchanged.

- e8be21e: VI-628: Guard unchecked index reads in `doc-frame` and `doc-nav` so a consumer can type-check them under `noUncheckedIndexedAccess`.

  The Golden Ticket docs-host scaffold enables `noUncheckedIndexedAccess`, and a scaffolded host type-checks the copy-in components it vendors from this registry — so three unguarded index reads surfaced as `next build` errors in code the consumer must not edit. `doc-frame`'s `cssUrl()` returned a regex capture-group read directly (`match[1]`, `string | undefined`) from a `string | null` signature, and `doc-nav`'s `groupKeyFor()` passed `scope[0]` into two `string` parameters. Both now bind the index read and guard it rather than asserting it — no `!`, no `@ts-expect-error`.

  Behaviour is unchanged on every input either component already handled. `cssUrl()`'s guard collapses "matched but captured nothing" into the same `null` the no-match branch already returned, which the caller's `if (!url)` treats identically; the capture group cannot match empty, so the branch is unreachable in practice. `groupKeyFor()`'s guard is likewise unreachable — `hasScope` already proves a non-empty array — and falls through to the same Shared bucket an absent scope resolves to. A `tsconfig.strict-index.json` plus a colocated test now compile both components under the consumer's compiler so this class cannot silently return; the repo-wide flag is deliberately left off.

## 1.21.0

### Minor Changes

- b93f106: VI-621: Sync AN-237 dialog-substrate polish into the canonical VI-620 blocks so the app-owned copies don't drift.

  - `dialog-form` — the `.panel` hairline is now a token seam (`--dialog-form-panel-border`, defaulting to the hairline) that a theme can null out, plus a `border="default | none"` prop on `DialogFormContent` for a per-instance borderless panel. `DialogFormContent` also gains a `width="sm | md | lg"` axis (~24rem / 30rem default / ~40rem) backed by `--dialog-form-width-sm|md|lg`, replacing the hardcoded `max-width: 30rem`.
  - `dialog-field` — `DialogFieldControl` gains a `size="sm | md"` axis that drives the well padding only (label typography unchanged), mirroring the input atom's `--input-padding-sm|md` seams. Default stays `md` (backward-compatible with the fixed-medium VI-620 well); the compact Animal modal-form well opts into `sm` per field.

  All defaults preserve the current VI-620 rendering, so existing call sites are unchanged.

## 1.20.0

### Minor Changes

- 380155e: VI-620: Animal dialog substrate. Adds two mid-tier blocks — `dialog-form` (compact admin modal shell composing the Dialog atom: backdrop + centered panel + header + dlg-btn footer, with a title size axis) and `dialog-field` (`dlg-field`: flex-column field — a sentence-case label over a borderless, medium-size control on a theme-derived surface that stays legible against the card in every theme, with leading-icon / trailing-caret slots) — plus a `dlg` compact Button size (dialog-footer button whose primary/ghost/danger faces reuse the variant axis) and a `mono` StatusBadge prop (monospace-token label). All token-driven; the active theme swaps every surface, hairline, radius, and scale.

## 1.19.0

### Minor Changes

- 06446b9: VI-616: ship a `visor-base` layer — token-to-page binding + element reset

  visor-core now owns the element-level baseline instead of leaving each consumer and each component to rediscover it.

  **New `visor-base` cascade layer.** Added as the FIRST (lowest-priority) entry in both mirrored `LAYER_ORDER` declarations, so a consumer's own unlayered `body {}` and every component `.module.css` beat it unconditionally, while author-origin styles still outrank the UA stylesheet.

  **New opt-in export `@loworbitstudio/visor-core/reset`** (`dist/reset.css`) — the _propagation_ half. `input, textarea, select, button, optgroup { font: inherit }`, global `box-sizing: border-box`, zeroed UA margin on form controls, button chrome normalisation, `img/svg/video` block sizing, and `appearance: none` for `input[type=search|number]`. It is a separate export: `.`, `./css`, `./tokens` and `./primitives` emit no element rules, so consumers relying on Tailwind preflight are byte-unchanged.

  **NextJS adapter now emits the _origination_ half** — a `@layer visor-base` block binding `font-family: var(--font-body)`, `color`, `background` and `font-size` to `body` (mirroring what the docs adapter has always done), plus the `@import "@loworbitstudio/visor-core/reset";` line for new scaffolds. Previously `--font-sans` was defined and bound to nothing, so `font: inherit` on a control faithfully propagated whatever the consumer hand-wrote. Opt out with `includeBaseLayer: false`.

  **New `missing-visor-base-layer` warning in `visor check design`** — fires when an app renders Visor form controls but imports neither the reset nor Tailwind preflight, and also when the _installed_ visor-core predates the `/reset` export (a file-existence test for `dist/reset.css`, not a version comparison). Honours `.visorrc.json` `disabledRules`.

  **Component sweep.** Removed 24 redundant `font-family: inherit` / `font: inherit` declarations across components and blocks, and reconciled the drifted variants: hardcoded `system-ui` fallbacks behind body-font tokens now fall back to `inherit`, and color-picker's hardcoded mono stack now routes through `var(--font-mono)`. The ~20 button-rendering components that were never patched need no patch. A new `element-defaults-owned-by-base` validator rule keeps it that way, deriving its native-control target set from the CLI's native map rather than a hardcoded path list.

### Patch Changes

- Updated dependencies [06446b9]
  - @loworbitstudio/visor-theme-engine@0.18.0

## 1.18.1

### Patch Changes

- 95d1a1d: BO-67: add a `design_ref` field to component `.visor.yaml` and a default-on, Visor-scoped render-vs-design self-check in the Component Build Workflow.

  `design_ref` points at the operator-approved design a component must match. Its presence is the intrinsic trigger (W-111) for a mandatory build-time step: render the built component via `visor render` across ≥2 themes × both modes, diff each capture against the design, enumerate radius/spacing/color/alignment deltas, and fix before the PR. A new `visor-yaml-design-ref` validate rule confirms a present `design_ref` resolves. The `doc-nav` component carries a `design_ref`; `docs/audits/BO-67/` proves the check retroactively surfaces the gray-pill / radius / type / alignment deltas that had to be hand-caught across VI-611.

- 59f4f09: VI-610: add the `FidelityMirror` component — the design-left / built-right comparison surface.

  `FidelityMirror` is the Fidelity Mirror DISPLAY: the side-by-side viewer that renders inside `DocFrame`'s content, distinct from the screenshot-diff GATE (PL-2139), which VERIFIES rather than DISPLAYS. It renders the pure-HTML design (left) against the Visor-TSX render (right) in recessed capture wells, with a verdict diff indicator, numbered delta callouts, a classed delta legend (radius | color | spacing | type | align), and a drag-to-reveal `overlay` mode alongside the default `split`. Real compare semantics are HTML-design-left / Visor-TSX-right — the scope-dot hues carry source identity (`--info` design, `--accent` built), never a recolored side. `platform` (`web` | `native` | `flutter` | `external`) drives the built-side renderer and header chip: web live-route iframe, native/flutter device-bezel screenshot, or external artifact. The compare goes full-bleed on widescreen (`bleed`, default on) so each pane is ~50vw with the center gutter equal to the outer padding; under 768px the panes stack design-over-built (never a sideways scroll strip). The card/cluster radius and the recessed well fill are component-OWNED fixed tokens (`--fm-radius`, `--fm-well`), not the theme `--radius-*` scale or a bare `--surface-*` token — the drift class this component exists to surface. Carries a `design_ref` (`docs/audits/vi-610/index.html`) and ships via the registry as `npx visor add fidelity-mirror`.

- c42d0a4: VI-613: DocFrame text-fallback wordmark now renders in the theme's display face.

  When a theme ships no `--brand-logo` (or the brand asset fails to load) and DocFrame falls back to the `manifest.brand` text wordmark, the wordmark now uses `var(--font-display, var(--font-family-heading, inherit))` instead of the ambient `--font-sans`. A text wordmark now carries the theme's brand character — e.g. Animal's condensed "Sequel 100 Black 95" instead of the body "Ratio" — matching the display-font convention already used by `stat-card`, `page-header`, and `section-intro`, and degrading gracefully (heading face → ambient sans) on themes that ship no `--font-display`. Brand-logo resolution from the private visor themes (the mode-aware `--brand-logo` SVG path) is unchanged and verified end-to-end in `docs/audits/VI-613/`.

## 1.18.0

### Minor Changes

- e366c24: Add the `visor render` command — a serverless, single-component render-fidelity harness (BO-66). It renders one real `components/ui/<name>` to a PNG using the **real emitted tokens** (`packages/tokens/dist/tokens.css`), the **real per-theme CSS** (`packages/docs/app/<slug>-theme.css`, composed in correct `@layer` + per-mode ancestor scoping so a themed surface resolves its _mapped_ value, not the raw primitive — e.g. Space dark `--surface-card` `#0e0e18`, not the base `#111827`), and the **real component** esbuild-bundled with a representative fixture and its default variant classes. A Playwright screenshot captures the result (`--state hover|focus|active` drives one interactive state), and a computed-style probe asserts the themed surface differs from the base primitive and that dark ≠ light — catching the exact drift class (medium-gray pill, ballooned group radius) that previously had to be caught by hand. `playwright` and `esbuild` are lazy/optional dependencies: they are not bundled into the CLI (no install-size hit for consumers who never render) and the command prints a clear install prompt if either is absent. Run: `visor render doc-nav --theme space --mode dark`.
- 4999f28: Add the `doc-nav` component — a manifest-driven, grouped/collapsible, multi-product-aware documentation navigation that replaces the vanilla-JS doc nav (nav.js) (VI-608). `DocNav` turns a pre-filtered manifest slice (`DocEntry[]`) into peer, collapsible groups: a pinned **Shared** set that stays open, **accordion** product groups (opening one collapses the sibling via the parent-controlled `activeProduct` + `onProductToggle`), and an **Appendix** bucket for slot-less, group-less docs (`order >= 10`, no `group`/`scope`) — a lone ad-hoc doc renders inline, two or more collapse. Empty groups auto-hide; the active pill and its group's auto-expand resolve from `currentPath` (with `aria-current="page"`), matching both clean routes and static `.html` hrefs; external entries badge and open in a new tab. The group row wraps (`flex-wrap`) and is never an `overflow-x` scroll strip — the run-off-the-edge defect it exists to kill. Omitting `activeProduct` degrades to one grouped row with no accordion (the single-product drop-in path). Composes from existing Visor primitives and is themed entirely by Visor tokens, so it adopts the active project theme without modification. Install with `npx visor add doc-nav`.
- 5e46f0a: Add the `doc-frame` component — the themed doc-page shell that wraps `doc-nav` and replaces the vanilla-JS doc shell (nav.js + docs.css) on the React/route track (VI-609). `DocFrame` owns the page: theme tokens, a **sticky header** with a flexible **brand/logo slot**, the **DocNav slot**, and a **content wrapper** (the doc as children). It reads a single `manifest` (`docs[]`, optional `products[]`, optional `brand` text, optional `dispositions`), resolves the product roster (explicit or inferred from doc `scope` values), seeds the open accordion product from `currentPath` (or the `activeProduct` prop), and passes the docs slice + active-state down to `DocNav`. The **sticky header** carries the brand slot, an `OVERVIEW` **home pill** (`home`) with a leading compass glyph, and a **right-aligned meta slot** (`meta`, e.g. `ARTIST · BUILD-READY`). The **logo slot** resolves in order — an explicit `logo` node (an `<img>` of an SVG, an inline `<svg>`, or any component) → the active theme's mode-aware `brand.logo` SVG (via the `--brand-logo` custom property, **hardened** so a failed logo load keeps the visible wordmark instead of an empty slot) → the manifest `brand` text (a leading **glyph chip** in the theme's `--primary` color + the name). `DocFrame` drives `DocNav`'s group color-coding via its `--doc-nav-group-accent` hook — the **Pro** group reads amber (`--warning`) by default (Shared → `--info`, products → `--accent`, Appendix muted), overridable per group with `groupAccents` — and nulls the pinned Shared frame on borderless themes (Animal / ENTR) via the `--doc-nav-pin-border` hook (`borderless`, auto-detected from `theme`). The sticky header stays on scroll (no ancestor clips it), the shell is a centered max-width column, and everything is themed by Visor tokens, so it re-themes with the project without modification. `currentPath` defaults to `window.location.pathname` in the browser (framework-agnostic — no hard next/navigation dependency); Next consumers pass `usePathname()` for SSR-correct active-state. Absent a product roster it degrades to a single grouped row (no accordion). Install with `npx visor add doc-frame` (pulls in `doc-nav`).

### Patch Changes

- 12e22e3: Polish `doc-nav` to match the approved PL-2185 doc-shell design (VI-611). Pills now render **mono · UPPERCASE · letter-spaced** with a mono order number; the active pill, caret, hub dot, and pinned frame route through a new `--doc-nav-accent` indirection token (defaulting to the theme's vivid `--accent` rather than `--primary`, so the active state pops on muted-primary themes like Strata instead of reading dull). Scope dots are color-coded per group role (Shared → `--info`, product → `--accent`, Appendix → `--text-tertiary`) with a soft glow; group corners soften to `--radius-xl` (12px); group labels go mono with wider tracking; Shared-group pills carry the group tint at rest; the pinned frame routes through overridable `--doc-nav-pin-border` / `--doc-nav-pin-bg` tokens so borderless themes can null it; carets use Phosphor `weight="fill"`; the count badge shrinks to a tiny mono chip; and the hub dot now marks the lead entry of the pinned Shared set (not only `order === 0`). Pure surface finish — no API change beyond the additive, opt-in override tokens (`--doc-nav-accent`, `--doc-nav-group-accent`, `--doc-nav-pin-border`, `--doc-nav-pin-bg`).
- 31d9718: DocNav: fix light-mode readability (VI-612). Resting-pill recess dialed to 20% toward neutral-950 so light-mode pills read as a clean recess instead of a heavy gray, and the active pill is now contrast-safe — a legible `--text-primary` label on a distinct `--surface-selected` fill with an accent ring blended into a hairline, rather than raw `--accent` (which rendered white-on-white on white/near-white-accent themes like Blacklight in light mode). All pill states now clear WCAG AA (≥4.5:1) across themes and both modes.
- aff50e5: DocFrame: stop hardcoding private theme slugs (VI-614). The `borderless` treatment no longer auto-detects from a baked-in `["animal-theme", "entr-theme"]` set — which leaked private theme identity into the public bundle (caught by the private-theme leak guard) and violated theme-agnosticism. Borderless now comes only from the explicit `borderless` prop or a theme nulling `--doc-nav-pin-border` in its own CSS.

## 1.17.0

### Minor Changes

- 1caa899: Add a `month-calendar` block — a theme-portable month event-grid (scheduler) (VI-604). Renders a 6×7 day-cell grid under a localized weekday header with prev/next month navigation and a view-mode segmented control (Month / Week / Day). Each day cell stacks event chips carrying a status-dot slot (`success` / `warning` / `danger` / `info`) and an optional series tint (`1`–`5`) keyed to the theme's `--chart-1…5` ramp for color-coding a recurring series or resource lane. Days outside the displayed month are dimmed, with optional `today` and selected-day highlighting. Fully controlled and SSR-safe (never reads the system clock), and fully token-driven — every color, spacing, stroke, radius, shadow, opacity, and motion value binds to a Visor token so the grid adopts the active theme without modification. Closes the AN-124 gap where no blessed month event-grid existed (only date-picker-style `calendar` / `date-picker` / `date-range-picker` selectors). Install with `npx visor add --block month-calendar`.
- 3df9963: VI-605: split block registry deps into hard vs. suggested slot-fill deps.

  Registry items gain an optional `suggestedDependencies` field for slot-fill
  components a block can compose with but does not import to render itself. The
  `admin-shell` block now declares only `utils` as a hard `registryDependency`,
  with `breadcrumb`, `dropdown-menu`, and `sidebar` moved to `suggestedDependencies`.

  `visor add <block> --block` now installs only hard deps by default, so a
  slot-only compose no longer pulls unused component files or their npm trees
  (e.g. Radix `@radix-ui/react-dropdown-menu`). A new `--with-suggested` flag opts
  into installing the suggested slot-fill components. When suggested deps are
  skipped, they are surfaced in the CLI output (and under a `suggested` key in
  `--json` output). The block's `.visor.yaml` `components_used` list is unchanged
  and continues to document the slots for humans and agents.

- 2748852: Add the `admin-detail` block — a full-page, read-oriented detail RECORD for the admin-shell main column (VI-606). It is the natural sibling to `admin-detail-drawer` (a right-side drawer) and `admin-list-page`: an identity header (media + title + composed `StatusBadge` + actions), N key-value sections built on the blessed `KeyValueList`, an optional sensitive/reveal panel gated behind a `Switch` (for tax IDs, banking, W-9 data), and optional sub-list slots for ledgers or history — all separated by `Separator` hairlines and fully token-driven. Resolves the Animal §04 Artist Detail gap where `npx visor check has admin-detail` returned NOT FOUND. Install with `npx visor add --block admin-detail`; the registry pulls in `key-value-list`, `status-badge`, `switch`, and `separator`.

### Patch Changes

- a966908: Re-group `status-badge`'s `scheduled` status from the neutral (grey) color group to the info (blue) group (VI-607). `scheduled` is semantically an upcoming/committed state, not a muted draft, so it now renders with the info tone — `info` in subtle tone and `filled-info` in filled tone — deliberately distinct from `draft`, which stays neutral grey. This makes a faithful compose of designs that paint a scheduled item blue (e.g. Animal §04 Artist Detail's invoice ledger) render correctly without hacking an info-group status key. Fully token-driven — the info tone reuses the existing `--surface-info-default` / info Badge variants; no new tokens.

## 1.16.1

### Patch Changes

- d1e5120: Clean the admin-block registry substrate under the React 19 compiler `react-hooks/*` lint rules so consumers on a stock `eslint-config-next` config no longer get a red lint gate from vendored copy-and-own source (VI-602). `sidebar` now derives `isMobile` from a `matchMedia` subscription via `useSyncExternalStore` instead of a `setState`-in-effect (`react-hooks/set-state-in-effect` error, SSR-safe, behavior-preserving). `data-table`'s unavoidable TanStack `useReactTable()` interaction (`react-hooks/incompatible-library`) is now suppressed with a narrow, documented inline disable at the single call site rather than a dir-wide exemption. `bulk-action-bar`'s mount-only auto-focus disable directive was repositioned so it still suppresses `react-hooks/exhaustive-deps` under the newer rule (which reports on the deps-array line). Consuming apps can drop the `components/ui/**` + `blocks/**` ESLint exemption.

## 1.16.0

### Minor Changes

- 1597887: Extend `blessed-manifest.json` with an optional `theme_apply_target` field and teach `visor spawn` (and `visor theme apply --target-path`) to dispatch on it (VI-601). Blessed reference builds can now declare _where_ the nextjs-adapter CSS is written when a theme is applied instead of Visor assuming a single shape. Two initial kinds: `globals-css` (default; optional `path` override) writes to a single file, and `themes-css-dir` (required `path`) writes to `<path>/<theme-id>.css` — matching organization-management's per-theme swap-point where `layout.tsx` inlines one CSS file per registered theme. Manifests without the field behave exactly as before (`app/globals.css`). Unknown kinds and malformed inputs fail the Zod validation with a docs pointer. Standalone `visor theme apply` gains a `--target-path <build-root>` option (nextjs adapter only) that reads the build's manifest and dispatches through the same primitive; `--target-path` ignores `--output`. See `docs/blessed-builds.md` for the schema, kinds, and examples.

## 1.15.0

### Minor Changes

- 29a44a2: Add a play-aware entry point to `visor init` — `visor init --for {play-type}` (VI-596). On top of the existing Visor scaffold, it bootstraps the Playbook orchestration structure needed to start a play: writes `.lo/{play-subdir}/{name}/state.json` at `phase: 0` with metadata (D5), allocates a dev port via `/lo-ports` with a deterministic heuristic fallback + warning when the command is unavailable (D4), and prints the play's next-phase checklist from `~/.claude/skills/lo-play/{play-type}/entry-checklist.md` — falling back to a `/lo-play {play-type}` pointer when the file is missing (D6).

  `--for` is additive to `--template nextjs`, not a replacement (D1). The initial known-plays set is `pattern-build`, `new-web-app`, and `feature-addition`; the table is a static, Playbook-owned-by-convention list (emitted to `dist/init-plays.json`), and an unknown `--for` value errors with the known-plays list (D2). New optional flags: `--play-name`, `--theme`, `--from`. Re-running with the same `--play-name` is an idempotent no-op that reports the existing state (D7).

- 9fce0bd: Add `visor spawn` — one-command fork of a Playbook blessed reference build with atomic theme re-skinning. `visor spawn --from blessed:{shape}:{pattern} --theme {id} --output {path}` discovers a blessed build (a directory shipping a Zod-validated `blessed-manifest.json`), copies its tree into a new independent project (excluding `node_modules`, `.next`, `.git`, and other transient dirs), and applies the theme via the nextjs adapter. Theme application is atomic: on failure the output dir is deleted so you get a clean fork or nothing. Flags: `--install` (opt-in `npm install`), `--validate` (opt-in theme validation with rollback), `--blessed-dir` / `VISOR_BLESSED_DIR` (blessed-build root override), and `--list-blessed` (discover all builds). Replaces the manual `cp -R` + `npm install` + `visor theme apply` dance. See `docs/blessed-builds.md` for the manifest contract.

## 1.14.0

### Minor Changes

- 8b4d658: Add a deterministic `visor check theme-mode <path>` gate (BO-58). It reads a theme's declared `color-scheme` (`dark-only | light-only | adaptive`) and asserts the app-root background (`--surface-page`) luminance matches the declared mode — `dark-only` must render dark, `light-only` must render light, `adaptive` is skipped. Emits machine-readable JSON (`{ pass, mode, computed_bg, luminance, ... }`, surfacing the offending computed color on failure) for pipeline wiring, plus a human-readable mode. Reuses the theme engine's own resolution and its `getLuminance()` (now re-exported from the engine index) rather than reinventing luminance math or booting a browser. Catches the failure class where a dark-only brand ships a light app root — invisible to structural oracle/freeze gates.

### Patch Changes

- 0dd8490: `visor init --template nextjs` now applies the theme's declared `color-scheme` (BO-55/56) at the generated root layout. `generateNextjsLayout()` reads the starter `.visor.yaml` via a new `extractColorScheme()` reader (mirroring `theme-sync`'s `extractDefaultMode()` parsing style) and emits: `dark-only` → `<html className="dark" suppressHydrationWarning>` + inline `color-scheme: dark` + forced FOWT `generateFowtScript({ defaultTheme: "dark" })`; `light-only` → the inverse; `adaptive`/unset → the historical prefers-color-scheme layout, byte-for-byte unchanged. The starter yaml documents the `color-scheme` field so the mechanism is discoverable. This generalizes the animal-booking PR #11 fix into the scaffold so a dark-only brand can no longer scaffold a light-rendering root.
- 080e1ef: Fix stale `PageHeader` `leading`-prop docstring: it claimed the leading slot top-aligns (VI-539), but the CSS centers it — the VI-539 top-align was superseded by the VI-545 admin-editorial reconcile. Comment-only; no behavior or API change.
- f1c5152: Fix `HeroGlow` reduced-motion rest opacity: under `prefers-reduced-motion: reduce` the glow now rests at full opacity (`1`) instead of `0.75` (VI-581). The original `bl-hero-glow` (BL-326) set no base opacity and only killed the animation, so its computed rest was `1`; the registry port had "normalized" to the keyframe's `0.75` rest value, dimming reduced-motion users ~25%. A pixel-faithful adoption no longer needs a consumer override.
- Updated dependencies [7284be5]
- Updated dependencies [36fe7ee]
- Updated dependencies [23a060c]
- Updated dependencies [8b4d658]
  - @loworbitstudio/visor-theme-engine@0.17.1

## 1.13.0

### Minor Changes

- b9b0061: feat(avatar): AvatarStack ring-surface role hook + editorial overflow density

  Absorbs the two consumer-side AvatarStack treatments that PL-1638 placed in the org build's overlay into canonical Visor, finishing the VI-545 doctrine (component-level editorial treatment lives on the density axis; consumers never style a component's `data-slot` internals):

  - **`--avatar-stack-ring` role hook** — the disc ring now reads `var(--avatar-stack-ring, var(--surface-default, #ffffff))`. The default is byte-identical for existing consumers; a stack on a different surface tier sets one custom property on a wrapper (e.g. `--avatar-stack-ring: var(--surface-card)`) instead of reaching into `data-slot` internals.
  - **Editorial overflow type** — under `data-density="editorial"` the `+N` overflow disc font drops to 11px so the count never clips in the smaller editorial disc, removing the need for the consumer's `--font-size-sm` hack. Default density is unchanged.

## 1.12.0

### Minor Changes

- b6a20a2: Add CoherenceCheck component: `CheckGroup` (uppercase group header) + `CheckRow` (pass/warn/fail state icon circle, title, description with inline `code` token support, right-aligned ghost Fix action). Covers the Brand Workbench Prove stage coherence audit UI.
- 28a9ef3: Add `EditableBlock` component — canvas brand block with inline edit and AI affordance. Board tile with uppercase label header (+ done check), value body, hover-revealed edit icon, editing state (focus ring, inline input + save button, AI action slot). Covers Brand Workbench Canvas stage blocks.
- f433b5a: feat(skeleton): add content-shape-aware variants — SkeletonList, SkeletonTable, SkeletonDetail

  Extends the Skeleton primitive with three compound loading-placeholder components that mirror real content shapes, eliminating layout reflow on data resolve. Per the VI-584 Borealis state-pattern spec:

  - `SkeletonList` — list rows with avatar circle, two text lines, and a badge pill
  - `SkeletonTable` — N×M grid of cell-width placeholders for data tables
  - `SkeletonDetail` — large avatar block plus heading and body text lines for detail/profile panels

  All three carry `role="status"` and `aria-label` for screen-reader accessibility. Internal shape helpers (line heights, avatar sizes, width utilities, layout classes) added to the CSS module. Shimmer animation and token references unchanged.

- 3765372: feat: add OfflineBanner component (VI-585)

  Adds the `OfflineBanner` component and `useNetworkStatus` hook — the Borealis "global state" pattern for network connectivity loss.

  **Component.** Full-width sticky banner that pins below the navigation bar using `position: sticky` — does not overlay or block content beneath it. Renders three states: `offline` (dark surface, Wifi-off icon, Retry button), `reconnecting` (spinner replacing icon, Retry hidden), and `restored` (success-tint, check icon, auto-dismisses after 1.5s). Returns `null` when `networkState` is `"online"`.

  **Hook.** `useNetworkStatus()` listens to `window`'s `online`/`offline` events and drives the state machine. Accepts an optional `onRetry: () => Promise<boolean>` callback for a real connectivity probe (e.g., a `HEAD /api/health` request). Falls back to `navigator.onLine` when omitted.

  **Animation.** CSS keyframe entrance (`200ms ease-out`, slide from top) with `opacity: 1` as resting state — SSR-safe, no JS mount gate.

  **Accessibility.** `role="status"`, `aria-live="polite"`, dynamic `aria-label` per state, `aria-hidden` decorative icons, focus-visible Retry button with descriptive `aria-label`.

  **Tokens.** All values reference Visor semantic tokens: `--surface-overlay` (dark bg), `--text-inverse` (inverse text), `--accent` (icon + Retry), `--surface-success-subtle` / `--border-success` (restored state), `--motion-duration-normal`, `--motion-easing-enter`, `--stroke-width-thin`, `--spacing-*`, `--radius-*`, `--focus-ring-width`.

- e32dbe8: feat: add SessionTimeout component — non-dismissible full-screen overlay for auth session expiry (VI-586)
- deabbfd: feat: add FormError component — form-level submission error banner

  Adds the FormError pattern: a left-border destructive banner that appears inside a form card when submission is blocked by field validation errors. Ships with FormErrorTitle and FormErrorDescription sub-components.

  Pairs with the existing Field, FieldError, and Input[aria-invalid] primitives to deliver the complete form validation / error pattern (VI-587):

  - FormError / FormErrorTitle / FormErrorDescription — form-level submit-error banner
  - Field-level errors via FieldError + aria-invalid (existing)
  - Focus management: focus first errored field on submit
  - Full a11y: role="alert", aria-invalid, aria-describedby linkage

  Docs: interactive full-pattern demo showing field-level + submit-error banner composition.

- bc9e340: feat(empty-state): add intent variants for Borealis global state spec §5

  Extends `EmptyState` with three semantic `intent` values — `first-use`,
  `zero-results`, and `no-access` — that communicate the cause of the empty
  state and style the icon slot accordingly.

  - `first-use`: no items exist yet; accent-tinted circular icon chip; encourage
    a creation CTA.
  - `zero-results`: filter or search returned nothing; accent-tinted chip; offer
    a clear-filter secondary action.
  - `no-access`: permission or feature gate; neutral chip with lock icon; no CTA
    (terminal state).

  Also adds `iconWrap` boolean prop. Setting `intent` auto-activates `iconWrap`,
  wrapping the icon in a 72 × 72 circular chip. `iconWrap` can be used
  independently of `intent` to get the chip treatment without semantic coloring.

- 8b47b13: feat: add ConflictBanner component and useOptimisticMutation hook — inline concurrent-edit conflict detection with Keep my version / Load latest resolution and atomic rollback (VI-590)
- c1dd678: feat: add SlowNetworkBar component and useSlowRequest hook (VI-591)

  Adds the `SlowNetworkBar` component and `useSlowRequest` hook — the Borealis slow-network loading-accuracy pattern.

  **Component.** A 4px indeterminate progress bar that renders immediately below the navigation bar. Appears only after a configurable threshold (default 3 000 ms) so fast requests never trigger it. Three states: `hidden` (opacity 0, pointer-events none), `visible` (indeterminate sweep animation, fades in over 300 ms), `resolving` (sweep completes to full width then fades out over 800 ms).

  **Hook.** `useSlowRequest(threshold?)` manages the timer automatically. Call `trigger()` when a request starts, `resolve()` in a `finally` block when it completes. If the request finishes before the threshold the bar never appears — no phantom successes, accurate pending indication on 3G.

  **Composition rules.** Never alongside Skeleton in the same loading zone (choose one). On error, call `reset()` and let the error pattern take over. Non-blocking — users can navigate away while the bar is visible.

  **Animation.** CSS keyframe indeterminate sweep (`1.8s ease-in-out`, looping) with `opacity: 0` as the resting/hidden state — SSR-safe, no JS mount visibility gate. `prefers-reduced-motion`: sweep pauses, bar renders as a static full-width strip.

  **Accessibility.** `role="progressbar"`, `aria-valuemin={0}`, `aria-valuemax={100}`, dynamic `aria-busy` (true when visible or resolving), configurable `aria-label`.

  **Tokens.** All values reference Visor semantic tokens: `--primary` / `--accent` (fill gradient), `--motion-duration-300` / `--motion-easing-ease-out` (entrance), `--motion-easing-ease-in` (exit), `--motion-easing-ease-in-out` (sweep), `--opacity-40` (reduced-motion static indicator).

### Patch Changes

- 22533fe: feat(success-feedback): add SuccessFeedback pattern — useSuccessToast() hook + SuccessLiveRegion a11y component (VI-589)

  App-wide success/transition feedback pattern built on the Toast primitive. Provides `useSuccessToast()` for imperative success toasts with Borealis-spec defaults (4s auto-dismiss, duration clamped to 3–8s, optional undo/view action, deduplication via id) and `SuccessLiveRegion` — a visually-hidden `role=status aria-live=polite` node for screen-reader announcements.

  Also updates toast.module.css success variant to use the inverse-surface dark treatment (per Borealis state spec), giving success toasts a high-contrast dark bg that reads as affirmative vs. the neutral default.

## 1.11.1

### Patch Changes

- 06f1192: Add `prominent` variant to `Stepper` component

  The new `variant="prominent"` prop (on `Stepper`) enables a richer visual treatment for vertical derivation spines and primary-navigation surfaces: active rows get a `--interactive-primary-soft` tint, the active bullet renders a concentric halo plus a filled pulse dot (replacing the step number), and complete-to-next rails render in a primary-line tint via `color-mix`. All values are fully token-driven and theme-agnostic. Default variant behaviour is unchanged.

- e62bb12: feat: add filled-primary variant to Chip

  Adds a `filled-primary` variant to `Chip`, `ChoiceChip`, and `FilterChip` — saturated primary background, `--primary-text` foreground, `--shadow-sm` depth, 700 weight, slight negative letter-spacing. Matches the Brand Workbench Elicit essence-chip treatment and mirrors Badge's `filled-*` family pattern. All three sizes (sm, md, lg) supported. Default and outlined variants unchanged.

- bd4e64c: docs: call Visor's `patterns/` "composition recipes" in prose (BO-50 follow-up)

  Aligns Visor's prose with the canonical Borealis vocabulary: the `patterns/*.visor-pattern.yaml` directory holds **composition recipes** — a Components-axis / AI-consumability artifact powering `visor suggest` — distinct from a Playbook design-language **pattern**. Updated `CLAUDE.md`, `CONSUMER_CLAUDE.md`, `docs/ai-consumability.md`, and `README.md`, with a cross-link to the Playbook `GLOSSARY.md` §3 disambiguation. Vocabulary only — no directory, extension, CLI command, or manifest-key rename.

- e2e28bb: fix: Checkbox hover no longer masks the checked fill (editorial density + base)

  A checked checkbox left under the pointer rendered with the _unchecked_ hover background until the pointer moved away — the checked fill appeared late. Both `@media (hover: hover)` rules (base and `data-density="editorial"`) out-specified the `[data-state="checked"]` rule and forced their hover `background-color`. The fix excludes `[data-state="checked"]` and `[data-state="indeterminate"]` from both hover selectors, so hover affordance only applies to the unchecked box and the checked fill shows immediately on click. At-rest checked / unchecked / hover-unchecked / focus / invalid rendering is unchanged.

## 1.11.0

### Minor Changes

- 34ca468: feat(error-placard): absorb ErrorPlacard from blessed admin builds into canonical Visor

  Adds `ErrorPlacard` as a registry component (`npx visor add error-placard`). An inline failed-load placard with a destructive-tinted circular icon chip, title, body, and optional right-aligned recovery actions. Theme-agnostic — all values from design tokens. Disambiguated from Alert (passive semantic callout) and Banner (full-width page bar).

- b93c9ca: feat: add ToastCard + ToastCardStack components

  Absorbs ToastCard and ToastCardStack from the blessed admin-ui pattern builds into canonical Visor as `components/ui/toast-card/`. A static, server-renderable notification card for editorial display of toast anatomy in state galleries and design documentation — distinct from the imperative Toast (Sonner) component.

  Variants: success | error | info | warning. Per-variant default Phosphor glyphs overridable via `icon` prop. ToastCardStack provides a fixed top-right stacking container with CSS-var-driven offset and gap.

- 250729e: **AvatarStack**: extend `avatars` prop to accept `AvatarStackItem` objects alongside the existing `string | undefined` entries. Add optional `overflowCount` prop for explicit `+N` override. Zero-regression for existing string-array consumers.

## 1.10.0

### Minor Changes

- 3f9511f: Add `CardLift` visual component — CSS-only hover lift + live-keyed halo interaction (VI-569).

  Port of `.bl-card-lift` from blacklight-website (BL-326). `CardLift` is a thin wrapper `<div>` that applies a `translateY(-4px)` lift, depth shadow, and a `color-mix()` halo on hover. The halo is keyed to `--lift-color` (default: `var(--accent, #6366f1)`) — consumers can pass any CSS color or `var()` reference and the halo tracks live rewrites at paint time without a React re-render.

  - `prefers-reduced-motion: reduce` removes all transitions and the transform
  - Registered in the visual-elements category; install via `npx visor add card-lift`

- cf08e76: Add `BrowserFrame` visual component to the registry (VI-570).

  Ports Blacklight's `EpkFrame` into Visor as a browser-chrome mockup frame: traffic-light dots, a URL pill with optional real link, and an arbitrary content slot. Elevation is deliberately excluded — compose with `.lit` / `.lit-soft` / `.lit-strong` from `visor-core/utilities`. Focus ring color is driven by `--browser-frame-focus-color` so themed consumers can bind a keyed accent without forking.

  Install via `npx visor add browser-frame`.

## 1.9.0

### Minor Changes

- a13929f: Add `SegmentedProgress` primitive (VI-551) — discrete per-step progress meter.

  New data-display primitive installable via `npx visor add segmented-progress`.
  Renders N equal pill segments in a row, each independently expressing `done`,
  `current`, or `pending` state. Designed for multi-step onboarding, wizard flows,
  and survey/elicitation UIs where individual step completion matters.

  - `role="progressbar"` with `aria-valuemin/max/now` and a required `aria-label`
  - `done` segments: solid `var(--primary)` fill
  - `current` segment (optional): `linear-gradient` from primary (55%) to `var(--surface-muted)` (45%) — matches the brand-workbench prototype treatment
  - `pending` segments: `var(--surface-muted)` fill
  - Two sizes: `sm` (6px, prototype height) and `md` (8px)
  - CVA size variants, CSS Modules, all colors via design tokens
  - `prefers-reduced-motion` support

- e5f6436: Add `GrainOverlay` visual component — a fixed, full-viewport film-grain noise layer (VI-564). Ports Blacklight's `.bl-grain` depth-system primitive (BL-326). Decorative only: `aria-hidden`, `pointer-events: none`, monochrome SVG `fractalNoise` texture tiled at 160×160px. Props: `opacity` (default 0.035) and `zIndex` (default 30).
- 92cbf64: Add `AmbientGlow` component (VI-566) — a decorative drifting radial-glow primitive ported from Blacklight's `.bl-ambient` depth system.

  - **`AmbientGlow`** — fixed/absolute decorative layer (`aria-hidden`, `pointer-events: none`) whose color flows entirely through the `--glow-color` CSS custom property, resolved at paint time so live rAF rewrites on ancestor elements repaint without React re-renders.
  - **`keyed` variant** — color-mix derived from `--glow-color` for runtime-keyed accents.
  - **`gold` variant** — static warm `rgba(255, 190, 38, 0.07)` glow.
  - Honors `prefers-reduced-motion` (drift animation disabled).

- 5d38a93: Add `HeroGlow` decorative primitive (VI-567) — a breathing radial glow band for hero media, color-driven by a live `--glow-color` CSS custom property.

  - **Component** `components/visual/hero-glow/hero-glow.tsx` — `position: absolute` element with `aria-hidden="true"` and `pointer-events: none`; glowColor prop sets `--glow-color` inline; external rAF-rate CSS var updates work without React re-renders
  - **CSS Module** `hero-glow.module.css` — direct port of `.bl-hero-glow` (blacklight-website BL-326); `radial-gradient(70% 60% at 50% 55%, color-mix(in srgb, var(--glow-color) 16%, transparent), transparent 72%)`; 7s ease-in-out breathe animation (opacity 0.75↔1, scale 1↔1.03); `prefers-reduced-motion` disables animation
  - **Registry** — registered in `registry/registry-visual.ts` as `hero-glow` in the `visual-elements` category
  - **Docs** — specimen page at `/docs/components/visual-elements/hero-glow` with live preview, API reference, and rAF usage example

- ae800f6: Add `SectionIntro` marketing component (VI-571) — eyebrow + display heading + optional lede pattern that opens a marketing section.

  - **Component** — `SectionIntro` with `eyebrow`, `heading`, `lede`, `align` (`left` | `center`), `headingAs`, and `as` props. Registered in the Visor registry.
  - **Eyebrow color** — driven through `--section-intro-eyebrow-color` so consumers can bind the eyebrow to any live-rewritten CSS var (e.g. a keyed `--color-acid` brand accent).
  - **CSS Module** — `section-intro.module.css` using tokenized spacing, font, and color vars; pure CSS attribute-selector alignment variants.
  - **Docs** — specimen page added to the General category at `/docs/components/general/section-intro`.

### Patch Changes

- 6c121f9: Add `locked` status to the Stepper component (VI-550).

  - `StepperItem` and `StepperTrigger` accept `status="locked"` as an explicit per-item override — never auto-derived from `activeStep`.
  - Locked triggers render a Phosphor `Lock` icon, set `aria-disabled="true"`, are removed from the tab order (`tabIndex={-1}`), and suppress `onClick` handlers.
  - Title text is rendered in the secondary/muted color when the parent item is locked.
  - New `.trigger--locked` CSS class added to `stepper.module.css` using `--border-muted`, `--text-tertiary`, and `--opacity-60` tokens.

## 1.8.0

### Minor Changes

- bedea76: Add `ChallengeCard` component (VI-554) — a first-class adversarial challenge message with a human gate affordance.

  - **`ChallengeCard`** — root container with `role="alert"` and warning-soft background / warning-line border.
  - **`ChallengeCardHeader`** — uppercase warning-toned title with a default `Flag` icon (overridable or suppressible).
  - **`ChallengeCardBody`** — prose body text.
  - **`ChallengeCardActions`** — flex row for action buttons and gate indicator.
  - **`ChallengeCardAction`** — real `<button>` with `variant="primary"` (filled warning-toned with dark text) or `variant="ghost"` (transparent + border). Includes focus rings via `var(--focus-ring-*)` tokens.
  - **`ChallengeCardGate`** — lock icon + "You hold the gate" label (overridable), pushed right via `margin-left: auto`.

  Distinct from `Alert` (passive notices) — ChallengeCard is for adversarial AI prompts that require an explicit human decision before proceeding.

- 99b43a3: Add `Composer` — AI-chat composer compound component (VI-555).

  A rounded card container holding an auto-growing multi-line text field and a tools row with icon buttons, an arbitrary status-chip slot, and a circular primary send button.

  - **Compound API**: `Composer` (root, manages field value + submit), `ComposerField` (auto-growing textarea; Enter submits, Shift+Enter inserts newline), `ComposerToolbar` (flex tools row), `ComposerToolButton` (32px circular bordered icon button), `ComposerSpacer` (flex spacer), `ComposerSend` (34px circular primary send button, auto-disabled when field is empty).
  - Supports both **controlled** (`value` / `onValueChange`) and **uncontrolled** modes; uncontrolled clears the field after submit.
  - `disabled` on the root propagates to all interactive children.
  - All values reference design tokens — no hard-coded colors, shadows, or spacing.
  - Focus rings via `var(--focus-ring-width)` / `var(--focus-ring-offset)`.
  - Respects `prefers-reduced-motion`.
  - Installed via `npx visor add composer`.

- 38fdb14: Add StructuredPrompt compound component (VI-553) — inline mad-lib fill-in-the-blank card for structured elicitation flows. Compound: StructuredPrompt / StructuredPromptHeader (icon + uppercase eyebrow) / StructuredPromptBody (tall-line-height prose) / StructuredPromptSlot (filled or empty inline chip; renders as button when onClick provided, span otherwise) / StructuredPromptHint (footer tertiary hint text).
- 440ff79: Add `SpecimenCard` — a labeled frame that pairs a context token + "feel" descriptor with arbitrary live component children, proving how a brand voice/tone renders on real components.

  Covers two Brand Workbench patterns: the tone-by-context grid card (context label + italic feel descriptor above a live specimen) and the Speaking block (multiple specimens stacked with an optional `SpecimenCardFooter` voice-key attribution line). One component, two uses — no ad-hoc frame HTML needed in workbench surfaces.

- 6357c9b: Add `Vignette` visual primitive — fixed, full-viewport radial vignette layer (VI-565).

  - **Component** — `components/visual/vignette/vignette.tsx` + `vignette.module.css`. Zero-JS, CSS-only. `position: fixed; inset: 0; pointer-events: none; aria-hidden`. Pixel-identical to Blacklight `.bl-vignette` (BL-326) at defaults.
  - **Configurable** — All gradient parameters exposed as CSS custom properties (`--vignette-size-x`, `--vignette-size-y`, `--vignette-position`, `--vignette-transparent-stop`, `--vignette-color`, `--vignette-color-stop`). `zIndex` prop (default `20`).
  - **Registry** — Registered in `registry-visual.ts`; available via `npx visor add vignette`.
  - **Docs** — New docs page at `/docs/components/visual-elements/vignette`.

## 1.7.0

### Minor Changes

- 79e12ed: Density axis + editorial-admin reconcile. Components gain a first-class **density axis** (`compact | default | editorial`): the editorial-admin treatment (sizing, type ramp, tonal fills) is baked into each component's CSS under `:global([data-density="editorial"])`, switched by a single `data-density="editorial"` attribute on any ancestor (typically the app root). The former external token-overlay hook layer is retired. Default rendering is byte-identical for existing consumers; editorial is opt-in. See `docs/density.md` and `docs/admin-editorial-reconcile-plan.md`.

  Density treatment (under `data-density="editorial"`): badge 11px/600 uppercase tracked + tonal color-mix fills; chip (FilterChip) 12px, neutral-elevated selected, circular primary count pill; input sm 33.5px/radius-md, controls on the card tier via `--field-control-bg`; button md 34px / sm 13px, secondary on card, ghost transparent, gated at 0.5 opacity; checkbox 18px/4px on the subtle surface with hairline border; avatar sm 22 / default 28 / lg 40 with per-size fallback initials; field 13/11/13px label/description/error ramp; dialog + inline confirm-card editorial modal metrics (480px / radius-xl / spacing-8 / shadow-lg / 2px overlay blur / 2xl·700 title); dropdown-menu full editorial menu metrics; data-table editorial density (row-py spacing-5, 11px headers, flush container, card header / page-card-mix rows — shared with table and matrix-table via the `--dt-*` roles); bulk-action-bar blessed inline strip; skeleton dim text-tinted gradient; tabs primary underline indicator.

  Reconciled features (opt-in props/variants, density-independent):

  - **select** — `variant="borderless"` trigger (drops border, sits on `--field-control-bg`).
  - **field** — `FieldError` gains an `icon?` prop (leading glyph).
  - **empty-state** — `variant="editorial"` (filled card + circular icon chip).
  - **skeleton** — `shapePill` / `shapeLogo` / `shapeCircle` silhouette classes.
  - **chip** — `FilterChip` gains `trailingIcon?` (orthogonal to `count`/`selectedTreatment`).
  - **button** — opt-in ghost held/open state (`.variantGhost[data-state="open"]` / `[data-active="true"]` / `.isActive`).
  - **badge** — `iconOnly` (circular glyph chip) + `case="sentence"` opt-out (reconciled with the existing `uppercase` prop).
  - **dialog** — `DialogFooter` slot.
  - **data-table** — `loadingSkeletonCell` render-prop (per-column loading silhouettes).
  - **score-indicator** — `variant="solid"` (filled chip) alongside the default `ring`.
  - **confirm-dialog** — `severity` / `iconTreatment` (inline | plated) / `mode` (dialog | inline) editorial API.
  - **matrix-table** — editorial API (`columns`/`rows`/`cells`/`renderIdentity`, Check glyph, `--dt-*` rhythm).
  - **page-header** — `leading` restored as the media/identity slot (vertically centered against the title stack; supersedes VI-539's top-align, which assumed a different slot); the prior line-height control is renamed `titleLeading`. `admin-tabbed-editor` forwards the media slot.
  - **section-nav** — blessed item API (`active` accepted as alias of `isActive`), icon accepts a component or a rendered element; blessed strip treatment (hairline baseline, tertiary resting items, 11px count pill).
  - **tabs** — line-variant parity (content-width triggers, hairline underline) and `font-family: inherit` on triggers; trigger label only wraps in a span when `count` is passed, so consumer icon+label flex gaps apply.

- b61ffa4: Extend the `brand-strategy` block with the Phase 2 wave-1 fields (VI-541), mirroring the Phase 1 schema work in VI-505. All new fields are optional and additive, so existing brand records keep validating unchanged.

  - **Engine `BrandStrategy` type** gains optional `messaging` (message-house roof), `taglines`, `boilerplate` (short/long), `colorUsage` (allowed pairings), and `accessibility` (WCAG 2.1 AA standard + contrast targets), plus optional per-pillar `proof[]` (reasons-to-believe). New exported types: `BrandMessaging`, `BrandBoilerplate`, `BrandColorPairing`, `BrandColorUsage`, `BrandContrastTarget`, `BrandAccessibility`.
  - **Validation** (`validateBrandStrategy`) admits the five new top-level keys and applies deep per-field rules only when a field is present.
  - **Serialization** (`serializeBrandStrategy`) projects the new fields into the agent manifest's `brand_strategy` (all public; a `private` record still drops the whole strategy).
  - **Schema** — both `visor-theme.schema.json` copies (engine + docs) carry the new `$defs` and `brand-strategy` properties, byte-identical (schema-copies-sync).
  - **Manifest** — the CLI's emitted `brand_strategy` now carries the new public fields; `SerializedBrandStrategy` (re-exported in the manifest type) flows them through automatically.

- 7668de1: Add `Spinner` — inline loading spinner primitive.

  A rotating border ring with a subtle track and tone-colored leading edge. Three sizes (`xs` 12px, `sm` 16px, `md` 24px), two tones (`default` uses `--text-tertiary`, `primary` uses `--primary`). Fully token-pure: stroke widths via `--stroke-width-*`, animation via `--motion-duration-1500` + `--motion-easing-linear`, colors via semantic CSS custom properties. Accessible label contract: `label` prop renders `role="status"` with visually-hidden text; without label, `aria-hidden="true"` (decorative). Reduced-motion: pauses rotation.

  Install with `npx visor add spinner`.

### Patch Changes

- Updated dependencies [b61ffa4]
  - @loworbitstudio/visor-theme-engine@0.17.0

## 1.6.0

### Minor Changes

- f41b273: Add `surface-scale-stack` — a multi-tier stacked surface aggregator block that composes ordered `SurfaceRow` specimens into a rounded vertical stack with an optional use-note column.

  Eliminates the per-consumer wrapper CSS required every time a full surface scale (page → screen → panel → panel-2 → panel-3) is documented. The note column renders only when at least one surface item provides a `note`, satisfying the V7-style use-note label pattern without coupling that data to the `SurfaceRow` primitive.

- 42dd1a8: Add `type-scale-stack` — a discrete N-tier type-scale aggregator block that wraps an ordered list of `TypeSpecimen` rows in a rounded, screen-tier, borderless vertical stack. Composes the existing `type-specimen` primitive; the block's only job is the stack chrome.

  Designed for foundation pages documenting discrete multi-tier type scales (e.g. the V7 admin 11-tier scale: 11·13·14·16·20·24·32·40·48·56·72px). Consumers previously wrapped `TypeSpecimen` rows in app-local CSS; this block provides the canonical, token-driven solution. (VI-296)

- 7dc691a: activity-feed: add `compact-3col` variant for `[time][dot][text]` row layout

  Adds `variant="compact-3col"` to `<ActivityFeed>` and surfaces timestamp in a dedicated left column (`grid-template-columns: var(--af-time-col, auto) 16px 1fr`). Default variant is unchanged — strict backwards compatibility.

- 2c85833: Add the `brand-strategy` top-level block to the Visor theme schema (VI-505) — the Brand Record as validated, serializable, theme-aware data: positioning, essence, personality, archetype, pillars, voice, tone, lexicon, core, and visibility. A sibling to the asset-only `brand` block (different lifecycle and consumer), present in both hand-maintained `visor-theme.schema.json` copies.

  Coherence-checked the way token drift is: every pillar `governs` a real token / component / meta-surface, and every `tone` key maps to a real UI state — invalid records fail validation. The block serializes into `visor-manifest.json` under `brand_strategy`, so an agent reads `voice.traits` / `tone.error` like a component's `when_to_use`; brands marked `visibility: private` are omitted from the public manifest. The block, its types, validators, and serializer are self-contained for a future `@loworbitstudio/visor-brand` extraction.

- e484abc: Add `infographic-bar` — a composable Visor block that lays out N `stat-card`s as a single continuous infographic band instead of separate bordered cards butting together.

  The band owns the frame, radius, and elevation while each `stat-card` sheds its own chrome, so a KPI row reads as one continuous surface. Outer corners round and inner corners stay square for any N via overflow-clip (no per-cell radius math). The outer frame follows `--border-default` (borderless themes drop it) and dividers follow `--hairline` — retunable via `--infographic-bar-divider`, including `transparent` for a fully seamless band — so the same band renders correctly across bordered and borderless palettes without per-consumer override CSS. Reuses `stat-card` as the cell (composition, not a fork).

- 1db4cd8: right-rail-list: add `rowSize` prop for dense admin rail text sizing

  Exposes a `rowSize="xs"` prop (default: `"sm"`) so consumers can opt-in to the smaller `--font-size-xs` (~11 px) row text for dense admin side-rails without forking the block. Existing callers are unaffected — `"sm"` remains the default.

- 1c57d42: Add `--admin-list-page-table-header-radius` CSS hook to `admin-list-page` — pipes into the DataTable's `--data-table-sort-bar-radius` so consumers can set square top corners on the sort-bar (borderless flush-header pattern) without forking the block. Defaults to the DataTable's own default, keeping the existing rounded sort-bar unchanged.
- bcf45d1: Complete `density="editorial"` on DataTable with column-header treatment: uppercase, `--font-size-xs` (~11px), `--text-tertiary` color, and `letter-spacing: 0.08em`.

  Previously `density="editorial"` only adjusted row padding (`--dt-row-py`). Column headers still rendered at the default 14px mixed-case `--text-primary` style. Now headers automatically receive the editorial-admin treatment when `density="editorial"` is set, matching the Blessing-Law organization-management design baseline (PL-1626).

  `compact` and `default` densities are unchanged.

- 6b825b8: Add `uppercase` prop to Badge for editorial label rendering (ENTERPRISE, PRO, FREE).

  The prop applies a `.uppercase` CSS module class that sets the new `--badge-text-transform` CSS custom property to `uppercase`. The token hook means a theme can also drive text-transform without the prop — set `--badge-text-transform: uppercase` anywhere in the theme cascade.

  Default behaviour (prop omitted) is unchanged: no `text-transform` is applied and mixed-case labels render as before.

- 164e2be: Add `flat` prop to BulkActionBar for embedded in-card strip rendering (no shadow, no radius, border-top only).

  Pass `flat` when the bar lives inside a table card or panel where the floating rounded-card look is wrong. The existing floating/sticky and inline variants are unchanged — `flat` composes with both.

- c6f6184: Add `selectedTreatment` prop to `FilterChip` for editorial/neutral-elevated selected state.

  The new `selectedTreatment="neutral"` option renders selected chips with a neutral-elevated surface (`--surface-card` bg, `--border-strong` border, `--text-primary` text) instead of the default accent tint. When a count pill is present and the chip is selected, it renders as a solid mint pill (`--surface-success-default`). This prevents accent-token bleed in admin/editorial contexts (e.g. organisation-management filter bands) where the accent tokens are shared across multiple uses.

  Default behaviour (`selectedTreatment="accent"`, or the prop omitted) is unchanged.

- 8f6fb09: Add `SectionNav` / `SectionNavItem` — a link/anchor-based section sub-navigation strip.

  Each item renders a leading Phosphor icon + label + optional trailing count pill, with a static 2px primary underline on the active item (`isActive`) and a count pill that re-tones from neutral to primary-tinted when active. Items navigate via `href`; pass `asChild` with a `next/link` element for client-side routing. Distinct from `Tabs`: no button triggers, no content panels, no animated indicator — built for sub-navigation where each section is its own route (e.g. organization Detail/Roles/Invites). Fully theme-agnostic via CSS custom property tokens.

  Install with `npx visor add section-nav`.

- a09cbee: Add `matrix-table` — a fixed members×roles boolean assignment grid with a sticky-left identity column (hover-tracking background, z-layered above body cells), centered 22px circular boolean cells (filled-success check when active / muted empty when inactive), and multi-line centered column headers (label over count sub-label) that opt out of the editorial uppercase header treatment. No list machinery: no selection column, no sort buttons, no pagination footer. Data-driven `columns` + `rows` API with a `renderIdentity` slot. Theme-agnostic — all values via CSS custom property tokens.
- 345614c: Add `headerSize`, `titleSize`, `titleFamily`, and `leading` pass-through props to `AdminTabbedEditor`, forwarding straight to its internal `PageHeader` so consumers can tune editorial title scale per-recipe instead of forking the block.

  Also adds a `leading` prop and matching `--page-header-title-leading` custom-property hook to `PageHeader` for tuning title line-height. All new props are optional and default-safe: omitting them keeps every existing call site pixel-identical.

- 61a348e: MatrixTable cells now accept `string` values alongside `boolean`.

  Each row can carry an optional `cells` map of per-column `string | boolean` values (`MatrixCellValue`). A `true`/`false` entry renders the existing checkmark/empty indicator; a `string` entry renders as plain text in the standard cell style. A `cells` entry takes precedence over `activeColumns` for that column.

  This makes the standard feature-comparison matrix (rows = features, columns = plans, cells = mixed `true`/`false`/`"50GB"`) work in one composition. Existing boolean-only callers using `activeColumns` are unchanged and render pixel-identical.

- eea947b: Add `gated` / `gatedReason` props to the Button primitive for permission-gated state.

  A gated button is visually dimmed (`var(--opacity-40)`) and cursor not-allowed, but stays hover-able and keyboard-focusable via `aria-disabled` instead of the native `disabled` attribute. When `gatedReason` is provided, hovering the button surfaces an anchored Tooltip (background `var(--surface-elev)`) explaining why the action is unavailable. Click handlers are suppressed internally — no consumer-side guards needed. Works orthogonally across all variants and sizes.

  Requires a `<TooltipProvider>` ancestor when `gatedReason` is set.

- 7202616: Remove the duplicate `wizard-flow` pattern; `onboarding-flow` is now the single canonical multi-step-flow pattern.

  `wizard-flow` and `onboarding-flow` described the same archetype (stepper + progress + field + input + button + alert), which split agent/author selection. Before removing it, `wizard-flow`'s broader `when_to_use` signal — checkout/multi-step sequences, "a single long form would overwhelm the user → break into steps," and "earlier steps gate or inform later steps" — was folded into `onboarding-flow`, and its `description` was broadened so the survivor covers first-run **and** checkout/generic multi-step flows. No selection signal is lost.

  Consumers who already ran `npx visor add wizard-flow` keep their copy (copy-and-own); the pattern is simply no longer offered by the registry.

- 5d026da: Resolve three composition-pattern overlaps so the set has one canonical pattern per archetype (15 → 11 patterns total, following the wizard-flow removal in VI-535).

  - **Layout** — fold `responsive-sidebar-layout`'s mobile `Sheet`-drawer behavior into `dashboard-layout` (now responsive by default), then remove `responsive-sidebar-layout`.
  - **Data table** — merge `crud-table`'s CRUD/record-management framing into the richer `data-table-row-actions` pattern and remove `crud-table`; keep `data-table-with-filters` as the distinct filtering concern, with the two survivors cross-linked.
  - **Empty state** — remove the `empty-state` _pattern_; the shipped `empty-state` _component_ is canonical (card-grid + search-results already demonstrate it in context). The component and its references are unchanged.

  Consumers who already ran `npx visor add` for any removed pattern keep their copy (copy-and-own); these patterns are simply no longer offered by the registry. Pattern `name:` casing standardization is deferred to VI-537.

- 30b3747: Add a durable guardrail against composition-pattern duplication (closes the wizard-flow/overlap class of drift from VI-535/536).

  - Every pattern now carries a `when_not_to_use` disambiguation surface (≥1 item naming its nearest-neighbor pattern), published in `visor-manifest.json` alongside `when_to_use` so agents can tell near-duplicates apart.
  - New `pattern-overlap-detection` validate rule: any two patterns whose `components_used` are highly similar (Jaccard ≥ 0.6) must mutually reference each other in `when_not_to_use`, or the rule flags them. It runs in `npm run validate` and fails `validate:strict` (CI).
  - `discoverability-selection-quality` now requires `when_not_to_use` on patterns (mirroring the existing component check).
  - All pattern `name:` fields standardized to kebab-case to match their file slug (manifest keys are slug-based, so this is metadata consistency only).

### Patch Changes

- bb2f68f: Checkbox indeterminate state now renders a Minus/dash glyph (–) instead of a Check mark.

  When `checked="indeterminate"`, the `MinusIcon` from `@phosphor-icons/react` is rendered inside the Radix `Indicator`. Checked state continues to render `CheckIcon`. Unchecked state renders nothing (Radix hides the Indicator). This fixes partial-selection header checkboxes (e.g. org-list select-all) that incorrectly showed a check mark.

- 93a7fff: Remove private-brand artifacts from the public repo (VI-528). The `theme batch-apply-flutter` generator and CLI help text no longer reference private theme names, and the theme schema's display-label example is genericized. No behavior changes — `packages/visor_themes` now ships only the five stock themes, and the committed Flutter example is generated from the stock Space theme instead of a client theme.
- dbc1075: DataTable: expose `--data-table-sort-bar-radius` custom property hook on the thead sort-bar row (VI-532). Defaults to `var(--radius-lg)` so existing rounded-top-corner behavior is unchanged. Themes can set `--data-table-sort-bar-radius: 0` to get straight corners on the header row — the borderless-admin pattern.
- Updated dependencies [2c85833]
- Updated dependencies [aa8f0b5]
- Updated dependencies [93a7fff]
  - @loworbitstudio/visor-theme-engine@0.16.0

## 1.5.1

### Patch Changes

- b0dd45d: Fix: form controls now inherit the page `font-family`. `button`, `input`, `select`, and the composite inputs (`number-input`, `search-input`, `password-input`, `combobox`, `tag-input`, `otp-input`) declared no `font-family`, so in consumer apps without a global CSS reset they rendered in the browser's default UA font instead of the theme font (`textarea` already carried the fix). Adds `font-family: inherit` on the control element — font-size and font-weight are unchanged. (VI-510)
- Updated dependencies [6ecc8b0]
  - @loworbitstudio/visor-theme-engine@0.15.1

## 1.5.0

### Minor Changes

- b70fe97: Sparkline: add an entrance path-draw animation (`animate`, default true; `duration`, default 1500ms) that draws the line left→right on mount, respecting `prefers-reduced-motion`. `animate={false}` is unchanged from the prior static render. Adds the `--motion-duration-1500` primitive to the motion-duration ladder (consumed by Progress entrance animation, VI-412).
- f3d6872: Progress: the indicator now sweeps from 0% to its value on initial mount over a default 1500ms (new `duration` prop; consumes `var(--motion-duration-1500, 1500ms)`), respecting `prefers-reduced-motion`. Note: the default entrance timing changed from 300ms to 1500ms — pass `duration={300}` to restore the prior timing. `animate={false}` remains static.
- 2abc170: Add `gated` + `gatedReason` props to Button (VI-454). When `gated=true` the
  button renders inert — visually dimmed, cursor not-allowed, click handlers
  suppressed — using `aria-disabled="true"` and `data-gated="true"` instead of
  the native `disabled` attribute, keeping the button keyboard-focusable so the
  anchored tooltip is reachable by keyboard and screen-reader users. When
  `gatedReason` is also provided, the button wraps itself in a Radix `<Tooltip>`
  that surfaces the reason on hover/focus. CSS treatment is scoped to
  `[data-gated="true"]` and is orthogonal to all existing variants and sizes.
  Existing call sites are unaffected — both props default to `undefined`.
  Consumers using `gatedReason` must supply a `<TooltipProvider>` ancestor.
- 4d6c24b: Add `count` and `countTone` props to FilterChip (VI-455). `count?: React.ReactNode`
  renders an inline count pill after the chip label — ideal for quick-filter pivots
  ("All 132 / Active 47 / Suspended 8"). `countTone?: "primary" | "neutral"` (default
  `"neutral"`) controls the pill's surface treatment; `"primary"` uses the accent ramp.
  The pill automatically re-tones when the chip is selected via a
  `[data-selected="true"] .count` CSS rule — no consumer override required. Count is
  rendered inside the `<button>` so screen readers announce it as part of the
  accessible name. Existing FilterChip usages without `count` render identically.
- 5a0b226: Add `neutral` Badge variant using `surface-muted` background + secondary text + transparent border (VI-456). Closes the gap in the tone vocabulary for Pending / Draft / Idle / Queued patterns in admin UIs.

  **StatusBadge subtle-mode shift:** `SUBTLE_VARIANT.neutral` now maps to `"neutral"` instead of `"secondary"`. Consumers using `<StatusBadge status="draft|queued|idle|scheduled" />` will see `surface-muted` surface instead of the secondary surface. This is an intentional improvement — the existing `secondary` fallback was a documented workaround ("No filled-secondary exists — neutral statuses fall back to secondary"). `FILLED_VARIANT.neutral` continues to fall back to `secondary` per VI-456 D6.

- 7173659: Add a `size` prop (`"sm" | "md" | "lg"`) to Badge (VI-457). Sizing is now token-driven per size — `sm` is tighter for dense inline data contexts, `md` (the default) reproduces the original badge sizing byte-for-byte, and `lg` is larger for editorial contexts like page headers and stat-card status pills. The fixed `height: 1.25rem` is dropped in favor of padding + `line-height: 1` (intrinsic height, matching Button), and embedded leading icons scale with the size step (`sm` 0.75rem / `md` 0.875rem / `lg` 1rem). `size` mirrors Button's convention exactly and defaults to `md`, so every existing `<Badge>` call site renders unchanged at the pixel level.
- 9e885cc: Re-home `AvatarStack` as a compound primitive in the `avatar` family (VI-458). It is
  now exported from `components/ui/avatar/avatar.tsx` alongside `Avatar`, `AvatarImage`,
  and `AvatarFallback` (mirroring the `Tabs` / `RadioGroup` compound-export pattern),
  with its CSS module and tests relocated into the avatar family. The VI-424
  `blocks/avatar-stack/` entry is reduced to a one-line re-export and flagged
  `deprecated: true` / `superseded_by: avatar`, so `npx visor add avatar-stack` keeps
  working. Public API and DOM output are unchanged — purely additive consolidation.
- 07e89b9: Add `count` and `countTone` props to `TabsTrigger` (VI-459). Renders an inline count
  pill after the tab label — ideal for admin tab navs showing filtered counts
  ("Members 12 / Pending 3 / Roles 4"). `countTone` accepts `"primary" | "neutral"`
  (default `"neutral"`); active state (`data-state="active"`) re-tones the pill
  automatically via CSS regardless of `countTone`. Works in both `default` and `line`
  `TabsList` variants. Existing triggers without `count` render identically. Prop names,
  tone values, and `data-tone` attribute match the FilterChip count slot (VI-455) exactly
  for a single mental model across Visor.
- 1a2b5ff: ConfirmDialog (VI-460): add tinted severity icon plate + `"destructive"` prop alias.

  **Visual change:** The severity icon is now rendered inside a ~2.5rem tinted circular
  plate (`--surface-{info|warning|error}-subtle` background, `--text-{info|warning|error}`
  icon color) stacked above the dialog title, replacing the previous bare 1.25rem inline
  glyph. This is a visible change for all current ConfirmDialog consumers.

  **API addition:** `ConfirmDialogSeverity` now accepts `"destructive"` as the canonical
  high-severity value, aligning with `<Alert>` and `<Button>`. The existing `"danger"`
  value is still accepted but is JSDoc-deprecated and will be removed in the next major
  version. Internally, `"danger"` normalizes to `"destructive"` — all rendering logic,
  `data-severity`, and button variant flow through a single branch.

- 4ef42b4: Upgrade `<Input>`'s `[aria-invalid="true"]` styling (VI-461). The quiet outset
  border-color swap is replaced with an inset 1.5px destructive border
  (`box-shadow: inset … var(--border-error)`), a tinted background
  (`--surface-error-subtle` with a `color-mix` fallback), and a destructive-tinted
  focus halo on `[aria-invalid="true"]:focus-visible` (the neutral focus halo is
  suppressed when invalid). No prop/API changes; consumers not passing `aria-invalid`
  are unaffected, and `className`-supplied invalid styles still win the cascade.
- 14e519e: Add a `variant` prop (`"default" | "breakout"`) to `DropdownMenuContent` and
  `DropdownMenuSubContent` (VI-462). The `breakout` variant raises z-index to 200 and
  applies a deeper shadow (`var(--shadow-xl)` with a layered fallback) so dropdowns
  escape scroll-clipped stacking contexts (data-table rows, sticky toolbars) without
  consumer-side CSS overrides. `variant="default"` is byte-identical to the previous
  rendering — strictly additive, no breaking changes.
- b8aced1: Add `PopoverSelectionList` + `PopoverSelectionItem` + `PopoverSelectionLabel` compound to Popover (VI-463).

  New exports provide WAI-ARIA listbox semantics, roving-tabindex keyboard navigation (Arrow Up/Down, Home/End, Enter/Space, Esc), and checkbox/radio indicator plates for single- and multi-select filter-control patterns inside a Popover. The `mode="checkbox" | "radio"` prop defaults to `"checkbox"` and propagates via context. Items support `selected`, `onSelect`, `disabled`, `count`, and `leadingIcon` props. All existing Popover exports are unaffected.

- cbe7663: Add a `PopoverFooter` sub-component to Popover (VI-464). `PopoverFooter` is a
  structural slot that renders a right-aligned action row separated from the body
  by a full-width top border (spanned via the negative-margin technique so the
  border reaches the popover edges while the action row stays aligned with body
  content). It follows the `SheetFooter` convention — a plain `<div>` with
  `data-slot="popover-footer"`, layout via CSS module, no opinionated button
  rendering inside the slot. Button-variant convention (primary default + secondary
  ghost/outline) and DOM-order convention (primary action last) are documented in
  the `.visor.yaml` notes. Strictly additive — existing Popover exports and
  `PopoverContent` padding behavior are unchanged.
- facebf9: Add an `AlertActions` sub-component to Alert (VI-465). `AlertActions` exposes a
  right-aligned, gap-aware row for inline action buttons — ideal for inline error
  placards with retry/dismiss controls. It follows the existing compound pattern
  (`AlertTitle`, `AlertDescription`), renders with `data-slot="alert-actions"`, and
  styles its children as a `flex` row (`justify-content: flex-end`, token `gap`) that
  sits below the description within Alert's grid stack. Existing alerts without the
  new slot render identically.
- 8ee35c3: Add optional OAuth support to the `login-form` block (VI-491). New optional props
  — `oauthProviders`, `onOAuthSignIn`, `dividerLabel`, `error`, and `hideCredentials`
  — render caller-supplied provider buttons (`Button variant="outline"`) above the
  credentials form, separated by a labeled `Separator` divider, with errors shown in
  a destructive `Alert`. A per-provider loading state toggles `disabled` + `aria-busy`
  while an async handler is pending. The block stays auth-agnostic: the consumer owns
  the sign-in call. `<LoginForm />` with no new props renders identically, so existing
  callers are unaffected. The block now also depends on the `separator` and `alert`
  primitives.
- 1cef61a: Add CRM / pipeline statuses to `StatusBadge` (VI-492). The status vocabulary
  gains seven first-class stages — `prospect` (info), `pitched` (warning),
  `contracted` / `active` / `completed` (success), `paused` (warning), and
  `archived` (neutral) — so CRM consumers get type-safe `<StatusBadge status={…} />`
  instead of a hand-rolled status map. Each stage binds to an existing semantic
  color group, so no new tokens are introduced.

  Also adds a `filled-neutral` Badge variant — the saturated counterpart to the
  subtle `neutral` variant (VI-456) — a solid `--color-neutral-600` fill with
  white text and indicator dot. `StatusBadge` now renders neutral statuses
  (`queued`, `idle`, `scheduled`, `draft`, `archived`) with `neutral` in subtle
  tone and `filled-neutral` in filled tone, so they read legibly in both tones and
  both modes (previously filled-neutral fell back to an invisible white-on-white
  `secondary` chip in light mode). Also corrects the docs Status→Variant table,
  which listed `scheduled` as `info` instead of its actual `neutral` group.

- fdd660c: Remove the deprecated `blocks/avatar-stack/` re-export shim (VI-501, follow-up to VI-458). `AvatarStack` is now sourced solely from the `avatar` compound in `components/ui/avatar/`. The one-release migration window has elapsed; consumers should `npx visor add avatar` and import `AvatarStack` from the avatar family.
- 74617c6: Add `key-value-list` — a definition-list display primitive for one record's attributes (the "key facts" panel on detail / inspector pages). Renders semantic `<dl>`/`<dt>`/`<dd>` pairs in a responsive grid; each value is an arbitrary `ReactNode` (Badge, AvatarStack, StatHero, ScoreIndicator, or plain text). Supports 1–4 columns, `stacked`/`horizontal` orientation, and `compact`/`default`/`editorial` density.

  Fills the organization-management pattern's Screen-2 facts-row gap that previously fell back to a hand-rolled `<dl className="key-value-list">` local stub.

### Patch Changes

- 80b7b00: Progress: `.indicator` background-color now chains to `var(--accent-primary)` before the charcoal hardcoded fallback (VI-410), so themes that bind only `--accent-primary` (e.g. ENTR mint) get the brand accent on the progress fill without rebinding `--interactive-primary-bg`. Same chained-fallback pattern applied to any other primitive reading `--interactive-primary-bg`.
- 000f698: Sparkline & Progress: SSR-safe entrance animations, fix invisible-by-default sparkline, and eliminate a phantom token.

  - **SSR-safe entrance animations.** Both primitives drove their entrance via `useState` + `useEffect` + `requestAnimationFrame`, which only fires reliably on a fresh client mount. On a full page reload the server rendered the sparkline fully undrawn and the JS reveal lost the hydration race, leaving the line **invisible**; Progress simply didn't animate. The entrance is now a pure CSS `@keyframes` whose resting state is the final, visible state — visible even with zero JS, and identical on reload vs. client navigation. Sparkline now uses no hooks at all. `prefers-reduced-motion` still collapses to instant; `animate={false}` is unchanged.
  - **Sparkline renders by default.** Its default stroke referenced `var(--accent-primary)`, which is emitted by **no theme**, so SVG `stroke` fell back to its initial value `none` (invisible). It now defaults to the brand color `var(--primary, currentColor)` (with a can't-go-invisible `currentColor` fallback).
  - **Phantom-token cleanup.** `--accent-primary` (defined in no theme) was used as a dead middle fallback across ~18 components/blocks (e.g. `var(--interactive-primary-bg, var(--accent-primary, #111827))`). Replaced with the canonical brand `--primary`, so themes that bind only the brand color (e.g. ENTR mint) resolve to it instead of silently falling through to gray — making VI-410's intended accent-only-theme behavior actually work.

- ac248b6: Alert: replace hardcoded light-mode hex fallbacks in variant CSS with transparent / currentColor / chained semantic fallbacks (VI-413, audit follow-up to VI-408) so Alert degrades gracefully when a theme omits semantic surface/text tokens.
- 8acbad7: Banner: replace hardcoded light-mode hex fallbacks in variant CSS with transparent / currentColor / chained semantic fallbacks (VI-414, audit follow-up to VI-408) so Banner degrades gracefully when a theme omits semantic surface/text tokens.
- e0c9bd7: StatusBadge: replace hardcoded light-mode hex fallbacks in variant CSS with transparent / currentColor / chained semantic fallbacks (VI-415, audit follow-up to VI-408) so status tones degrade gracefully when a theme omits semantic surface/text tokens.
- 76a6c03: Field: replace hardcoded light-mode hex fallbacks for text tokens with currentColor (VI-416, audit follow-up to VI-408) so field labels/descriptions/errors degrade gracefully when a theme omits semantic text tokens.
- Updated dependencies [ae20cf5]
- Updated dependencies [0121320]
- Updated dependencies [a356625]
  - @loworbitstudio/visor-theme-engine@0.15.0

## 1.4.0

### Minor Changes

- ec76c47: Form-field override token fallbacks (VI-494). Every form-field component now
  exposes a per-component CSS override token as the outer fallback so themes can
  retune fill and border without editing component CSS: `--{cmp}-bg` /
  `--{cmp}-border` on input, textarea, select, number-input, otp-input, combobox,
  and tag-input; `--switch-track-bg` on the switch track; `--radio-border` on the
  radio-group border. The full semantic fallback chain is preserved — a theme that
  sets none of the new tokens renders byte-for-byte identically to today, so the
  change is backward-compatible. Unblocks BL-227 (Blacklight solid field
  treatment).
- cb9a6dc: Adds a `--strict-dark` flag to `visor theme validate` that promotes `DARK_LIGHT_PARITY` warnings and missing `colors-dark.neutral` entries from non-blocking warnings to blocking errors. This enforces the "always both modes" authoring convention — every theme that sets `colors.neutral` must also set `colors-dark.neutral` to prevent brand-identical dark mid-surfaces across unrelated themes. The flag is opt-in today; flip to default in CI after all convergent themes supply their dark neutral. Documentation added to the theme authoring guide and CLI reference.
- ef8e057: Introduces the `--field-menu-bg` semantic token (default `var(--surface-popover)`) and wires the four field-attached floating panels — Select content, Combobox listbox, DatePicker popover, and DateRangePicker popover — to use it. When `--field-menu-bg` is unset the fallback chain (`var(--surface-popover, var(--surface-card, #ffffff))`) preserves existing rendering identically. Themes that want the open menu to read as a continuation of the field trigger can override `--field-menu-bg` to match `--surface-interactive-default`. Non-field panels (DropdownMenu, ContextMenu, Menubar, Popover, Command) are untouched.

### Patch Changes

- cec4a8d: Four independent correctness fixes from the architecture audit: `visor-theme.schema.json` (both copies) now declares `label` and `default-mode` properties so themes using these fields pass JSON Schema linting; the docs adapter's `prefers-color-scheme: dark` media queries now use the correct triple-negation selector (`:not(.light):not(.theme-light):not([data-theme="light"])`) so the light-mode escape-hatch actually works; the private-theme generator threads `defaultMode` from the YAML `default-mode` field through `PrivateThemeEntry` so the switcher can force a theme's preferred color mode on activation; and `--primary-text` in the intent group is now a single-source alias of `var(--interactive-primary-text)` eliminating the duplicated constant while preserving per-theme overrides.
- Updated dependencies [b256dd9]
- Updated dependencies [cb9a6dc]
- Updated dependencies [cec4a8d]
  - @loworbitstudio/visor-theme-engine@0.14.0

## 1.3.4

### Patch Changes

- 0772700: Select: the trigger height now matches a same-size Input. The trigger was inheriting `line-height: 2.0`, rendering the dropdown ~7px taller than text fields across every theme; it now pins `line-height: 1.5` to track the field height.
- Updated dependencies [4d5de2d]
  - @loworbitstudio/visor-theme-engine@0.13.0

## 1.3.3

### Patch Changes

- Updated dependencies [fe490fd]
- Updated dependencies [c7a06c2]
  - @loworbitstudio/visor-theme-engine@0.12.0

## 1.3.2

### Patch Changes

- Updated dependencies [ae3a711]
  - @loworbitstudio/visor-theme-engine@0.11.0

## 1.3.1

### Patch Changes

- Updated dependencies [0abb273]
  - @loworbitstudio/visor-theme-engine@0.10.0

## 1.3.0

### Minor Changes

- 4923865: VI-437 feat(sandbox): `visor sandbox init` accepts a `--from-html-prototype <path>` flag that imports a Phase 1.5 HTML prototype directory into the generated sandbox.

  The flag copies the prototype tree into the sandbox's `public/prototype/` directory and pairs each numerically-prefixed `screen-N-*.html` source file with the matching screen in the design-handoff manifest, in order. The generated `app/screens/[name]/page.tsx` swaps the operator-edit placeholder for an iframe that loads the paired HTML — so the sandbox boots with the real Phase 1.5 composition as the baseline, not a placeholder. `sandbox.json` records the source directory and the resolved screen-to-html map so downstream tooling can re-pull when the prototype changes.

  Unblocks the retro-fit pattern for pattern builds whose Phase 1.5 cleared before the sandbox CLI shipped (PL-1570, organization-management). Greenfield Phase 1.5 runs without an HTML prototype still hand-build sandbox compositions; the flag is opt-in.

- 17fd70e: VI-438 feat(sandbox): when `--from-html-prototype` is set, `visor sandbox init` now auto-discovers state-coverage screens — any `screen-N-*.html` files beyond the manifest's named-screen count are appended to the sandbox as `state-coverage` screens with predictable slugs derived from the filename suffix.

  Example: a prototype directory with `screen-1-list.html`, `screen-2-detail.html`, `screen-3-menus.html`, `screen-4-feedback.html`, `screen-5-edge-states.html` and a handoff that names two screens produces the two named routes plus `state-coverage-menus`, `state-coverage-feedback`, `state-coverage-edge-states`. Each state-coverage screen iframes its source HTML and is recorded in `sandbox.json` under `fromHtmlPrototype.stateCoverageScreens`, restoring per-state baseline coverage for the Phase 4 state-coverage diff gate. `ScreenEntry` gains an optional `kind: 'named' | 'state-coverage'` field that surfaces in the runtime `sandbox-manifest.ts` module so downstream tooling can filter by category.

- 560a929: VI-439 feat(sandbox): `visor sandbox init` now resolves brand themes from a private themes directory via `VISOR_THEMES_PRIVATE_PATH` env var, and accepts an explicit `--theme-file <path>` override.

  When the operator passes `--theme entr`, the CLI now walks a layered candidate list before falling back to the placeholder `globals.css`: `--theme-file <path>` wins if set, then `theme` interpreted as a direct path on disk, then `${VISOR_THEMES_PRIVATE_PATH}/themes/${theme}/theme.visor.yaml` when the env var is set (the canonical path for brand themes kept in `visor-themes-private`), then the existing `cwd/themes/${theme}.visor.yaml` and `cwd/custom-themes/${theme}.visor.yaml` fallback. If every candidate misses, the warning now lists the exact paths searched and prints the `npx visor theme apply` command the operator should run, instead of a generic "leaving placeholder" message that pointed at the wrong docs. Closes PL-1570 finding #3 — operators no longer have to run a second CLI invocation pointing at a private repo path after `init`.

- 149b6da: VI-441 feat(sandbox): `visor sandbox approve` now writes captures to `captures/pending/` by default and adds an `--approve` flag that promotes pending → approved after operator review.

  The capture flow becomes a three-state review loop — capture into pending (auto-diffed against any existing approved baseline), eyeball pending + diffs, promote with `--approve` once the captures look right. Approved captures are no longer overwritten on every run; the baseline only changes via a deliberate operator action.

  The legacy `--diff` flag becomes a deprecated no-op since the default capture already pixel-diffs against the approved baseline. Pending and diff directories are cleared at the start of each capture run so stale artifacts can't sneak into the review set.

  Fixes the auto-approve foot-gun from PL-1570 where first-run captures landed straight in `captures/approved/` (documentary chrome included) and required manual deletion to re-capture cleanly.

- 79cf443: VI-443 feat(sandbox): `visor sandbox init` now accepts `--strip-chrome` and `--strip-chrome-additional` to remove Phase 1.5 documentary chrome (state callouts, section headers, proto-nav, mint-styled annotation chips) from imported prototype HTML.

  Bare `--strip-chrome` enables stripping with a default selector list shipped by the CLI: `.state-callout`, `.state-section__header`, `.proto-nav`, `[data-documentary-chrome]`, and inline-styled mint chips matching `[style*="mint"]`. Pass `--strip-chrome "<selectors>"` (comma-separated) to REPLACE the defaults with a custom list, or `--strip-chrome-additional "<selectors>"` to MERGE extras with the chosen base. The stripper runs over each `.html` file copied into `public/prototype/` before the sandbox boots, so the resulting screen routes — and any Phase 4 captures — never render those labels. The resolved selector list is recorded in `sandbox.json` under `fromHtmlPrototype.stripChromeSelectors` for traceability. Closes PL-1570 post-mortem finding #7 (operators had been hand-rolling `strip-chrome.mjs` in each sandbox dir).

### Patch Changes

- d4326c6: VI-440 fix(sandbox): generated `next.config.ts` now bakes `turbopack: { root: __dirname }` so Next.js doesn't misdetect the workspace root in multi-lockfile setups.

  When `visor sandbox init` scaffolded `.lo/sandbox/{name}/` inside a parent repo that already had its own `package-lock.json`, Next.js 16.2.6 chose the parent repo as the turbopack root and broke `@/lib/...` module resolution — routes 500'd on first request. The generated config now anchors `turbopack.root` to the sandbox dir via `fileURLToPath(import.meta.url)`, matching the manual workaround from PL-1570 finding #4.

- d0b82fa: VI-442 fix(sandbox): the auto-generated `playwright.capture.mjs` now sets `deviceScaleFactor: 2` so retina captures look crisp on review.

  File size cost is roughly 4x but PNGs stay in the low-megabyte range. Pixel-diff is unaffected (compares per-pixel either way).

- 88f818f: VI-444 fix(sandbox): handoff entries declared "shipped" but missing from the Visor registry are now auto-reclassified as `compose-recipe` (consumer-side compositions of existing primitives) instead of being skipped with a warning.

  `visor sandbox init` now treats a Gate 3 miss on a `shipped` or `gap-inflight` entry as a signal that the handoff is describing a consumer-side composition. The entry's `status` is rewritten to `compose-recipe` and its `viTicket` is cleared before the scaffold runs, so both `sandbox.json` and `lib/sandbox-manifest.ts` surface the correct classification, no stub is generated, and `npx visor add` is not invoked for it. A softer informational warning (`'X' declared shipped in the handoff but absent from the registry — reclassified as compose-recipe`) is emitted in place of the prior skip warning. Mirrors PL-1570 finding #8.

- Updated dependencies [36b4b26]
  - @loworbitstudio/visor-theme-engine@0.9.0

## 1.2.1

### Patch Changes

- b542cb1: VI-436 fix(scripts): `visor-publish-smoke.mjs` now detects a stale local `dist/registry.json` and exits with a clear "rebuild first" message instead of reporting phantom content drift.

  The smoke compares a locally-built `dist/registry.json` to the registry inside the latest published npm tarball. When the local build was stale relative to source, every primitive whose source had changed since the last build registered as "content drift" and recently-added primitives registered as "missing in source" — eroding trust in the publish-gate signal exactly like a false negative would. Adds a freshness check that stats every source file referenced by the current registry plus the `registry/*.ts` definitions and the build-registry script itself; exits code 2 with the offending newer file's path when stale. Wires a new `--skip-staleness-check` flag for CI (which already builds immediately before invoking the smoke) and updates the `smoke:publish` npm script to chain `npm run build:registry -w packages/cli` so the happy path "just works" for operators.

## 1.2.0

### Minor Changes

- dda261b: VI-425 feat: `data-table` `density` prop — `compact` / `default` / `editorial` row padding.

  Adds an optional `density` prop to `data-table` (default `"default"`) that maps to a `data-density` attribute on the root and drives a `--dt-row-py` custom property the cells consume. `compact` = 8px, `default` = 12px (unchanged from previous behaviour — no visual regression for existing consumers), `editorial` = 20px (generous, each row reads as a card). Implementation only overrides cell `padding-top` / `padding-bottom` via a scoped `.root td` rule, leaving the existing `TableCell` shorthand to govern horizontal padding. Themes can override per-density values by targeting `[data-density="…"]` from their own selector. Driven by the `organization-management` pattern build (PL-1490 / PL-1498) where the editorial direction calls for more vertical breathing room than the default density allows.

- ad13ae2: VI-427 feat: layout primitives — `Box`, `Stack`, `Inline`, `Grid`, `Container`.

  Five token-driven layout primitives, each at `components/ui/{name}/`, available via `npx visor add box stack inline grid container`. Token-named props (`SpacingToken`, `SurfaceToken`, `RadiusToken`, `BorderToken`) are enforced by TypeScript so off-system values are compile errors. Responsive `{ base, sm, md, lg, xl }` maps are wired through per-breakpoint CSS variables. Stack defaults to `gap="md"`, Container defaults to `size="lg" padding="md"`. All primitives ref-forward and support `as` prop polymorphism, defaulting to `<div>`. Total bundle weight is 1.8 KB gzipped (target was &lt; 5 KB). 58 unit tests + 16 snapshot/token-coverage tests + 5 SSR tests; docs site has a new `components/layout` group with MDX pages and `PropsTable` API references.

- 612ed7e: VI-429 feat: `score-indicator` Visor primitive — compact circular ring for percentage / ratio metrics.

  Ships a new admin primitive installable via `npx visor add score-indicator` for health-score / uptime / engagement style metrics. Renders an SVG ring (track + indicator) with the value centered inside, an optional `/ N` denominator (trailing or below), and an auto-toned color mapping (`>=85%` success, `60-85%` info, `40-60%` warning, `<40%` destructive) that can be overridden with an explicit `tone`. Destructive and warning tones add a small phosphor icon overlay at the top-right of the ring as a non-color cue. Three sizes (24 / 36 / 56 px ring), `role="img"` with a default `"X out of Y"` aria-label, and theme integration via CSS custom properties so consumers can tune ring + value colors without forking.

  Codifies the inline custom HTML in the organization-management Phase 1.5 prototype as a first-class primitive. Adjacent primitives consulted: `stat-card`, `stat-hero`, `badge`, `progress` — none cover circular / ratio rendering. Replaces the inline HTML in admin dashboards built on Visor.

- ffd1e47: VI-430 feat: `prototype-review` Visor block — drop-in chrome for BL-193-style design-review prototypes.

  Ships a theme-agnostic block that renders the full review SPA: theme switcher, light/dark mode toggle, brand color picker, treatment tabs, viewport switcher, and a multi-viewport iframe grid. Zero hex literals in the CSS module and zero `theme ===` conditionals in the TSX — every surface, border, and focus ring references Visor semantic tokens. Implements a postMessage protocol (`{ type: "prototype-theme", themeClass, mode, brand }`) for cross-iframe theme/mode/brand propagation, with URL params (`?theme=…&mode=…&brand=…`) as the deep-link fallback. Exposes a `usePrototypeReview()` hook for advanced consumers; default consumers pass props. Block API: `ticketId`, `reviewLabel`, `statusPills`, `treatments[]`, `landing{}`, `viewports{}`, `brand{}`, `themes[]`, `footer{}`.

- a8a3525: VI-432 feat: `color-picker` Visor primitive — first-class OKLCH color picker installable via `npx visor add color-picker`.

  Ships a theme-agnostic OKLCH-based color picker that reuses the validated math from `@loworbitstudio/visor-theme-engine`. Two surfaces — `popover` and `inline` — both built on the same engine. Registered under the `form` category with a docs page (4 live previews), a locked design recipe + HiFi mockup under `design-prototypes/color-picker/`, and 33 passing tests including WCAG 2.1 AA axe coverage. The `isOutOfGamut` helper is kept as a stable seam for a future engine release that exposes unclamped linear RGB. Replaces the simple hex picker in the `prototype-review` block at the consumer's option (the simple picker stays as the sensible default; `ColorPicker` is a drop-in upgrade).

- 75c665a: VI-433 feat: `export-menu` Visor admin block — Export button + format-picker popover + scope toggles.

  New admin block installable via `npx visor add export-menu --block` that standardizes the Export affordance across every admin list. Composes a `<Button>` trigger (with `aria-haspopup="dialog"`) into a `<Popover>` containing a header, a format-picker `<RadioGroup>` (CSV / JSON / PDF baseline via `defaultExportFormats()`, or any custom set), an optional scope checkbox section (Include archived, Include suspended, …), and a Cancel/Export footer. Async-aware: when `onExport` returns a `Promise`, the submit button shows a spinner with `aria-busy`, both buttons disable, and the popover stays open until the promise resolves; on rejection, state clears and the popover stays open so the user can retry. Disabled formats render a Radix tooltip with the `disabledReason` on hover/focus. Enter inside the popover (on any non-button element) submits the selected format. Trigger variant is mappable to the Button's default/secondary/ghost via `triggerVariant`.

  Codifies the recurring "Export" pattern surfaced from the organization-management Phase 1.5 prototype audit (PL-1548) — previously every admin list (org list, members, invitations, roles, audit logs, …) reinvented this popover with subtly different formats and scope-toggle naming. Adjacent primitives consulted: `dropdown-menu`, `popover`, `quick-actions`, `command-dialog` — none cover format-picker + scope-toggle composition. Composes existing Visor primitives: `button`, `popover`, `radio-group`, `checkbox`, `label`, `tooltip`.

### Patch Changes

- 46bc6ba: VI-431 fix: `npx visor add` now installs all transitive peer dependencies of the added component.

  Fixes a silent partial-install bug where the CLI reported success after writing component files but skipped peer dependencies referenced by their imports (e.g. `@radix-ui/react-slot` for `button`, `class-variance-authority` for `input` and `textarea`), causing the consumer's next `next build` to fail with `Cannot find module`. Audits every React-target registry item against its source-file imports and adds a self-validating regression test (`auditRegistryDependencies`) that runs against the built `dist/registry.json` so future drift fails CI before reaching consumers. Treats `react` and `react-dom` as assumed peer deps per shadcn convention.

## 1.1.0

### Minor Changes

- cc3b501: VI-423 feat: `visor sandbox` subcommand — scaffolded Next.js app for in-vivo primitive iteration with gap stubs.

  A new `sandbox` subcommand group (`init`, `dev`, `approve`) bridges the gap between standalone-HTML prototypes and the production Visor scaffold in the `/lo-play pattern-build` pipeline. `visor sandbox init <name> --handoff <path> --theme <theme>` reads a Low Orbit design-handoff manifest, scaffolds a Next.js 16 app at `.lo/sandbox/<name>/`, runs `visor add` for every shipped primitive declared in the manifest, and generates visible dashed-border stub components for each declared gap primitive (`components/stubs/<name>.tsx`, each containing a `GAP: VI-<NNN>` marker).

  `visor sandbox dev --name <name>` boots the dev server on an auto-allocated port (port 3000 is reserved per the Low Orbit convention; the allocator probes from port 4060 upward). The scaffolded app exposes one route per primitive (`/primitives/<name>`), one per screen declared in the recipe (`/screens/<name>`), plus an index at `/` linking to all of them.

  `visor sandbox approve --name <name>` shells out to a sandbox-local Playwright install and captures full-page screenshots of every route into `captures/approved/`. `--diff` pixel-diffs the new capture against the approved baseline and writes only changed routes to `captures/diffs/<route>.diff.png`, so operator iterations stay traceable.

  The CLI itself does not bundle Playwright — the sandbox scaffold declares `@playwright/test`, `pixelmatch`, and `pngjs` in its own devDependencies, keeping the published `@loworbitstudio/visor` package light. Unknown primitives in the handoff (declared shipped but missing from the registry) are skipped with a warning rather than aborting the scaffold.

- 0342b87: VI-424 feat: `avatar-stack` block — overlapping avatars with `+N more` overflow indicator.

  A new `data-display` block composes the existing `Avatar`, `AvatarImage`, and `AvatarFallback` primitives into an overlapping cluster — no new primitive, no new tokens, no new ARIA pattern. `npx visor add --block avatar-stack` auto-pulls the `avatar` primitive. Each avatar carries an outward ring (`box-shadow` against `--surface-default`) so the stack reads cleanly against any tone; `Avatar`'s `overflow: hidden` makes outward projection the safe choice. Avatars after the first overlap by `calc(-1 * var(--spacing-2))` with `isolation: isolate` on the root keeping the stacking context contained. The `+N more` indicator is itself an `Avatar` with a `+N` fallback so it inherits size and ring. `total` may exceed `avatars.length` to support server-truncated data — the block computes `overflow = total - visible.length`. `role="img"` plus a `label`-overridable `aria-label` (defaulting to `` `${total} members` ``) announces the cluster as a single image rather than each fallback character.

- 176f6c4: VI-428 feat: `profile-menu` block — sidebar-footer profile menu with composable items and `AdminShell` footer-slot integration.

  A new `admin` block composes the existing `Avatar`, `AvatarImage`, `AvatarFallback`, and `DropdownMenu*` primitives into a Mac-style profile menu — no new primitive, no new tokens. `npx visor add --block profile-menu` auto-pulls the `avatar` and `dropdown-menu` primitives. The trigger renders an avatar + optional status dot, name, optional context line (e.g. `ENTR · Owner`), and an end-aligned `CaretUpDownIcon`; the menu opens upward by default (`side="top"`) so it sits cleanly above a bottom-anchored sidebar footer. Items are a composable `ProfileMenuItem[]` array — `{ type: "item" }` with optional `icon`, `shortcut`, `badge`, and `variant: "default" | "destructive"`; `{ type: "separator" }`; and `{ type: "label" }` — letting consumers splice, replace, or extend without forking. `defaultProfileMenuItems(user, opts)` exports the Low Orbit baseline (Account / Notifications / Appearance / Keyboard shortcuts / Help & docs / separator / destructive Sign out with `⌘⇧Q`), and `opts.notificationCount` populates the badge on the Notifications item. `enableGlobalShortcuts` is opt-in: when true, a window-level `⌘⇧Q` / `Ctrl+⇧+Q` keydown handler calls `onSignOut`. `AdminShell` already exposes `sidebarFooter` — no shell modifications are required; the block drops straight into that slot. Status dots carry per-state `aria-label`s (`"Online"`, `"Away"`, `"Busy"`, `"Offline"`) and the trigger's accessible name combines name + context so the affordance still announces correctly when text is truncated.

### Patch Changes

- 7c35718: VI-422 feat: `theme sync` continues past broken themes and summarizes failures at the end.

  Previously, `visor theme sync` aborted on the first per-theme failure (e.g. a font-coverage error in one private theme), blocking every healthy theme from syncing. Now each theme is processed in isolation: failures are collected, every healthy theme syncs, and a structured summary names the failed themes at the end. Exit code is non-zero iff any theme failed. The D6 contract is preserved — when every theme fails, the sync bails before the write phase so pre-existing CSS is never wiped.

  JSON envelope adds a `failures: Array<{filePath, error}>` field when per-theme failures occur. The legacy `errors: string[]` field is removed; consumers should switch to `failures`. All-healthy runs are unchanged.

- Updated dependencies [8bd7a00]
- Updated dependencies [98d6a9b]
  - @loworbitstudio/visor-theme-engine@0.8.1

## 1.0.0

### Major Changes

- dd096c9: VI-399 BREAKING: `StatCard` `trend` slot defaults to footer position.

  `<StatCard trend={…}>` now renders the trend as a direct child of the card root (after value/delta, before footer), full card width — NOT inside the header. The previous header-position layout, which collapsed thin Progress bars and competed with the label for header space, is opt-in via `trendPosition="header"`.

  **Migration:** consumers wanting the prior layout pass `trendPosition="header"`. Consumers not using `trend` are byte-for-byte unchanged. New `data-trend-position={position}` attribute on the wrapper for CSS targeting; new `--stat-card-trend-padding-top` hook (default `var(--spacing-3)`) for tuning the gap above the trend.

  This is the BIG default change — it visually shifts every existing StatCard consumer that uses the `trend` slot. Pairs with VI-398's hero-scale default change.

- f827fcc: VI-404 BREAKING: `AdminListPage` `footerStatus` now renders as a sibling of the table section, not a child.

  The `footerStatus` slot moves from inside `<section data-slot="admin-list-page-table">` to a top-level child of the block root. This makes the footer float below the table card on the page background — matching the editorial admin baseline.

  **Migration:** consumers targeting `[data-slot="admin-list-page-footer-status"]` directly keep working. Consumers using descendant selectors of the form `[data-slot="admin-list-page-table"] [data-slot="admin-list-page-footer-status"]` will silently stop matching — drop the `admin-list-page-table` ancestor.

  Pairs with VI-405 (CSS hooks for the freshly-extracted footer node).

### Minor Changes

- 154ecb7: VI-303 feat: `PageHeader` exposes `titleSize` and `titleFamily` props for marquee-scale title typography.

  Editorial admin surfaces hero a single page title at a much larger scale than the existing `size: "sm" | "md" | "lg"` axis allows (e.g., 56px display-font "Tonight"). `size` conflated three axes (gap rhythm, title size, description size); adding an `xl` variant would compound the conflation. This ticket follows the VI-288 `StatCard.valueAs` precedent and splits title typography off as its own orthogonal axis.

  **New props (both optional, additive — no breaking changes):**

  - `titleSize?: "default" | "marquee" | string` — Token presets map to `data-title-size` on the title slot. Any other string is forwarded as a raw CSS length on an inline `--page-header-title-size` declaration and rendered via the marquee rule.
  - `titleFamily?: "heading" | "display" | string` — Token presets map to `data-title-family`. `"display"` resolves to `var(--font-display, var(--font-family-heading, inherit))` so themes without a display font degrade to the heading family.

  **New CSS custom properties on `.base` (override hooks for themes):**

  - `--page-header-title-size` — defaults to `3.5rem`. Used by `titleSize="marquee"`.
  - `--page-header-title-family` — defaults to `var(--font-display, var(--font-family-heading, inherit))`. Used by `titleFamily="display"`.

  When both props are omitted no `data-title-*` attributes are added and the rendered markup is byte-for-byte identical to the previous output. The `size` variant rules continue to drive the default sizing cascade.

- 927de52: VI-304 feat: add `ChromeButton` — 28px topbar/chrome button primitive.

  Admin topbars across r3 (dashboard + events), ENTR admin, Mission Control, and Studio CRM all repeat the same compact button + inline `Kbd` hint pattern. Visor's `Button` is sized for body content (40px / 36px / 32px) and lacks the `Kbd` slot, so every admin shell either reaches for `Button size="sm"` (wrong density) or rebuilds the row inline.

  `ChromeButton` makes the chrome-scale pattern first-class:

  - 28px height, compact paddings, theme-portable (binds to Visor tokens — no hardcoded colors)
  - Optional leading icon slot (`data-slot="chrome-button-icon"`)
  - Optional trailing `keys: string[]` slot rendered as `<Kbd keys={keys} size="sm" />` (`data-slot="chrome-button-kbd"`)
  - Two variants: `default` (muted interactive surface) and `primary` (accent surface)
  - All standard `<button>` HTML attributes pass through; `aria-label` supported for icon-only usage

  Net-new primitive — zero risk to existing components. Install via `npx visor add chrome-button`.

- 2854a9b: VI-379 feat: add `Sparkline` primitive — decorative inline SVG mini-trend chart.

  New `components/ui/sparkline/` primitive for the stat-card trend slot and dense data contexts. Renders a single SVG polyline from a numeric series with zero dependencies (no Recharts, no charting library). Default dimensions 96×22, stroke from `var(--accent-primary)` for theme portability. Returns `null` when `values.length < 2`.

  Props: `values: number[]` (required, min 2), `width` (default 96), `height` (default 22), `color` (default `var(--accent-primary)`), `strokeWidth` (default 1.5). Decorative (`aria-hidden="true"`) by default; pass `aria-label` to promote to a labeled image.

  Registered in `registry/registry-ui.ts` so `npx visor add sparkline` resolves. Docs proxy + MDX page added under `data-display`.

- 5776fb8: VI-381 feat: add `SectionHeader` primitive — compact section-divider with uppercase title and optional right-aligned meta.

  New `components/ui/section-header/` primitive that fills the gap between `PageHeader` (page-level hero) and `Heading` (in-content h2/h3). 36px row with `--surface-subtle` background, 11px uppercase title at 0.14em letter-spacing, optional 13px tabular-num meta slot — sized for stacking 3-8 sections inside a page body.

  Props: `title: React.ReactNode` (required), `meta?: React.ReactNode` (optional, right-aligned), `as?: "header" | "div" | "section"` (default `"header"`). Title renders as `<span>` so the primitive intentionally adds no heading semantics — wrap your own heading element in the title slot if you need a real h2/h3. Root carries `data-slot="section-header"`; sub-slots `section-header-title` and `section-header-meta`.

  Registered in `registry/registry-ui.ts` so `npx visor add section-header` resolves. Docs proxy + MDX page added under `navigation`. Tokens used: `--surface-subtle`, `--text-tertiary`, `--font-size-xs`, `--font-size-sm`, `--font-weight-medium`, `--spacing-3`, `--spacing-4` — fully theme-portable.

- cb6e0cc: VI-383 feat: extend `Progress` with `animate` flag and `size="thin"` variant.

  `Progress` now accepts two additive optional props:

  - `animate?: boolean` (default `true`) — when `false`, the indicator drops its CSS transition for instant paint. Use for static admin chrome where the bar mounts at its final value.
  - `size?: "default" | "thin"` (default `"default"`) — `"thin"` renders a 4px-tall capacity bar styled with `--surface-interactive-active`, intended for KPI strips and time-until indicators inside admin chrome.

  Existing consumers render byte-for-byte identically: no `data-*` attributes are emitted when both props are omitted, and the existing 12px animated track remains the default. The thin variant is the same primitive — not a fork — opted into at the call site with `<Progress value={…} size="thin" animate={false} aria-label="…" />`.

- 2e665bf: VI-386 feat: add `CommandDialog` block — drop-in ⌘K palette composing the `command` + `dialog` primitives.

  New `blocks/command-dialog/` block that ports the r3 admin-ui palette visual contract onto Visor tokens. Composes existing primitives (`Command`, `CommandInput`, `CommandList`, `CommandGroup`, `CommandItem`, `CommandEmpty`, `Dialog`, `DialogContent`, `DialogTitle`, `Kbd`) — does not fork any of them — and exposes named slots for the parts every admin shell re-implements by hand: scope chip, group heading with optional count, item meta, item Kbd shortcut, footer hint row, and result count.

  Props: `open` + `onOpenChange` (controlled), `placeholder?`, `scope?` (string → "in {scope}" or full ReactNode), `groups: CommandDialogGroup[]`, `footerHints?: CommandDialogFooterHint[]`, `resultCount?` (derived from groups when omitted), `hideResultCount?`, `enableShortcut?` (default `true`; binds ⌘K / Ctrl+K to toggle open, cleans up on unmount), `className?` (forwarded to `DialogContent`).

  Data slots on every meaningful node: `command-dialog`, `command-dialog-input-row`, `command-dialog-scope-chip`, `command-dialog-scope-label`, `command-dialog-group-heading`, `command-dialog-item-icon`, `command-dialog-item-label`, `command-dialog-item-meta`, `command-dialog-item-kbd`, `command-dialog-footer`, `command-dialog-footer-hints`, `command-dialog-footer-hint`, `command-dialog-result-count`.

  Hit-highlighting is pass-through — callers wrap matched substrings in `<span data-hit>` inside item labels and the block's CSS paints them with the accent token. No auto-highlighting; consumers wire their own search.

  Registered in `registry/registry-blocks.ts` so `npx visor add block command-dialog` resolves. Docs proxy + demo added under `packages/docs/components/blocks/`.

- fff18e1: Add `customFooter` slot to `admin-settings-page` block, letting consumers replace the default footer entirely.
- d02ab62: VI-398 feat: stat-card `hero` variant defaults to 56px (editorial admin density).

  Adds `--stat-card-value-size-hero` (default `var(--font-size-6xl, 3.5rem)`) as a separate hook from `--stat-card-value-size`. `.value[data-value-as="hero"]` reads through the new hook with the previous size as a chained fallback. Default `valueAs="hero"` cards now render at 56px instead of ~30px — matches the editorial admin baseline (admin-v7-r3). Consumers binding either custom property override the new default; non-hero variants are byte-for-byte unchanged.

- 480aded: VI-400 feat: Sparkline gains a `fluid` prop that drops the SVG `width` attribute so the chart fills its container.

  When `fluid={true}`, the rendered `<svg>` omits its `width` attribute (the `viewBox` preserves the aspect ratio), keeps the `height` attribute, and applies a `.svgFluid` class that forces `width: 100%; height: auto; display: block;` via CSS. When `fluid={false}` (default), the component is byte-for-byte unchanged — 96px × 22px SVG. Cleans up the common consumer pattern of forcing `width: 100%` via CSS overrides.

- 74874db: VI-401 feat: `admin-settings-page` exposes `--admin-settings-page-nav-width` so consumers can pin the left-rail width without forking the block CSS.

  `.withLeftNav .body`'s `grid-template-columns` now reads through `var(--admin-settings-page-nav-width, minmax(12rem, 16rem))`. Default preserves the current responsive rail (clamped between `12rem` and `16rem`). Consumers can override per-instance with any valid `<grid-track-size>` value (e.g. `220px`, `15rem`).

- dadfd94: VI-402 feat: `AdminSettingsSection` gains `eyebrow`, `titleSize`, and `titleFamily` props for editorial section headers.

  Sections can now render an uppercase eyebrow label (e.g. "ACCOUNT · PROFILE") above the title, plus tune the title scale (`"default" | "lg" | "xl" | "marquee"`) and font family (`"body" | "marquee"`). Mirrors PageHeader's existing API (VI-303). Sections without the new props are byte-for-byte unchanged.

- 524dc5c: VI-403 feat: `admin-settings-page` sideNav now stretches to fill its grid track via an inner-sticky-stretch pattern.

  Previously `.sideNav` was `position: sticky; align-self: start;` which collapsed the rail to content height — so the rail's surface didn't extend to the bottom of the viewport. The block now wraps the sideNav children in a `data-slot="admin-settings-page-side-nav-sticky"` inner div that carries the sticky positioning, while the outer `.sideNav` becomes a stretching grid track. Net: rail surface visible to the bottom of the body; scroll-anchor sticky behavior preserved.

  Behavior change: consumers that relied on the rail collapsing to content height need to opt back in via CSS overrides. New `data-slot` hook is additive.

- 8ebf584: VI-405 feat: `admin-list-page` exposes CSS hooks for table card boundary + footer styling.

  Five new CSS custom properties make the table card + footer pill independently themable without forking the block CSS:

  - `--admin-list-page-table-bg` (default `transparent`)
  - `--admin-list-page-table-radius` (default `0`)
  - `--admin-list-page-footer-bg` (default `transparent`)
  - `--admin-list-page-footer-radius` (default `0`)
  - `--admin-list-page-footer-padding` (default current `var(--spacing-3, 0.75rem) 0`)
  - `--admin-list-page-footer-border-top` (default current `1px solid var(--border-subtle, …)`)

  All defaults preserve current behavior. Pairs with VI-404 (which moved the footer to a sibling of the table section) — consumers wanting the standalone-pill treatment can now compose these hooks instead of overriding via `:global` selectors.

- c1e5759: VI-407 feat: Checkbox primitive gains a 6-hook token contract for theme-portable styling.

  Borderless themes (those that zero `--border-default`) lost the Checkbox hairline. The primitive now exposes a full state-machine surface that falls back through existing semantic tokens — byte-for-byte unchanged for themes that don't bind any of the new hooks:

  - `--checkbox-border` / `--checkbox-bg` — unchecked
  - `--checkbox-border-hover` / `--checkbox-bg-hover` — hover (unchecked)
  - `--checkbox-border-checked` / `--checkbox-bg-checked` — checked + indeterminate

  A new `.root[data-state="indeterminate"]` rule mirrors `[data-state="checked"]` so the partial-selection state tracks the checked treatment via the same hooks. Themes that need a different look (e.g. ENTR's borderless-but-visible mint chip) can now override on `body.<theme>` with a 6-line token rebind instead of forking the component CSS.

- 16e082b: VI-408 fix: Badge variants degrade gracefully when semantic tokens are unbound.

  Variant CSS used hardcoded light-mode hex fallbacks (e.g. `background-color: var(--surface-info-subtle, #f0f9ff)`). When a theme bound success/warning but not info/secondary/destructive, Badges rendered in bright light-mode against a dark surface.

  This change replaces every hardcoded light-mode fallback with `currentColor` / `transparent` / chained semantic fallbacks (e.g. `var(--surface-X-subtle, transparent)`, `var(--text-X, currentColor)`). When a theme is missing a token, the Badge degrades to a transparent/outline-style appearance rather than a bright chip — a less-broken failure mode that surfaces theme gaps without polluting the UI.

  **Visual regression possible** for any theme that relied on the light-mode fallback being visible. The fix is to bind the missing semantic tokens in your theme (theme-best-practice has always been to bind the full semantic contract; this change just makes the failure mode less catastrophic).

### Patch Changes

- 3b2622c: VI-393 docs: add `admin-shell` editorial-density showcase.

  Adds a new docs page at `/docs/blocks/admin-shell-showcase` that composes
  `AdminShell` in the admin-v7-r3 pattern — `WorkspaceSwitcher` in the `logo`
  slot, a `ChromeButton` cluster in `topbarEnd`, eyebrow-grouped nav, and a
  sidebar footer pairing `Avatar` with a trailing `Kbd` shortcut hint.

  Verification harness — no source changes to `admin-shell`. The showcase
  proves `AdminShell`'s public API already supports the full r3 editorial-density
  composition. The block's `admin-shell.visor.yaml` now carries a `preview_url`
  pointing at the showcase so the registry surfaces it.

- b9112eb: VI-397 fix: chrome-button `primary` variant falls back to `--accent-primary` before the bare hex.

  `.variantPrimary` background, color, and `:hover` background now read through a documented fallback chain:

  - `background-color: var(--interactive-primary-bg, var(--accent-primary, #111827))`
  - `color: var(--interactive-primary-text, var(--text-inverse, #f9fafb))`
  - `:hover background: var(--interactive-primary-bg-hover, color-mix(in srgb, var(--accent-primary, #111827) 85%, white))`

  Themes that bind only `--accent-primary` (not the full `--interactive-primary-*` set) now correctly inherit the brand accent on primary chrome-buttons instead of falling through to a hardcoded `#111827`. Byte-for-byte unchanged for themes that bind `--interactive-primary-bg` explicitly.

- 6b760c2: VI-406 fix: `data-table` group rows are non-hoverable by default.

  Group rows (`data-slot="data-table-group-row"`) are visual separators, not interactive — but the underlying `table` primitive's `tr.row:hover` rule was leaking onto them. This change does two things in coordination:

  - `components/ui/data-table/data-table.module.css` — `.groupRow` explicitly sets `background-color: transparent; cursor: default;` and overrides `:hover` to the same.
  - `components/ui/table/table.module.css` — `tr.row:hover` narrows to `tr.row:not([data-slot="data-table-group-row"]):hover` so the rule no longer applies to group rows.

  Data-row hover is byte-for-byte unchanged. Consumers no longer need `!important` overrides to suppress hover on group rows.

- abd602c: VI-409 fix: StatusBadge `scheduled` tone maps to `neutral` (was `info`).

  `STATUS_COLOR_GROUP["scheduled"]` flipped from `"info"` to `"neutral"` so the default `scheduled` rendering groups visually with `draft` under a muted treatment, matching the editorial admin baseline (admin-v7-r3). Previously rendered as a blue `info` pill, which conflicted with the typical event-status grouping where `live` is the active/colored signal and `scheduled` / `draft` are quieter.

  Consumers passing `tone="info"` explicitly to StatusBadge are unaffected. Only the default mapping for the literal string `"scheduled"` changes.

## 0.10.2

### Patch Changes

- dc9a96d: VI-368: add `--scope-prefix` option to the nextjs theme adapter.

  `visor theme apply --adapter nextjs` now accepts an optional `--scope-prefix <selector>` flag that wraps all generated CSS under the supplied selector instead of `:root`. This enables the body-class repaint pattern that `/lo-prototype-to-visor` Phase 3 prescribes, where multiple themes coexist on a page and swap via a body class (e.g. `body.blacklight-theme`).

  **Behavior when `--scope-prefix 'body.blacklight-theme'` is set:**

  - Primitives + light tokens emit under `body.blacklight-theme { ... }` instead of `:root { ... }`.
  - The manual-toggle dark block scopes to the composed selectors `body.blacklight-theme.dark`, `body.blacklight-theme.theme-dark`, `body.blacklight-theme[data-theme="dark"]` — matching the body-class + `html.dark` dual-toggle pattern used by R2's `body.entr-theme` / `body.blackout-theme`.
  - The `@media (prefers-color-scheme: dark)` block composes the prefix with the existing `:not(.light)` guards: `body.blacklight-theme:not(.light):not(.theme-light):not([data-theme="light"])`.

  **Backward compatible.** When `--scope-prefix` is omitted, output is unchanged (`:root` selectors), so existing setups continue to work without modification.

  New programmatic option `NextJSAdapterOptions.scopePrefix?: string` on `nextjsAdapter()` for callers using the adapter directly. The same prefix is threaded through `generatePrimitivesCss`, `generateLightCss`, and `generateDarkCss` via an optional `options.scopePrefix` parameter on each.

- 23bc1b1: VI-369 fix: `visor --version` now reads from the CLI's own `package.json` instead of a hardcoded string.

  The CLI entrypoint was passing a stale literal (`"0.3.0"`) to commander's `.version()`. Replaced with a runtime read of `packages/cli/package.json` via the existing ESM `fileURLToPath(import.meta.url)` + `readFileSync` pattern used elsewhere in the CLI. Added a regression test that builds the dist binary, execs `--version`, and asserts the output matches the `version` field in `package.json` — so any future drift between hardcoded and published version is caught in CI.

- Updated dependencies [dc9a96d]
- Updated dependencies [9fac26a]
  - @loworbitstudio/visor-theme-engine@0.8.0

## 0.10.1

### Patch Changes

- 70ad01f: VI-367: make mono slot @font-face loading discoverable + non-trapping.

  Closes the trap surfaced post-BO-35 where a downstream theme pinned to `@loworbitstudio/visor-theme-engine@^0.4.x` could only express `typography.mono: { family }` (the only thing 0.4 allowed), yet failed the 0.6.0 `validate-coverage` check because the mono family had no matching `@font-face`. The fix the error message pointed to — adding `source`/`org` to the mono slot — was not expressible on the consumer's pinned engine version.

  **Mono slot inherits source/org from a matching slot.** When `typography.mono.family` matches `typography.heading.family`, `typography.display.family`, or `typography.body.family` (case-insensitive) AND `typography.mono.source` is unset AND the matching slot has `source` set, mono now inherits `source`/`org` from the covering slot. Match precedence: heading → display → body. Themes that explicitly set `typography.mono.source` keep full control — inheritance only kicks in when mono's `source` is absent.

  This mirrors the existing weight-merging behavior in the font pipeline when body/display family matches heading and covers the common "mono uses the same font as body" case (e.g. Blacklight's `PP Model Mono` in both slots) without forcing every theme to repeat `source`/`org` on the mono slot.

  **Coverage error message names the version requirement.** When `validate-coverage` fails on `--font-mono`, the error now explicitly names the engine and CLI version requirement: mono-slot `source`/`org` loading requires `@loworbitstudio/visor-theme-engine ≥ 0.5.0` AND `@loworbitstudio/visor ≥ 0.10.0`. Bumping just the engine is silently insufficient because the visor CLI transitively pins its own engine copy (CLI 0.10 → engine ^0.6.0), so consumers must bump both packages together. Non-mono slots keep the shorter message.

  New export: `formatFontCoverageError(filename, declaredAt, family)` from `@loworbitstudio/visor-theme-engine`. The CLI and the docs `generate-private-themes.mjs` script use it so the version-requirement note surfaces consistently from both call sites.

  **Consumer migration — themes pinned to engine 0.4.x with a custom mono font:**

  1. Bump **both** `@loworbitstudio/visor` to `≥0.10` (CLI with engine ^0.6 pin) and `@loworbitstudio/visor-theme-engine` to `≥0.6` together.
  2. If your mono slot's family already matches another slot (heading/display/body) that has `source`/`org` set, no `.visor.yaml` change is required — the engine will inherit.
  3. Otherwise, add `source` (and `org` for `visor-fonts`) to the mono slot directly:

  ```yaml
  typography:
    mono:
      family: PP Model Mono
      weight: 400
      source: visor-fonts # or google-fonts, fontshare, local
      org: low-orbit-studio # required for visor-fonts only
  ```

  No `.visor.yaml` schema changes; no breaking behavior for themes that already pass `validate-coverage`.

- b815050: VI-370 fix: derive Typography specimen "Heading & Body" card from the heading slot, not the body slot.

  `deriveFontFamiliesFromTypography` in `blocks/design-system-specimen/specimen-data.ts` was reading `manifest.body` first when picking the slot that drives the `--font-heading` row. That precedence predates VI-355, when the docs adapter hard-aliased `--font-heading` to `var(--font-sans)`. VI-355 made the engine resolve `--font-heading` from the heading slot directly, but this derivation was never updated.

  Net effect: the Typography card has been silently labeling the heading row with `body.family` and `body.weights` ever since — even though the actual rendered CSS was correct. Most visible on themes that pair a display-style heading family with a different body family (e.g. Blacklight's heading=PP Model Plastic / body=PP Model Mono showed "PP Model Mono" on the heading card).

  Swap to heading-first (`heading ?? display ?? body`). Mono-row precedence is unchanged. Two test cases in `font-families-derivation.test.tsx` updated to assert the new behavior. Stock themes (no `weights:` in YAML) fall through to defaults unchanged.

- Updated dependencies [70ad01f]
  - @loworbitstudio/visor-theme-engine@0.7.0

## 0.10.0

### Minor Changes

- 3ca0731: VI-356 feat: derive Typography Font Families specimen weight rows from the active theme's manifest instead of a hardcoded `[400, 500, 600, 700]` / `[400, 500, 700]` grid.

  The docs-site `PRIVATE_THEMES` manifest now carries each theme's actual loaded weights per typography slot (extracted at build time from `.visor.yaml` by a new `extract-typography-slots.mjs` helper). `DesignSystemSpecimen` accepts an optional `themeManifest` prop and a `fontFamilies` prop derived from it; an internal `useActiveThemeSlug` hook listens for `visor-theme-change` body-class transitions and re-renders rows when the active theme switches. Themes without `typography` declared in their manifest entry fall back to the legacy hardcoded defaults — no breaking changes for existing consumers.

  Affects: any consumer of `blocks/design-system-specimen` that wants per-theme weight rows. Stock themes (e.g., `neutral`) keep the legacy defaults. Themes that load `[300, 400, 500, 700, 800]` (e.g., Blacklight) now render five rows per family; themes that load only two weights render two.

- 167860f: VI-358 fix: route Satoshi (and Monaspace Neon for Space) through the visor-fonts CDN for stock themes that were shipping `--font-*` overrides without matching `@font-face` blocks. Adds a build-time `validateFontCoverage` validator that catches future drift.

  Stock themes Blackout, Borderless, and Space declared `--font-*: Satoshi` (and Space also `--font-mono: Monaspace Neon`) with no matching `@font-face` because neither font is in the Google Fonts catalog, so the resolver fell through to `source: local` which emits a commented-out placeholder instead of a real `@font-face`. On any machine without Satoshi installed locally — i.e. every visitor to visor.design who isn't the operator — the browser silently fell back to system-ui.

  The `.visor.yaml` files now carry `source: visor-fonts` + `org: low-orbit-studio` annotations on the affected slots, so the engine emits real `@font-face` URLs pointing at `fonts.visor.design`. The schema and resolver were extended so `typography.mono` accepts the same `weight | weights | source | org` fields as the other slots; previously only `family` was allowed, which forced custom mono fonts into the same broken fall-through path.

  New `validateFontCoverage(css)` in `@loworbitstudio/visor-theme-engine` scans emitted CSS and errors when any `--font-*` declaration names a custom family with no matching `@font-face` (or Google Fonts `@import`). Wired into `visor theme sync` and `generate-private-themes.mjs` so any new theme that drifts back into the broken state fails the build immediately.

  Operator follow-up (out of this changeset):

  - Upload Satoshi (Regular/Bold) and Monaspace Neon (Regular) to R2 under `low-orbit-studio/{satoshi,monaspace-neon}/` via `npm run fonts:add`. Until then the new `@font-face` URLs return 404 and browsers still fall back — but the structural fix is correct and the validator passes.
  - Satoshi license check for public CDN distribution.

### Patch Changes

- cb3c72e: VI-359 feat: add `fontshare` source type for typography slots, and migrate Blackout, Borderless, and Space (heading + body) to it. Resolves the license blocker on the VI-358 follow-up: Indian Type Foundry's Fontshare EULA (the license shipped with Satoshi) forbids public CDN re-hosting in §02, so the visor-fonts CDN path was not a viable distribution channel for Satoshi. Fontshare's own hosted API is the licensor-controlled channel and is explicitly permitted by the EULA.

  The new `source: fontshare` (no `org:` required) emits `@import url("https://api.fontshare.com/v2/css?f[]=<slug>@<weights>&display=swap")` at the top of the theme's CSS — Fontshare's response ships the real `@font-face` blocks, so the engine doesn't need to fabricate them. The `validateFontCoverage` validator was extended to recognize Fontshare `@import` URLs (alongside Google Fonts `@import`) as legitimate font-face coverage, mapping the lowercase-hyphenated slug back to the title-cased CSS family.

  Behavior is additive: themes still on `source: visor-fonts` (e.g. Space's Monaspace Neon) are unchanged; the new source type is opt-in per slot. Per-theme `@font-face` aliasing (VI-354) is not applied to fontshare sources because all themes sharing a family share Fontshare's hosted `@font-face` blocks — the browser dedupes by URL and the weights union naturally across themes.

  Wisdom captured at `docs/wisdom/W026-satoshi-license-forbids-public-cdn.md` for the license reading and the generalizable rule: read the EULA before adding a font to a CDN namespace under `npm run fonts:add`.

  Operator follow-up:

  - Companion PR in `visor-themes-private` migrates Strata's Satoshi slots from `source: visor-fonts` to `source: fontshare`.
  - Monaspace Neon (OFL-licensed) remains a candidate for the visor-fonts CDN; the upload (and any cross-machine smoke retest) is independent of this change.

- Updated dependencies [74627cc]
- Updated dependencies [821c491]
- Updated dependencies [167860f]
- Updated dependencies [cb3c72e]
  - @loworbitstudio/visor-theme-engine@0.6.0

## 0.9.1

### Patch Changes

- Updated dependencies [e61b904]
  - @loworbitstudio/visor-theme-engine@0.5.0

## 0.9.0

### Minor Changes

- 177728b: VI-349 — Round-1 retrofit fixes for marketing-grade consumers.

  **Marquee** — Default `.item`/`.separator` line-height bumped from tight to normal so descenders (`g`, `y`, `p`, `q`, `j`) clear the band's overflow boundary at marketing-display sizes. Default `durationSec` bumped from 25 to 40 for a calmer scroll at display scale.

  **StationSpectrum** — Dropped the `.station:last-child` flex-end override that made dot 05 read as misaligned with 01–04. All dots now align flex-start within equal-width columns; the rail's right offset is computed from `--station-count` so the line terminates exactly at the last dot center for any `N` (verified at 3, 5, 7).

  **BentoTile (BREAKING)** — New `layout` prop with default `"stacked"`: media renders on top with its own aspect ratio, body is a sibling block below. `layout="overlay"` retains the previous body-over-media behavior. Consumers depending on the old default must pass `layout="overlay"` explicitly. Exposes `data-layout` for consumer styling hooks.

  **NameRoster** — Exposes 14 `--roster-*` CSS custom properties on `.roster` covering item typography (size, weight, letter-spacing, line-height), colors (default, hover, highlighted), dot (size, color, hover, highlighted, glow), and hover transform. Defaults resolve to the current visual output. The hardcoded `filter: brightness()` hover effect is replaced by `--roster-dot-color-hover`; consumers wanting a brightness shift use `color-mix()` against the token.

### Patch Changes

- 0a10689: Add CI changeset gate: PRs that touch shipping-package source now require a `.changeset/*.md` entry or the merge is blocked. Includes `[skip-changeset]` title token and `skip-changeset` label opt-out for legitimate exemptions. Updates CONTRIBUTING.md with changeset workflow docs.
- Updated dependencies [c621d04]
- Updated dependencies [8f444af]
- Updated dependencies [1b5c01a]
  - @loworbitstudio/visor-theme-engine@0.4.2

## 0.8.0

### Minor Changes

- Add `visor check design <path>` — deterministic static analysis for Borealis design anti-patterns. No LLM required. Scans `.tsx`, `.jsx`, `.ts`, `.js`, `.css`, and `.module.css` files for 16 rules across two severity tiers.

  **Error rules (Borealis non-negotiables):**

  - `tier-1-token-direct-usage` — flags direct use of `--primitive-*` / `--raw-*` / `--palette-*` tokens in component code
  - `hardcoded-hex` — catches raw hex color literals that bypass the token system
  - `hardcoded-px` — catches hardcoded pixel values in spacing/sizing properties
  - `missing-dark-mode-block` — CSS files must include a dark mode block (`@media (prefers-color-scheme: dark)` or `[data-theme="dark"]`)
  - `missing-hover-transition` — CSS with `:hover` must include a `transition` property
  - `div-as-input` — catches `<div onClick>` without `role=` (div-as-button anti-pattern)
  - `setstate-hover` — catches `useState` used to track hover state instead of CSS `:hover`
  - `missing-aria-pressed` — toggle buttons with active/selected state must have `aria-pressed`

  **Warn rules (general anti-patterns):**

  - `banned-fonts` — Inter, Roboto, Arial, system-ui are not Borealis fonts
  - `purple-gradient-on-white` — generic SaaS gradient cliché
  - `pure-black-untinted` — `#000` / `black` without tinting
  - `bounce-easing` — overshoot cubic-bezier / bounce keywords in transitions
  - `sub-44px-touch-target` — interactive elements below 44px minimum
  - `line-length-over-75ch` — text containers exceeding 75ch max-width
  - `gradient-text` — `background-clip: text` gradient text patterns
  - `excessive-card-nesting` — Card/Panel components nested 3+ levels deep

  **Output modes:** `--format json` (default for programmatic consumers) and `--format human` (colored, file-grouped terminal report). `--errors-only` filters to error severity. `--no-fail` suppresses exit code 1 for advisory-only use. `--json` is shorthand for `--format json`.

  **Per-project toggles:** add a `.visorrc.json` with `{ "disabledRules": ["gradient-text"] }` to opt specific rules out project-wide.

  **CI usage:** `npx visor check design ./src --json` exits 0 when clean, 1 on any error-severity finding.

## 0.7.0

### Minor Changes

- c4434bc: Add Flutter documentation section to the docs site (getting started, theming, tokens, and per-widget pages for button, stat-card, empty-state, section-header), platform `<Tabs>` on shared component pages with React + Flutter snippets, and a new `visor theme verify --target flutter <flutter-project>` CLI subcommand that runs `dart analyze` on generated Dart output. The verify command exits 0 on success, 1 on Dart analyzer errors, and supports `--json` for programmatic use. M4.B.1 of Phase 10a; unblocks per-widget Flutter MDX docs.
- c4434bc: Add `--surface-elev-0` through `--surface-elev-4` to the adaptive token layer — five distinct depth levels with ordinal naming, light + dark mode mappings via existing neutral-shade primitives. Additive; coexists with role-named surface tokens (`--surface-card`, `--surface-subtle`, etc.). The theme-engine `SEMANTIC_SURFACE_MAP` mirrors the entries so theme authors can override elevation values via YAML.
- c4434bc: Add `borderless` theme — a canonical V7-style dark-anchored theme that overrides `border-default`, `border-muted`, and `border-strong` to `transparent` in both light and dark modes via the existing YAML override system. Shadows are suppressed to `none` and the radius scale is tightened to 4/6/8/12 to match the V7 surface stack. Status borders (`border-focus`, `border-error`, `border-disabled`, `border-success`, `border-warning`, `border-info`) remain untouched. No source-token changes.
- c4434bc: Add `2xs` (11px) primitive font size and opt-in typography utility classes. `primitiveFontSizes` now generates `--font-size-2xs: 0.6875rem` in all CSS outputs. A new `generateUtilitiesCSS()` step writes `dist/utilities.css` with `.eyebrow` and `.label-tiny` utility classes, exposed via `@loworbitstudio/visor-core/utilities` in the package exports map. Consumers opt in with `import "@loworbitstudio/visor-core/utilities"`.
- c4434bc: Add native support for interspersed group-header rows in `DataTable`. Callers pass a flat mixed array via the new optional `rows` prop — `{ kind: "group" }` items interspersed with data items — and `DataTable` renders group rows full-width (`colSpan={colCount}`) in the table body, skipping them in sort, selection, and pagination logic. New `DataTableGroupRow`, `DataTableDataRow<TData>`, and `DataTableRow<TData>` discriminated-union types; new optional `groupRowRenderer` slot for custom rendering. Default group-head styling uses Visor semantic tokens with sticky positioning. Purely additive — existing `data`-only consumers reach the unchanged code path.
- c4434bc: Add `workspace-switcher` block — a sidebar-header button + Radix `DropdownMenu` listing available workspaces, designed as a drop-in for `AdminShell`'s `logo` slot in multi-tenant admin apps. Trigger renders the current workspace (avatar + name + plan + caret) in `full` mode or avatar + caret only in `compact` mode; current workspace is checkmarked in the dropdown, `onSelect(id)` fires on selection, and `imageUrl` falls back to `initials` via `AvatarImage`. Theme-portable (semantic tokens only) with full keyboard navigation. Install via `npx visor add workspace-switcher`.
- c4434bc: Add `valueAs="default" | "hero" | "compact"` and `valueClassName` props to `StatCard` for configurable value typography. Hero renders display-font, 3.5rem fallback, weight-400, tabular-nums, line-height-1; compact renders at 2xl. `data-value-as` is set on the value element when the prop is provided. New `--stat-card-value-font` and `--stat-card-value-size` CSS custom properties on `.base` provide override hooks. `AdminDashboardStat` is extended with a `valueAs` passthrough. Existing consumers are unaffected (no prop → no `data-value-as`, no behavioral change).
- c4434bc: Add `sectionGroups` prop to `admin-settings-page` — render settings sections under categorical eyebrow labels (e.g., Account, Workspace, Venue) instead of a flat list. Each group supports a meta badge and a muted flag for de-emphasized sections. Existing `sections` prop usage is unchanged. Install via `npx visor add admin-settings-page`.
- c4434bc: Forward `contentClassName` and `contentProps` from `CommandDialog` to the wrapped `DialogContent`, so consumers can customize the dialog content element without forking the composition. `contentProps` omits `className` and `children` to prevent conflicts with the existing API.
- c4434bc: Add `--tabs-indicator-color` CSS custom property to the `Tabs` line variant indicator, with fallback to `var(--text-primary)`. Eliminates the per-instance `:global` `box-shadow` workaround consumers were using for branded indicator colors.
- c4434bc: Add `hideHeader` and `customHeader` props to `admin-detail-drawer` so consumers can replace the default `SheetHeader` without CSS hacks. `hideHeader` skips the default header render but mounts a visually-hidden `SheetTitle` for Radix a11y. `customHeader` slots arbitrary content in place of the default header (the block renders a visually-hidden `SheetTitle` wrapping `title`). `customHeader` wins over `hideHeader` when both are set; default behavior is preserved when neither prop is set.
- c4434bc: Add `passwordManagers="ignore" | "allow"` prop to `Input` and `Textarea`. Default is `"ignore"` — emits `data-1p-ignore`, `data-bwignore`, `data-lpignore`, and `data-form-type="other"` so 1Password / Bitwarden / LastPass don't render autofill icons on non-auth Visor forms. Login, signup, and credential fields opt back in with `passwordManagers="allow"`. Browsers ignore `autocomplete="off"` on individual inputs, so the four per-manager `data-*` attributes are the only reliable suppression mechanism.
- c4434bc: Add `<Form passwordManagers="ignore" | "allow">` context that propagates to all descendant `Input` and `Textarea` fields, so authors can flip the default once at the form level instead of repeating the prop on every credential field. Field-level `passwordManagers` still wins over the context value (explicit beats inherited), so honeypots and single-field overrides keep working. The context lives in `lib/password-managers-context.tsx` (registry:lib) and `Input`/`Textarea` import the resolver from `lib/`, so they keep installing without `Form` as a dependency. Resolver precedence: explicit field prop → context → `"ignore"` default.

### Patch Changes

- c4434bc: Fix `FieldDescription` typography hierarchy — change `font-size` from `--font-size-sm` (14px) to `--font-size-xs` (12px) so description text renders visibly smaller than label text. Adds regression tests locking the CSS classes applied to `FieldLabel` (sm) and `FieldDescription` (xs).
- c4434bc: Fix `DataTable` group-head row background in dark mode. VI-284 introduced `background: var(--surface-alt, #f3f4f6)` but `--surface-alt` is not defined anywhere in the Visor design system, so the fallback `#f3f4f6` was always used — rendering as a bright light-gray stripe in dark themes. Swap `.groupLabel` (and the demo preview) to `--surface-subtle`, which is defined across all shipped themes (Neutral, Blackout, Modern Minimal, Space) with appropriate light/dark values.
- 2617c9f: Fix `SourceInspectorToggle` standalone auto-mount so it actually applies the overlay. Previously the lazy mount only included `SourceInspectorProvider` (context + state) but not `SourceInspectorRunner` (DOM stamping, MutationObserver, body class), so clicking the toggle cycled the icon dot but never produced a visible overlay. The lazy mount now uses `<SourceInspector>`, which already detects an existing context and only mounts a provider/runner when needed — so nested usage is unchanged and standalone usage works as the JSDoc promised.
- c4434bc: Fix `SourceInspector` classifier on React 19 / Next 16. Previously the classifier read `fiber._debugSource.fileName`, a property React 19 removed — so every rendered element fell through to the `"dom"` label and no overlay tints applied even when the runner was mounted. The classifier now walks to `fiber._debugOwner` and parses the JSX call-site URL out of `_debugStack` (an `Error` whose stack trace points to user source). Skips React-internal frames (`react-stack-bottom-frame`, `react-server-dom`, `react-jsx-dev-runtime`, `jsxDEV`/`jsxs?`) so the first user frame surfaces. Also normalizes `_debugStack` shape — handles `string`, `Error`, and plain objects with a `stack` property.
- c4434bc: Fix `SourceInspector` misclassifying Visor renders as `"third-party"` on Turbopack (Next 16 default). Turbopack's bundled chunk URLs hash away the package path — Visor components come from `node_modules_<hash>._.js` instead of `node_modules/@loworbitstudio/visor/...`, so the default `visor` predicate's `path.includes("@loworbitstudio/visor")` never matched. The classifier now consults `_debugOwner.type.name`/`displayName` against a precomputed Set of known Visor component names (generated from the registry at build time, shipped as `visor-component-names.generated.ts`) before falling back to URL-based classification. Names are bundler-independent; URL matching still works for webpack and other bundlers that preserve package paths in chunk URLs. No public API changes — `Classifiers` shape is unchanged and custom classifiers continue to take precedence.
- c4434bc: Ship `@loworbitstudio/visor-core` CSS pre-wrapped in `@layer` blocks so generated themes (e.g., from `visor theme apply --adapter nextjs`) win the cascade against visor-core's defaults without consumer intervention. Per the CSS Cascade Layers spec, unlayered styles always beat layered styles — visor-core previously emitted unlayered `:root { ... }` rules, which silently won over generated themes wrapped in named layers. Every shipped `dist/*.css` now declares the layer order `@layer visor-primitives, visor-semantic, visor-adaptive, visor-bridge;` and wraps content in the matching tier; consumer overrides written outside any layer continue to win, as documented.
- c4434bc: Improve `SourceInspector` classifier coverage on Next 16 / Turbopack. `extractFirstUserUrl` now skips unnamed `at https://…` frames whose URL points at a known runtime chunk (visor `jsxDEV` shim, `react-dom`, `react-server-dom`, `/_next/dist/`, `/node_modules`), so user-source frames surface even when wrapped in anonymous runtime calls. A new `inheritStamps` pass walks the DOM ancestry of every `data-source="dom"` element and inherits the nearest stamped `visor` or `local` ancestor, so server-component leaves and elements without `_debugOwner` classify under their owning shell instead of falling through to `dom`.

## 0.6.0

### Minor Changes

- 32fe0d8: Add three new registry components and a new `registry:devtool` type.

  - `theme-switcher` (registry:ui, category: general) — promoted from the admin-v7-r1 reference into a Visor registry primitive. Configurable `themes` prop, optional `extras: React.ReactNode` slot for hosting devtools chrome (e.g., `SourceInspectorToggle`), persists to `visor-theme` and `visor-color-mode` localStorage keys. Install via `npx visor add theme-switcher`.
  - `source-inspector` (registry:devtool, category: devtools) — Borealis pre-flight x-ray overlay. Walks the React Fiber tree, classifies each rendered DOM node by source file via host-supplied predicates, stamps `data-source` attributes, and tints regions to surface Visor coverage and gaps. No-op in production builds. Install via `npx visor add source-inspector`.
  - `source-inspector-toggle` (registry:devtool, category: devtools) — Phosphor `Scan` icon button that cycles the SourceInspector overlay through off → highlight-visor → highlight-non-visor → off. Mounts a default provider lazily; `Ctrl+Shift+X` hotkey by default. Install via `npx visor add source-inspector-toggle`.
  - New `registry:devtool` registry type added to `registry/schema.ts` and `packages/cli/src/registry/types.ts` so consumers can filter dev-only components.

## 0.5.0

### Minor Changes

- e08e93b: Add DateRangePicker component. Two-month popover range picker built on Calendar + Radix Popover. Install via `npx visor add date-range-picker`.

## [Unreleased]

## [0.3.0] - Initial release

### Added

- Initial release of the Visor CLI for managing design system components and themes.

## 0.2.0 — AI Consumability & Theme Sync

### CLI Commands

- **`visor info <component> --json`** — Machine-readable component metadata for AI agents (VI-153)
- **`visor pattern list` / `visor pattern info`** — Discover and inspect usage patterns (VI-154)
- **`visor suggest --for <context>`** — AI-friendly component suggestions by use case (VI-156)
- **`visor doctor --json`** — JSON output mode for programmatic health checks (VI-158)
- **`visor tokens list --json`** — Token inventory with machine-readable output; tokens section added to `visor-manifest.json` (VI-159)
- **`visor diff --all --json`** — Full registry diff with structured output; generates `CHANGELOG.json` (VI-161)
- **`visor theme sync`** — Pull the latest version of an installed theme from the registry (VI-148)

### Infrastructure

- **Custom theme overlay pattern** — Consumers can layer theme overrides without forking the base theme (VI-168)
- **Stale global CLI warning** — `visor doctor` now detects when the globally installed CLI is behind the project version (VI-170)
- **Exit codes & circular dep warnings** — Hardened CLI safety: non-zero exits on failure, circular dependency detection in component graphs (VI-152)
- **Hook params/returns in manifest** — `visor-manifest.json` now includes hook parameter and return type metadata (VI-152)

## 0.1.0 — Initial Release

### CLI Commands

- **`visor add <component>`** — Registry-based component installation (copy-and-own)
- **`visor init`** — Auto-initialize a project with Visor configuration
- **`visor list`** — List available components in the registry
- **`visor doctor`** — Health check for Visor installation and configuration
- **`visor info <component>`** — Component metadata and usage guidance
- **`visor theme sync`** — Sync installed themes to latest registry version

### Infrastructure

- **`visor-manifest.json`** — Registry manifest with component metadata, hooks, and patterns for AI agent discovery
- **Turbopack guidance** — Auto-detects Turbopack projects and surfaces compatibility notes
