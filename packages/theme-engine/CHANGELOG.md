# Changelog

## 0.51.0

### Minor Changes

- b63661a: VI-881: ProgressRing's track segments between `ticks` now have round (pill) ends, like the arc's caps, and the gap at each tick stays the notch width. The digits in the middle are centred by their ink (measured in their own font, so a "1"'s side bearings no longer pull them off centre) at one, two and three figures, with the % hung off their top right as a superscript outside the centring. The % now defaults to `--text-secondary` (was `--text-tertiary`), so it meets WCAG AA (4.5:1) on the page.

## 0.50.0

### Minor Changes

- a0db81d: VI-880: add ProgressRing, a large ring that shows how far a load really is. `<ProgressRing value={n} label="…" />` is a `role="progressbar"` (value in round tens) that never draws less than it already has; a rise of more than 2 points eases over `jumpDuration` (300ms, `--progress-ring-jump-duration`) with `easing` (InOutQuad), and reduced motion draws at once. Props for size, stroke and track width, gradient stops (`colors`), `gradient` (conic, linear, solid) and `angle`, `cap` (round, flat), `blur`, `trackBlur`, step `ticks` (notches in the track), `note`, `delay`, and `state` (loading, done hand-off, failed). `useProgressRingPace({ start, marks, plan, arrived, failed })` paces it by a load's real steps. The theme engine adds the `progress-ring` component-token family (size, stroke, from/via/to, track and frost, sheen, words, timing). `npx visor add progress-ring`.

## 0.49.1

### Patch Changes

- 8cb7e79: FieldError's icon sits at the top left: centred on the message's first line, so a message that wraps runs on below it instead of the icon centring against every line (VI-862). `field.error-icon-size` now sets the icon's width and height, so a theme sizes it even when the icon was passed a fixed size.

## 0.49.0

### Minor Changes

- b0162d0: Spinner glyph slot (VI-860): a theme sets `components.spinner.glyph` to a mask image (a `data:` URI) and the ring Spinner draws that glyph in place of its border ring, inked with `glyph-color` (default tone) or `primary-edge-color` (primary tone). A theme that leaves it unset renders exactly as before.

## 0.48.0

### Minor Changes

- 76bf5ae: Field gains `FieldControl`, the box a control sits in: an Input, Textarea or Select trigger inside fills it and goes bare, and the box draws the fill, the shared control edge, the focus ring (2px on keyboard focus, valid or invalid) and the invalid look from the control's `aria-invalid`. `tall` lets the box grow with a Textarea. Glass is off by default; inside `data-glass="on"` the box takes the glass layer's control fill, hover fill, ring, ink and blur. `FieldLabel` takes `optional`, which adds an "optional" mark inside the label. The error colour is now a theme value, `field.error-color` (unset, `--text-error`); under glass the error line and the invalid edge take the glass layer's on-photo ink. The theme engine's `field` family gains `gap`, `text-inset`, the label's weight, line height and optional mark, the hint's size, colour and line height, the error line's colour, weight, line height, icon gap and size, the invalid fill, line and width, and the box's height, corners, fill, hover fill, focus ring colour and width, padding, type, placeholder colour and tall heights and padding. Each falls back to what Field drew before, so a theme that binds none of them renders unchanged.

## 0.47.0

### Minor Changes

- b9440b0: Card gets a glass variant and an editable state. `variant="glass"` draws a glass fill and an edge on two `aria-hidden` layers placed before the content, so a blurred field inside still blurs the photo. Under `data-glass="on"` the layers read the glass layer (fill, lift, blur, shadow, and an edge blended `soft-light`); everywhere else they draw the card surface and a 1px border with no blur. `editable` renders the card as a `<button type="button">` with a pen in the corner; on hover the fill steps up, the shadow deepens and the pen fills with the key colour, without moving the card, and `data-flash` plays a 1.6s ring in the key colour after a save. `as` picks the element (`div`, `section`, `main` or `button`). The theme engine gains a `card` family: `radius`, `glass-bg`, `glass-filter`, `glass-shadow`, `glass-display`, `edge-display`, `editable-hover-bg`, `editable-hover-shadow`, `pen-size` and `pen-inset`, each falling back to what Card drew before, so a plain `<Card>` renders as it did.
- f8d6cef: ToggleGroup's option rows take a `description` line and, on a single group, a round mark. `description` on a `ToggleGroupItem` adds a second line under the label; the label stays the row's accessible name and the description becomes its accessible description, after any `aria-describedby` id the caller passes. `mark` on a single option group puts a round mark on each row that fills with a check in the theme's key colour (`--interactive-primary-bg`) when the row is picked. The multiple-choice box now draws the same Phosphor bold check. The row's blur now reads the glass layer: it is `--glass-on-control-blur` inside `data-glass="on"` and none everywhere else, so plain pages get solid rows. The theme engine adds `option-description-text` and `option-description-font-size` to the `toggle-group` family and drops `option-blur`, which the glass layer's `control-blur` replaces; a theme that still binds `option-blur` must remove it. Without the new props, rows render the markup they did before.
- f73086d: Popover takes skin hooks, reads the glass layer and can stay mounted. With `forceMount` on `PopoverContent`, the panel renders in place after its trigger and never unmounts: it fades in and out with a small rise (no rise under reduced motion), is `inert` while closed so the keyboard and screen readers skip it, leaves focus on the trigger when it opens and returns focus to the trigger on close when focus was inside it. The caller places it with its own class. The theme engine gains a `popover` family: `radius`, `padding`, `bg`, `shadow`, `duration`, `easing`, `rise`, `item-bg` and `item-bg-hover`, each falling back to the look Popover drew before, so an unbound theme renders as it did. Inside `data-glass="on"` an in-place panel takes the glass layer's fill, lift, blur, shadow and ink (a bound `bg` or `shadow` still wins); elsewhere it stays solid with no blur. In a stay-mounted panel, menu rows (ghost Buttons) draw a soft tint of the ink, the glass layer's control fill over a photo, instead of the theme's solid ghost fill. A Popover without `forceMount` still portals, keeps the theme's ghost fill, unmounts on close and moves focus into the panel as before.
- fab71e2: Stepper gains a `rail` variant: a side list of form sections, used vertically. Each `StepperTrigger` is one row-wide button holding a dot mark and its label (the trigger's children), with no circles, glyphs or separators; the current row's mark stretches to a pill and its trigger carries `aria-current="step"`. The four states are one ink at 100/64/40/24%: the theme's `--text-primary`, or under `data-glass="on"` the glass ink in light (dark ink on the light glass panel) and, in dark, the glass layer's scrim ink (white) with FormDeck's soft label shadow. The default and prominent variants are unchanged. The theme engine adds a `stepper` component-token family (`rail-gap`, `rail-padding`, `rail-mark-gap`, `rail-font-size`, `rail-font-weight`, `rail-letter-spacing`, `rail-mark-size`, `rail-mark-active-width`) and three glass values for the dark photo look: `scrim` (dark glass under white labels on a photo, default `rgb(0 0 0 / 0.55)`, so white clears 4.5:1 over any photo, even pure white), `scrim-ink` (default white) and `ink-shadow`. visor-core's `[data-glass="on"]` switch already copies every glass key generically, so with no switch change its built `tokens.css` now also sets `--glass-on-scrim`, `--glass-on-scrim-ink` and `--glass-on-ink-shadow` (and `[data-glass="off"]` clears them): that new output is visor-core's bump.
- e301c76: Add RichText, safe markup for text that comes from a database: `*bold*`, `_italic_`, `[label](url)`, blank-line paragraphs, single-newline line breaks and `- ` lists, and nothing else. It never parses HTML, so tags show as plain text, and a link renders only for `http:`, `https:` and `mailto:` (with `target="_blank"` and `rel="noreferrer"`); any other scheme renders its label as plain text. Paragraphs and lists are block spans, so it can sit inside a `<p>`; `elements` renders bare `p`/`ul`/`li`/`a`/`b`/`i` for a host that styles them. `dashes` draws Satoshi's en dash at en-dash width, and `dashes(text)` is exported for plain strings. Link text inherits the host's ink; the theme engine adds the `rich-text` component family with `link-underline` (`--rich-text-link-underline`, default the host's ink at 40%). The cross-platform-manifest-sync rule skips a React manifest that declares `flutter_sibling: none`. `npx visor add rich-text`.
- de74162: Add ScrollHint and useKeepGoing for long forms. ScrollHint is a "More Below" pill pinned to a scroll box's bottom edge while there is more to scroll; render it as the box's last child. `useKeepGoing(boxRef, pending)` returns `more`, `below` (a pending field sits below the fold, so the main button can read "Keep Going") and `go()`, which scrolls the next pending field a fifth of the way down the box and focuses it on a fine pointer. The pill is a solid chip by default and turns to the page colour at 70% with the glass layer's control blur inside `data-glass="on"`. It shows and hides in CSS, with no animation dependency. The new `scroll-hint` component-token family (`bg`, `border`, `color`, `glass-bg`, `gap`) skins it. `visor render` fixtures can now set `element` to mount a hook-driven part. `npx visor add scroll-hint`.
- 38d159a: Add `TabsList variant="keyed"`: a wrapping row of 36px tabs with one highlight (a 1px key-colour edge over a 10% key fill) that slides in x and y to the active tab over 450ms. It re-measures on resize, font load and when tabs are added, removed or reordered, and jumps under `prefers-reduced-motion`. Resting labels sit at 55% ink (80% on hover, full when active); a leading 16px icon sits at 45% and takes the key colour when active. Extra children after the label render inside the trigger. `size="compact"` narrows the side padding to 10px. Four new `tabs` component tokens skin it: `keyed-key`, `keyed-fill`, `keyed-ink`, `keyed-radius` (`--tabs-keyed-*`). `npx visor add tabs`.

## 0.46.0

### Minor Changes

- 698b375: VI-841: `forceSquircleFallback(css)`, a test-only hook that draws the Safari squircle fallback in any engine. It turns every `@supports not (corner-shape: squircle)` gate into `@media all` and turns native `corner-shape` off, so fallback tests keep working in a Playwright WebKit that draws `corner-shape` natively (1.64+). Production CSS is unchanged. The concentric scan (`visor-core/test-utils`) now reads a box drawing the fallback as a squircle even where the engine also reports a native corner.

## 0.45.0

### Minor Changes

- 0decc45: VI-840: add ReachRings and a stepped RadioGroup variant. `<ReachRings levels={4} value={n} icon={…} size="default" | "compact" />` draws concentric rings, the innermost a filled core holding the icon, and lights `value + 1` of them from the centre out (0 = the core alone, `levels - 1` = every ring, -1 = none), 70ms apart over a 500ms ease-out, with no transition under `prefers-reduced-motion`. It is `aria-hidden`; 148px across with 20px steps, or 112px with 15px steps compact. `<RadioGroup variant="stepped">` draws one row of equal tiles in a well, each `RadioGroupItem` an `icon` over its `title`; the chosen tile takes a 12% key fill, a 35% key hairline and a lit top edge, a disabled tile drops to 35% and is skipped by the arrow keys, and `size="compact"` sets the labels at 10px. The theme engine adds the `reach-rings` (key, ring, glyph, core-ink) and `radio-step` (key, well, well-radius, ink, icon-size, selected-bg, selected-border) component-token families. `npx visor add reach-rings`.

## 0.44.0

### Minor Changes

- c30e747: KeyValueList takes skin hooks and reads the glass layer. The theme engine gains a `key-value-list` family: label `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-transform`, `color` and `padding-top`; value `font-size`, `font-weight`, `line-height`, `color`, `text-wrap`, `overflow-wrap` and `font-variant-numeric`; the horizontal `columns`, `item-gap` and `item-align`; `item-padding`, `row-gap` and a `divider` between rows of a one-column list; and `panel-bg`, `panel-border-color`, `panel-radius` and `panel-padding`. Each falls back to the look KeyValueList drew before, so an unbound theme renders as it did. A new `surface="panel"` draws the theme's card surface and border, and inside `data-glass="on"` turns to the glass layer's fill, lift and blur with its edge cleared; a list with no surface never blurs. A new `as="span"` renders spans throughout, so the list fits inside a `<button>` tile.
- 2d6c540: OfflineBanner gains `variant="pill"`, a compact inline pill for a top bar, and a `detail` prop shown after the label as `· {detail}` (with a detail the root drops its `aria-label`, so the status reads the whole text). The pill is solid by default and reads the glass layer's control fill, ring, ink and blur inside `data-glass="on"`. Text gains `size="eyebrow"`, an all-caps row label whose weight and colour come from its own hooks unless the caller passes `weight` or `color`. StatusDot reads `--status-dot-size` (6px unset) and `--status-dot-color` (each tone's token unset). Chip's default variant now honours `--chip-bg` and `--chip-text-color`. The theme engine gains a `status-dot` family (`size`), an `offline-banner` family (`pill-height`, `pill-padding-x`, `pill-gap`, `pill-font-size`, `pill-font-weight`, `pill-detail-font-weight`, `pill-detail-opacity`, `pill-icon-size`, `pill-bg`, `pill-text-color`, `pill-border`) and the Text family's `eyebrow-*` keys (`font-size`, `text-transform`, `letter-spacing`, `font-weight`, `color`, `gap`). Every hook falls back to what each component drew before, so an unbound theme renders as it did.
- ac3c226: VI-824: Button's outline face gets its own hooks, so a theme can draw the Honcho kit's outline squircle button. New `components.button` keys `outline-bg` (resting fill), `outline-padding`, `outline-font-weight`, `outline-ring-color` and `outline-backdrop-filter` (so it can frost over a photo like the glass icon button) set the outline variant alone, over the size and family padding, weight and the shared control edge. Unbound, the outline renders exactly as before.
- db1e285: VI-839: squircle themes draw squircles in Safari. Where `corner-shape` is missing (Safari on macOS and iOS), a `corners: squircle` theme's base layer now defines `--squircle-radius` and `--squircle-clip`, and Button, Dialog, SegmentedControl, ToggleGroup, Meter, Badge and Chip draw the squircle from them: a circle at 0.54 of the radius under a `clip-path: shape()` that trims only what it draws outside the squircle, so focus rings and shadows stay whole, and edges redrawn on a squircle ring layer (`--squircle-ring`). Inputs, cards and tabs stay round in Safari: their halo or shadow hugs the box, which Safari cannot shape to a clip. Chromium and round themes are unchanged. The concentric scan (`visor-core/test-utils`) reads a fallback box as its squircle.

### Patch Changes

- a00873c: SegmentedControl's well reads the glass layer. Inside `data-glass="on"` the well blurs the photo behind it with the glass layer's control blur and, when the theme leaves `segmented-control.track-bg` unbound, takes the glass layer's control fill; a theme's own `track-bg` still wins. Everywhere else the well is solid with no `backdrop-filter`, so a page without glass renders exactly as before. The theme engine's `segmented-control` family description and the schema say so.
- 2556e35: **Visual change to defaults.** Nested corners are now concentric by default. In SegmentedControl, the ToggleGroup `outline` track, the default Tabs list and ThemeSwitcher, the selected item's radius (the item, the sliding indicator, the hover fill and the focus ring) is now worked out in CSS as the track radius minus the track's padding and border. A theme can no longer let the two drift apart. On the default theme, SegmentedControl and outline ToggleGroup items go from 6px to 3px at sm and md, from 8px to 7px at lg and from 4px to 3px at xs. Tabs triggers are now pills inside the pill list. ThemeSwitcher is still a pill inside a pill. A theme that binds only `--segmented-control-radius` (or `--tabs-list-radius`) gets matching inner corners. `--segmented-control-radius: 999px` on its own now gives a round switch.
  
  `--segmented-control-item-radius`, `--segmented-control-indicator-radius`, `--toggle-group-xs-item-radius` and `--tabs-trigger-radius` still work as explicit overrides. Leave them unset to get the derived radius. The default ToggleGroup variant (no track) and the line Tabs variant are unchanged. `@loworbitstudio/visor-core/test-utils` exports `expectConcentric(outer, inner)` and `measureConcentric`. They measure the gap from the bounding rects and check inner = max(0, outer − gap) to within 0.5px. Re-copy with `npx visor add segmented-control toggle-group tabs theme-switcher --overwrite`.

## 0.43.0

### Minor Changes

- b2e8d18: Spinner takes a `delay` (milliseconds): it shows nothing until the wait passes, then fades in, so a quick load never flashes it. The delay is a CSS `animation-delay`, so server and client markup match, and under reduced motion the ring stops turning but still fades in. A new `showLabel` option shows the `label` as visible words beside the spinner, in one `role="status"` wrapper that the delay fades as a whole. Callers that set neither render exactly as before. The theme engine's `spinner` family gains `appear-duration`, `label-gap`, `label-font-size`, `label-font-weight` and `label-color`.
- 36eb4f8: NumberInput takes skin hooks for its field and its − and + buttons, and reads the glass layer. The theme engine gains a `number-input` family: `bg`, `bg-focus`, `border`, `radius`, `height`, `value-width`, `value-font-size`, `value-font-weight`, `button-size`, `button-inset`, `button-radius`, `button-color`, `button-hover-bg` and `icon-size`, each falling back to the look NumberInput drew before, so an unbound theme renders as it did. Inside `data-glass="on"` the field takes the glass layer's control fill, focused fill, ring, ink and blur; elsewhere it stays solid with no blur. ArrowUp and ArrowDown now step the value by `step` and hold at `min` and `max` (a caller's `onKeyDown` runs first and can cancel the step), the − button disables at `min` and the + button at `max`, and from empty the first press lands on `min` when one is set.
- f97d81e: VI-807: Button gets the Honcho kit's pill. New `components.button` hooks (`lg-height`, `lg-padding`, `default-shadow`, `default-shadow-hover`, `outline-text`, `outline-bg-hover`, `hover-scale`, `press-scale`, `press-transform`, `press-duration`, `motion-duration`, `motion-easing`) add the kit's height, lift, grow and press; unbound, none changes a pixel. A `glass` variant is a solid ringed control on a plain page and reads the glass layer's control fill, ring, ink and blur under `data-glass="on"`. `ArrowSwap`, exported beside `Button`, is two arrows in a one-arrow window that slide on the button's hover or keyboard focus.

## 0.42.0

### Minor Changes

- bd602ae: VI-795: the glass layer. Themes bind glass per tone under `components.glass` (fill, blur, edge, lift, shadow, on-photo ink, and control fill, hover fill, ring, ink and blur). visor-core adds the `[data-glass="on"]` / `[data-glass="off"]` switch, which copies those values (or Visor's defaults) into `--glass-on-*` variables that components read with their solid look as the fallback. Glass is off unless a container turns it on.
- a806b8c: VI-796: corner shape and motion as theme values. A theme can set `corners: squircle`, which emits `--corner-shape: squircle` and binds `corner-shape` to every element in the `visor-base` layer; browsers without `corner-shape` draw round. `motion.easing-out` sets `--motion-easing-ease-out`, and the opt-in `duration-enter`, `duration-exit`, `duration-page`, `duration-stagger` and `duration-enter-delay` keys emit `--motion-duration-<role>` only when a theme sets them. Themes that set none of these emit the same CSS as before.

## 0.41.0

### Minor Changes

- 0e937fb: StatCard takes theme hooks for its edge, corners, elevation and inset (`--stat-card-border`, `--stat-card-radius`, `--stat-card-shadow`, `--stat-card-padding`), the rule above the footer (`--stat-card-footer-border`) and its type (`--stat-card-label-*`, `--stat-card-value-*`, `--stat-card-footer-*` font size, weight, line height, tracking and colour), bindable as `components.stat-card` in a theme. Every hook falls back to the look that shipped, so unbound themes render unchanged. Paper binds a borderless summary card: no edge, no footer rule, 24px corners, no shadow, the desk hero value, and desk label and second-line type.

## 0.40.0

### Minor Changes

- f3255f8: Dialog takes theme hooks for its panel and page scrim: `--dialog-max-width`, `--dialog-radius`, `--dialog-bg`, `--dialog-padding`, `--dialog-shadow`, `--dialog-backdrop-filter`, `--dialog-overlay-bg` and `--dialog-overlay-blur`, bindable under `components.dialog`. Unbound, Dialog and ConfirmDialog render as before in both densities.
- b7f81a2: SegmentedControl size hooks (VI-785). Six new keys in the `segmented-control` family let a theme set the segment box and corners: `item-height` (`--segmented-control-item-height`, the pill follows it), `track-padding` (`--segmented-control-track-padding`), `item-padding-x` (`--segmented-control-item-padding-x`) `font-size` (`--segmented-control-font-size`), `item-radius` (`--segmented-control-item-radius`, the hover fill and focus ring) and `indicator-radius` (`--segmented-control-indicator-radius`, the pill; bind `999px` with `radius` for a fully round switch). Each falls back to the chosen size's ToggleGroup value (height xs 24px, sm 28px, md 36px, lg 44px), so a theme that binds none of them renders every size pixel-identical to before. Re-copy with `npx visor add segmented-control --overwrite`.
- fa85739: ToggleGroup option variant (VI-787).
  
  `variant="option"` draws each item as a full-width tap-to-pick row: a lettered key on the left (A, B, C…, from a CSS counter, filled when picked), the label, and in a `type="multiple"` group a check box on the right that fills when picked. Hover and picked fills, and a 1px inset ring when picked. A column by default; `columns={2}` lays the rows out two up. The group keeps ToggleGroup's semantics: single is a radiogroup of radios, multiple a group of pressed buttons, arrow keys move and Space/Enter picks. A new `shortcuts` prop makes the letters keys while focus is in the group.
  
  Every colour, size, radius and the backdrop blur is a `--toggle-group-option-*` hook, bindable from a theme as the new `components.toggle-group.option-*` keys (23 keys, listed on Component Tokens). Each falls back to a Visor token. The default and outline variants are unchanged. Re-copy with `npx visor add toggle-group --overwrite`.

## 0.39.0

### Minor Changes

- 849c717: Add ResizableSplit, two panes side by side with a draggable divider. `minStart` and `minEnd` hold each pane's minimum width; `size` (controlled) or `defaultSize` sets the start pane's width in px, and `onSizeChange` reports it, so an app can remember it per device. The divider is a focusable `role="separator"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`: arrows step by `step` (16px), Shift + arrows four times that, Home and End go to the minimums. A drag captures the pointer and turns off pointer events on both panes, so an iframe cannot swallow it. The new `resizable-split` component-token family (`divider-color`, `divider-hover-color`, `divider-active-color`) draws the line at rest, on hover and while dragging. `npx visor add resizable-split`.

## 0.38.0

### Minor Changes

- 983abd5: Banner takes `intent="neutral"` (ink ground, page-coloured text, no rule) with `--banner-neutral-bg` and `--banner-neutral-text-color`, plus a `--banner-*-description-color` hook per intent. Paper binds the neutral face (18px corners, no rule, no shadow) in light and dark.

## 0.37.0

### Minor Changes

- aea7420: VI-766: add ProportionBar, one measured total split into named parts with widths proportional to value. `parts` takes `{ label, value, fill? }`; without `fill` a part reads `--proportion-bar-fill-1` to `-4` by position, `"hatched"`, `"striped"` and `"alert"` are built in, and any other string is the part's CSS background. Parts are told apart by the ground between them, only the outer ends round, and a sliver still draws at 4px. `size` is `default` (30px) or `thin` (8px); `legend` adds swatch, label and value, with the alert part named in `--proportion-bar-alert-text`; an empty bar draws one neutral track. The bar is a `role="img"` whose name sums it ("186.5 h: On a package 92.25 h, …"). The theme engine adds the `proportion-bar` component-token family, and `paper` binds it to its money and hours colours (Slate / Deep ocean fills, Tide, Emerald stripes, coral alert). `npx visor add proportion-bar`.
- bde0a16: Add BillingSlider, a range slider for how many hours a package bills. It takes `min` (the floor), `max` (the end, computed by the caller), `step` (0.25), `marks[]` (notches; past the mark with `hatchPast` the filled range stripes), `evidence` (`value` worked as a solid strip along the foot with a tick, `agent` as a dotted extension, `proposed` as a pale one with a dashed tick; a tick past `max` becomes an arrow), `gap` (stripes between the thumb and the evidence tick) and a Paper `hue`. The thumb is a tall pill with a value bubble while it has focus. Arrows step, Shift + arrows step four times, Home and End go to the floor and the end, Enter calls `onValueCommit`, Escape goes back to `savedValue`, and `valueText` sets `aria-valuetext`. `status="saving"` pulses the thumb; `size="lg"` is the hero track. The new `billing-slider` component-token family (`track-bg`, `thumb-bg`, `thumb-grip`, `gap-color`) is bound on Paper, with the gap in Emerald (money at stake). `npx visor add billing-slider`.
- 9647c9c: Add LayerChart, a zoomable icicle, and SpanStrip, its day span strip. `LayerChart` takes a tree (`data`), a `measure` accessor (zero leaves the chart; a parent with no value sums its children), a `focusId` or `defaultFocusId` and `onFocusChange(id, node, reason)`. Rows are layers: the focus's ancestors as compressed path rows, the focus row, then three layers below it at falling heights, with a gutter naming each layer. A click (or `Enter`) opens a block to full width and its children open below it, animated over 480ms (none under reduced motion); `Esc` goes up a layer and `←` `→` move along the main row. Fills take one Paper project hue per top-level node (`hue`, or `"tide"` for the studio's investment), lighter by depth, and a `kind`: `solid`, `covered` (pale with a dot grid), `not-billable` (hatched, the label on a plate), `unresolved` (coral, the only coral), plus `today` (paler). Labels step down by width, children under 6px fold into one "+n" block at least 24px wide, and every block is a button named with its value. `renderBlock` is a slot at the foot of wide blocks (an estimate Meter), `renderCard` the hover card, and `band` an optional band under the rows where it is measured, with a note where it is not. `SpanStrip` draws a day's spans as 5-minute cells in lanes (attended and calls; agent in its own lane) on a time axis, with a legend of totals. New `layer-chart` component tokens (`investment-*`, `alert-fill`, `alert-text`, `duration`, `easing`, `ground`); Paper binds the investment hue to Tide and the unresolved fill to coral mixed into the page. `npx visor add layer-chart`.

## 0.36.0

### Minor Changes

- 372e834: AdminShell (VI-770): the sidebar folds to an icon rail and back. `collapsible` draws a fold button beside the logo ("Collapse the sidebar" / "Expand the sidebar", with `aria-expanded`), and ⌘\ (Ctrl+\ off a Mac) toggles it; `collapseShortcut` picks another key or `false`. `storageKey` remembers the choice in localStorage (a private window opens expanded), `defaultCollapsed` sets the start, and `collapsed` / `onCollapsedChange` make it controlled. The shell and sidebar carry `data-collapsed`, and labels marked `data-admin-shell-label` are hidden visually in the rail but keep naming their items. The rail is desk-only. The theme engine adds `rail-width` (68px), `rail-duration` and `rail-easing` to the `admin-shell` family, and Paper folds on its 480ms `cubic-bezier(0.2, 0.8, 0.2, 1)`.

## 0.35.0

### Minor Changes

- ed87108: VI-753: AdminShell's rules are now theme tokens. The block reads `--admin-shell-sidebar-border`, `--admin-shell-sidebar-header-border`, `--admin-shell-sidebar-footer-border`, `--admin-shell-topbar-bg` and `--admin-shell-topbar-border`, each falling back to the value it drew before, so an unbound theme renders unchanged. The theme engine adds them as the `admin-shell` component-token family (`components.admin-shell` in `.visor.yaml`). The `paper` theme binds the borders to `none` and the topbar to `var(--surface-page)`, so its shell is borderless without app CSS.
- 58091ed: VI-754: Paper declares the field family and a 13px desk type floor.
  
  - Paper now sets `--input-bg`, `--textarea-bg`, `--select-bg`, `--number-input-bg`, `--tag-input-bg`, `--combobox-bg` and `--otp-bg` to a 6% ink fill, and their `-border` tokens to `transparent`, in both modes. A root theme's field tokens can no longer inherit into a Paper scope. Focus and invalid rings still draw.
  - New `typography.floor` (px): any `--font-size-*` step below it is raised to it. Paper sets `13`, so its `--font-size-xs` is 13px. Unset, output is unchanged.

## 0.34.1

### Patch Changes

- 7589183: VI-749: add `paper`, Low Orbit's shared theme (`@loworbitstudio/visor-core/themes/paper`, `.paper-theme`). Light is "Paper" and dark is "Paper at night", set in Satoshi, from Flight Deck's codified tokens. It ships the Paper desk scale (desktop density: `--paper-desk-*` type roles, 36px controls, 10/14/20/24/28 corners) and the 12 project hues as theme data (`--paper-hue-<angle>-fill`, `-fill-strong`, `-ink`, `-solid`, per mode). Every text pair a Visor component draws clears WCAG AA in both modes (VI-746). The theme engine gains a test that pins those pairs; its runtime code is unchanged. `visor theme register` keeps a `custom-themes/` YAML on the `theme sync` path even when a stock group shares its label, so registering a custom Low Orbit theme no longer edits `theme-config.ts`.

## 0.34.0

### Minor Changes

- cfc6b7e: VI-733: the Button draws what its theme keys say.
  
  - The compact (`dlg`) destructive face reads new theme keys `components.button.dlg-destructive-bg`, `-bg-hover` and `-text`; unset, it keeps the subtle error face. It does not read `--interactive-destructive-*`, which the solid destructive button owns and tokens.css always defines.
  - New theme key `components.button.icon-gap`: the gap between an icon and its label (default 8px).
  - A string child that is only whitespace (the `" "` in `<Icon/> {label}`) no longer becomes an empty label span, and adjacent strings join into one label.

## 0.33.0

### Minor Changes

- 3257e78: VI-699: new theme keys for the Button, the focus halo and the refused field. Unset, each keeps today's look.
  
  - **Button.** `components.button` gains `default-bg`, `default-bg-hover`, `default-text` (apart from `interactive-primary-*`), a new `hero` variant with `hero-bg`, `hero-bg-hover`, `hero-text`, `ghost-text` and `ghost-text-hover`, and `md-height`, `md-padding` and `dlg-padding`. Unset, `hero` renders as `default`.
  - **Focus halo.** `components.control` gains `focus-halo-color` and `focus-halo-width`, apart from `border-focus` and `--focus-ring-width`.
  - **Refused field.** `components.control` gains `invalid-ring-color` and `invalid-halo-color`; `components.input` gains `bg-invalid` (the former unlisted `--input-bg-invalid`), now read by Input, Textarea, Select and TagInput.

## 0.32.0

### Minor Changes

- 898bcec: RadioGroup card theme keys (VI-720): a `radio-card` component-token family (`ring`, `ring-selected`, `dot`) sets `--radio-card-ring`, `--radio-card-ring-selected` and `--radio-card-dot` from a theme yaml's `components:` block. Unbound, the dot indicator reads what it did before.

## 0.31.1

### Patch Changes

- e1f17fb: Docs adapter: `@media (prefers-color-scheme: dark)` blocks now carry an `html:not(.light)` ancestor guard, so an explicit docs light mode is no longer overridden by an OS in dark mode.

## 0.31.0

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

## 0.30.0

### Minor Changes

- 5bf6d8b: Alert gains `appearance="soft"` (VI-698): the inline alert Animal Booking and Blacklight each built locally, now one Visor component. A soft tinted fill (`--surface-{tone}-soft`) with no edge and no shadow, an outline tone icon (`WarningOctagon`, `Warning`, `CheckCircle`, 32px; `Info` at 24px for the neutral `default` note, which `info` falls back to), and the body in secondary ink. New `icon` prop replaces the tone's icon; new `AlertLead` sets a bold lead inline in the description. Under `soft`, `role` defaults to `alert` for `destructive` and `status` for the rest; an explicit `role` still wins. An Alert without `appearance` renders exactly as before. The soft sizes are a new `alert` component-token family (`components.alert`: `icon-size`, `icon-size-note`, `soft-padding`, `gap`, `radius`, `font-size`, `lead-font-weight`). The `alert` registry item now depends on `@phosphor-icons/react`. Under `soft`, the outer margins of whatever sits at the text's edges are trimmed, so a paragraph (as MDX wraps multi-line children, styled by prose) stays level with the icon. New render fixtures: `alert` `default` / `soft` / `soft-warning` / `soft-paragraph` / `soft-success` / `soft-note` / `soft-actions`. A render fixture can now compose other components through `with` (bundled from source, reachable as `__with["<name>"]`), so `soft-actions` draws a real `Button` row.

## 0.29.0

### Minor Changes

- 5fcb187: Typography slots accept `text-transform` (VI-687). `typography.heading | display | body | mono` take `none`, `uppercase`, `lowercase` or `capitalize`, and the engine emits `--font-<slot>-text-transform` only when a theme sets it, so existing themes are byte-identical. A theme such as Animal's, which sets `typography.display.text-transform: uppercase`, now validates and generates. The Flutter adapter does not emit it. `Heading` reads `--font-heading-text-transform`; `PageHeader` (display title) and `SectionIntro` read `--font-display-text-transform`; both inherit when the token is unset.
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

- 206e7cb: Class-scoped themes from the docs adapter now resolve visor-core's semantic aliases against the theme's own tokens (VI-695). `--field-menu-bg`, `--chart-2` to `--chart-5`, `--weight-*`, `--size-*`, the motion and layout aliases and the rest are re-declared on `.{slug}-theme`, so they no longer inherit visor-core's `:root` default: on blacklight-app, Select, Combobox, DatePicker, DateRangePicker and TimePicker panels now use the theme's popover surface instead of navy. This matches what the nextjs adapter has done since VI-648. It applies to `visor theme apply --adapter docs` output, to visor-core's `dist/themes/*.css`, and to the theme CSS the docs site and `visor render` read.
  
  Twelve aliases whose visor-core value changes in dark mode (`--sidebar-*`, `--border-input`, `--skeleton-from`/`-to`, `--chart-1`) are left inheriting visor-core's mode-correct value, since the alias table holds only their light referent. They are listed as `MODE_DEPENDENT_SEMANTIC_ALIASES` (new export) and pinned against the emitted `tokens.css`. `generateSemanticAliasDecls` takes an optional `{ skip }` set.
- 0c5daa8: Scoped themes now re-substitute visor-core's twelve mode-dependent aliases with the right referent in each mode (VI-696). The twelve are `--sidebar-*`, `--border-input`, `--skeleton-from`/`-to` and `--chart-1`. Both the nextjs adapter (`scopePrefix`) and the docs adapter (`.{slug}-theme`) emit them.
  
  - **Light:** the scope block carries the light referent, as before.
  - **Dark:** the adapter's dark selectors re-declare them with the dark referent (for example `--sidebar-bg: var(--color-neutral-900)`). That covers the manual toggle and the `prefers-color-scheme` block. A `dark-only` theme gets the dark referents on its host instead.
  
  **nextjs adapter.** It used to re-declare all twelve flat with the light referent. A scoped theme in OS dark mode therefore rendered the Sidebar in the theme's near-white `neutral-50`, and `--border-input` in `neutral-200`. A dark-only scoped theme got the same light mappings in every mode. The manual toggle on `body` was not affected, because visor-core's own `.dark` rule matched the body.
  
  **docs adapter.** It used to skip the twelve, so they kept visor-core's own palette. This affects `visor theme apply --adapter docs` output, visor-core's `dist/themes/*.css`, and the theme CSS that the docs site and `visor render` read.
  
  **New exports:**
  - `VISOR_CORE_DARK_SEMANTIC_ALIASES` maps alias to dark referent. It is pinned against `tokens.css`.
  - `generateSemanticAliasDecls` takes an optional `{ table }`.
  - `collectDeclaredProperties` takes an optional `{ exclude }` list of selectors.
  
  `MODE_DEPENDENT_SEMANTIC_ALIASES` is now derived from the dark table. Output for `:root`-scoped themes is unchanged.

## 0.28.0

### Minor Changes

- d30f5ca: Separator takes `label` (VI-671): text centred on a horizontal rule, with the rule drawn on both sides on the same `--border-default` token. A labelled separator is never decorative: it exposes `role="separator"` named by the label, so the word is read. `label` is ignored on a vertical separator. The rule reads the new `--separator-color` (`components.separator.color`), falling back to `--border-default`, so a borderless theme can keep it visible. New render fixtures: `separator` `default` / `labelled`.

## 0.27.0

### Minor Changes

- bf9af47: Input and NumberInput take `prefix` and `suffix` (VI-662): fixed text inside the field, in the same well as the value, in the secondary text colour. The value never runs under an affix at any length, clicking an affix focuses the input, and the affix is wired to the input with `aria-describedby` so it is described, not announced as the value. The native HTML `prefix` attribute is omitted from the props type and not forwarded; with an affix, `className` lands on the wrapper that draws the well. The well keeps its one edge on the shared `--control-edge-*` tokens, so `--control-edge-width: 0` turns it off; NumberInput's edge now reads those tokens too instead of a `border`. New theme-contract tokens `--input-affix-gap` and `--input-affix-color` (`components.input-affix.gap` / `color`). New render fixtures: `input` `prefix` / `suffix` / `both`, and `number-input` `default` / `prefix` / `suffix`.

## 0.26.0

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

## 0.25.0

### Minor Changes

- d5f49ac: Add `ActionRow` and `ActionRowList` (`npx visor add action-row`): one tappable list row that is a `button`, or an `a` through `asChild`, with a leading slot, a title, an optional second line and a trailing value, badge or caret. The row is at least 44px tall and has rest, hover, focus-visible, selected, open and disabled states, each reading a token. `selected` sets `aria-current` (`aria-selected` on option, tab, row, gridcell and treeitem roles) and draws a lifted fill with an inset edge at `--control-state-edge-width` (the width focus and invalid use), so `edges: off` keeps it. `ActionRowList` stacks rows in a `ul` with a hairline between them on `--hairline-width`. The trailing slot is non-interactive: a focusable element in it fires a development-only `console.warn`.
  
  The theme engine registers the `action-row` component-token family (`components.action-row.*`: `min-height`, `padding`, `gap`, `radius`, `hover-bg`, `open-bg`, `selected-bg`, `selected-edge-color`, `disabled-opacity`, `title-weight`, `line-color`, `leading-color`, `leading-size`, `trailing-color`) in the contract and both theme schemas, and `ActionRow` joins the `--hairline-width` consumers. Unbound themes render from the semantic surface ramp.
- 6952ae6: EmptyState gains `intent="error"` and a `fill` prop. A failed load now wears the empty-state layout: centred icon, heading and description, with the icon and heading in the destructive colour (`--empty-state-error-color` overrides it), `role="alert"` instead of `status`, and an unchipped icon unless `iconWrap` is set. `fill` stretches the empty state to its container and centres it both ways. ErrorPlacard stays for inline, in-card failures; both components' `when_to_use` now point at each other.
- a10f9f0: SaveStatus takes `status="syncing"`, for a first sync from an outside source writing rows the user did not type (`labels.syncing` overrides the word; the consumer sets it, `useAutosave` never emits it), and `unsavedAs="dot"`, which draws Unsaved as a dot alone while the label stays as visually hidden text in the live region, so the dot keeps an accessible name. New theme tokens `--save-status-syncing-color` (the Syncing ink) and `--save-status-dot-size`. The slot is now sized from content: as wide as the longest label (overrides included) in the theme's own font plus room for the retry mark, one width in every state, so a default label never truncates. `--save-status-width` still pins it and wins when set (its unbound fallback is now `auto`, was `7.5rem`).

## 0.24.0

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

## 0.23.0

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

## 0.22.0

### Minor Changes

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
- 45c9081: Button gets an icon-only size, `size="icon"` (VI-659): a square mark around one glyph — the glyph plus a hit-target pad on every side, so width always equals height.
  
  - **Tokens** — `components.button`: `icon-size` (glyph, 1rem), `icon-pad` (hit-target pad, `--spacing-2`), `icon-radius`, and `icon-ghost-color` (ghost ink at rest, secondary; hover comes up to primary).
  - **Accessible name** — an icon-only button renders no text, so it warns in development when it has no `aria-label` or `aria-labelledby`.
  - **Edges** — ghost draws no edge; the outline face uses the shared `control` edge, so `edges: off` removes it.

### Patch Changes

- 2feb025: New component: `InlineEdit` (VI-658), inline-editable text. It shows the text, then a pencil. A click or Enter turns it into an input in place, at the same size, so nothing moves.
  
  - **Commit and cancel.** Enter, blur and Tab commit the trimmed text through `onCommit`, and only when it changed. Escape restores the text.
  - **Defaults.** While `value` is empty, `defaultValue` shows, muted (`--text-tertiary`). Committing an empty string brings the default back.
  - **Typography from `as`.** `as` sets the element (`span`, `p`, `h1`–`h6`…), and the type comes with it, so a section title renames at its own heading size.
  - **Edges.** At rest, no edge. While editing, the input draws the shared `control` edge, so `edges: off` removes it. Focus keeps its own ring.
  - **The pencil is the icon Button's mark.** It reads `button.icon-size`, `icon-pad` (its hit target, which adds no line height) and `icon-ghost-color`, so the engine's component-token contract now lists InlineEdit as a consumer of those three tokens.

## 0.21.0

### Minor Changes

- a34153f: VI-648: a `scopePrefix` theme's semantic aliases now resolve against the theme, not visor-core's `:root` default.
  
  visor-core emits its semantic layer as indirections — `--chart-1: var(--color-primary-500)`, `--weight-heading: var(--font-weight-heading)` — declared on `:root`. Custom-property substitution resolves **where the property is declared**, so on a `scopePrefix` theme (the VI-368 body-class repaint pattern every Blacklight theme uses) those aliases never saw the theme's primitives on the scope selector. `body` inherited the already-substituted visor-core default and the theme was silently ignored.
  
  Measured on `blackout` + `--scope-prefix 'body.x'` before this change:
  
  ```
  --weight-heading  600        theme declares 700
  --weight-label    500        theme declares 400
  --chart-1         #3b82f6    stock blue on a monochrome theme
  --sidebar-bg      #f9fafb    theme declares #f5f5f5
  --skeleton-from   #f3f4f6    light gray on a dark theme
  ```
  
  VI-648 was filed on `--weight-heading` alone. An audit of every `--X: var(--Y)` alias in the emitted `tokens.css` found **48 of 114** with the same defect; the engine independently resolves the other 66 to concrete values and already emits those on the scope. `--skeleton-*` and `--chart-*` are consumed by shipped components, so the original "no visible effect" assessment did not hold.
  
  The nextjs adapter now re-declares the affected aliases on the scope selector inside `@layer visor-semantic`, which moves the substitution to the scope. The list is filtered on both sides, so it can never make output worse: an alias the theme declares itself is skipped (the theme's value is authoritative), and an alias whose referent the theme does not declare is skipped (inheriting visor-core's default is then correct).
  
  **`:root`-scoped output is byte-identical** — verified across all five stock themes. A `:root` theme declares its primitives on the same element visor-core aliases from, so substitution already sees them.
  
  **Consumers on a `scopePrefix` theme must re-run `visor theme apply` to pick this up**, since the fix is in generated CSS. No `.visor.yaml` changes are needed.
  
  New exports: `VISOR_CORE_SEMANTIC_ALIASES`, `collectDeclaredProperties`, `generateSemanticAliasDecls`.

## 0.20.0

### Minor Changes

- 938b39a: > **Republish (VI-646).** The work below merged in #716 but its changeset declared
  > `"@loworbitstudio/visor"` — the CLI — while the code it changed lives in `packages/theme-engine`.
  > Version Packages #718 released the CLI; `@loworbitstudio/visor-theme-engine` was never bumped, so this fix sat on
  > `main` unpublished. This entry re-declares it against the right package(s). No code changed.
  
  VI-638: `typography.scale` now multiplies the `--font-size-*` ramp it always claimed to, and it is the only mechanism that sets type size.
  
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
- 938b39a: > **Republish (VI-646).** The work below merged in #717 but its changeset declared
  > `"@loworbitstudio/visor"` — the CLI — while the code it changed lives in `packages/theme-engine` and `packages/tokens`.
  > Version Packages #718 released the CLI; neither `@loworbitstudio/visor-theme-engine` nor `@loworbitstudio/visor-core` was never bumped, so this fix sat on
  > `main` unpublished. This entry re-declares it against the right package(s). No code changed.
  
  VI-639: `--font-weight-semibold` is a step on the weight ramp again, not the theme's heading weight, and the `weights` array a theme declares is now authoritative.
  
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

## 0.19.0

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

## 0.18.0

### Minor Changes

- 06446b9: VI-616: ship a `visor-base` layer — token-to-page binding + element reset

  visor-core now owns the element-level baseline instead of leaving each consumer and each component to rediscover it.

  **New `visor-base` cascade layer.** Added as the FIRST (lowest-priority) entry in both mirrored `LAYER_ORDER` declarations, so a consumer's own unlayered `body {}` and every component `.module.css` beat it unconditionally, while author-origin styles still outrank the UA stylesheet.

  **New opt-in export `@loworbitstudio/visor-core/reset`** (`dist/reset.css`) — the _propagation_ half. `input, textarea, select, button, optgroup { font: inherit }`, global `box-sizing: border-box`, zeroed UA margin on form controls, button chrome normalisation, `img/svg/video` block sizing, and `appearance: none` for `input[type=search|number]`. It is a separate export: `.`, `./css`, `./tokens` and `./primitives` emit no element rules, so consumers relying on Tailwind preflight are byte-unchanged.

  **NextJS adapter now emits the _origination_ half** — a `@layer visor-base` block binding `font-family: var(--font-body)`, `color`, `background` and `font-size` to `body` (mirroring what the docs adapter has always done), plus the `@import "@loworbitstudio/visor-core/reset";` line for new scaffolds. Previously `--font-sans` was defined and bound to nothing, so `font: inherit` on a control faithfully propagated whatever the consumer hand-wrote. Opt out with `includeBaseLayer: false`.

  **New `missing-visor-base-layer` warning in `visor check design`** — fires when an app renders Visor form controls but imports neither the reset nor Tailwind preflight, and also when the _installed_ visor-core predates the `/reset` export (a file-existence test for `dist/reset.css`, not a version comparison). Honours `.visorrc.json` `disabledRules`.

  **Component sweep.** Removed 24 redundant `font-family: inherit` / `font: inherit` declarations across components and blocks, and reconciled the drifted variants: hardcoded `system-ui` fallbacks behind body-font tokens now fall back to `inherit`, and color-picker's hardcoded mono stack now routes through `var(--font-mono)`. The ~20 button-rendering components that were never patched need no patch. A new `element-defaults-owned-by-base` validator rule keeps it that way, deriving its native-control target set from the CLI's native map rather than a hardcoded path list.

## 0.17.1

### Patch Changes

- 7284be5: Add a machine-readable `color-scheme: dark-only | light-only | adaptive` brand-constraint field to the Visor theme schema (both schema JSON copies), runtime validation (`KNOWN_TOP_LEVEL_KEYS` + enum check), and types. Optional on `VisorThemeConfig`; always resolved to `adaptive` on `ResolvedThemeConfig` so existing themes (no field) behave unchanged. Complements `default-mode` (the runtime default) — `color-scheme` is authoritative for the brand-lock. Foundation for the downstream engine/extractor/gate work.
- 36fe7ee: Generate mode-correct CSS from a theme's `color-scheme` field (BO-55). `dark-only` pins the dark palette on the host selector (`:root` / `.{slug}-theme`) with `color-scheme: dark` and omits every `@media (prefers-color-scheme: dark)` / light block; `light-only` is the inverse (`color-scheme: light`); `adaptive` is byte-for-byte unchanged. Branches the core emitters (`generateLightCss` / `generateDarkCss` / `generateFullBundleCss`), both inlining adapters (`docs`, `nextjs`), the brand-passthrough emitter, and the brand-variants pipeline. This makes the "light-at-`:root`, dark-behind-`prefers`" shape — which shipped a white app on the dark-only Animal brand — ungeneratable for single-mode brands.
- 23a060c: Extractor now detects the source project's color-scheme and records it as the machine-readable `color-scheme` field on the generated config (BO-57), instead of losing the mode to a hand-written prose comment. A new `detectColorScheme()` helper resolves by priority: an explicit standard `color-scheme:` CSS declaration (excluding `--color-scheme` and `prefers-color-scheme`) wins over the dark-only-background heuristic, which wins over the `adaptive` default. `parseCSSDeclarations` stays scoped to custom properties. When an explicit declaration conflicts with the heuristic, the explicit value wins and an ambiguity warning is surfaced for the operator.
- 8b4d658: Add a deterministic `visor check theme-mode <path>` gate (BO-58). It reads a theme's declared `color-scheme` (`dark-only | light-only | adaptive`) and asserts the app-root background (`--surface-page`) luminance matches the declared mode — `dark-only` must render dark, `light-only` must render light, `adaptive` is skipped. Emits machine-readable JSON (`{ pass, mode, computed_bg, luminance, ... }`, surfacing the offending computed color on failure) for pipeline wiring, plus a human-readable mode. Reuses the theme engine's own resolution and its `getLuminance()` (now re-exported from the engine index) rather than reinventing luminance math or booting a browser. Catches the failure class where a dark-only brand ships a light app root — invisible to structural oracle/freeze gates.

## 0.17.0

### Minor Changes

- b61ffa4: Extend the `brand-strategy` block with the Phase 2 wave-1 fields (VI-541), mirroring the Phase 1 schema work in VI-505. All new fields are optional and additive, so existing brand records keep validating unchanged.

  - **Engine `BrandStrategy` type** gains optional `messaging` (message-house roof), `taglines`, `boilerplate` (short/long), `colorUsage` (allowed pairings), and `accessibility` (WCAG 2.1 AA standard + contrast targets), plus optional per-pillar `proof[]` (reasons-to-believe). New exported types: `BrandMessaging`, `BrandBoilerplate`, `BrandColorPairing`, `BrandColorUsage`, `BrandContrastTarget`, `BrandAccessibility`.
  - **Validation** (`validateBrandStrategy`) admits the five new top-level keys and applies deep per-field rules only when a field is present.
  - **Serialization** (`serializeBrandStrategy`) projects the new fields into the agent manifest's `brand_strategy` (all public; a `private` record still drops the whole strategy).
  - **Schema** — both `visor-theme.schema.json` copies (engine + docs) carry the new `$defs` and `brand-strategy` properties, byte-identical (schema-copies-sync).
  - **Manifest** — the CLI's emitted `brand_strategy` now carries the new public fields; `SerializedBrandStrategy` (re-exported in the manifest type) flows them through automatically.

## 0.16.0

### Minor Changes

- 2c85833: Add the `brand-strategy` top-level block to the Visor theme schema (VI-505) — the Brand Record as validated, serializable, theme-aware data: positioning, essence, personality, archetype, pillars, voice, tone, lexicon, core, and visibility. A sibling to the asset-only `brand` block (different lifecycle and consumer), present in both hand-maintained `visor-theme.schema.json` copies.

  Coherence-checked the way token drift is: every pillar `governs` a real token / component / meta-surface, and every `tone` key maps to a real UI state — invalid records fail validation. The block serializes into `visor-manifest.json` under `brand_strategy`, so an agent reads `voice.traits` / `tone.error` like a component's `when_to_use`; brands marked `visibility: private` are omitted from the public manifest. The block, its types, validators, and serializer are self-contained for a future `@loworbitstudio/visor-brand` extraction.

- aa8f0b5: Add `generateThemeFowtScript` to `@loworbitstudio/visor-theme-engine/fowt` (VI-527). A pre-paint script generator for the theme-identity (palette) axis, orthogonal to the dark/light `generateFowtScript` mode axis. It reads a stored theme name, validates it against a registered-theme allowlist (falling back to a default when unknown/absent/unreadable), stamps a configurable attribute (default `data-theme-name`) on `<html>`, and toggles `disabled` across inlined `style[data-theme-css]` elements. ES5-safe, mirroring the existing FOWT conventions, so both axis scripts can share one `<head>`.

### Patch Changes

- 93a7fff: Remove private-brand artifacts from the public repo (VI-528). The `theme batch-apply-flutter` generator and CLI help text no longer reference private theme names, and the theme schema's display-label example is genericized. No behavior changes — `packages/visor_themes` now ships only the five stock themes, and the committed Flutter example is generated from the stock Space theme instead of a client theme.

## 0.15.1

### Patch Changes

- 6ecc8b0: Reconcile the two hand-maintained `visor-theme.schema.json` copies (docs + theme-engine) so they are byte-identical, and add a `schema-copies-sync` validate rule that fails CI the moment they drift again. The engine copy is the source of truth (VI-502 D1); the docs copy now mirrors it. Drops the stale typography `if/then` org-required fossil (superseded by the runtime `cdn-overrides` org exemption) and adopts the more accurate `family`/`source` font-field descriptions in the published schema.

## 0.15.0

### Minor Changes

- ae20cf5: Theme engine: derive interactive `*-text` colors from the paired `*-bg` luminance instead of hardcoding white, with new theme-level `text-on-light` / `text-on-dark` defaults (theme-overridable; per-token overrides still win). The contrast validator now checks every interactive `*-text` vs `*-bg` pair (both modes) and reads post-override `interactive-*-bg` values, so a bright brand button bg with white text (e.g. ENTR mint) now raises a WCAG_CONTRAST warning (VI-375).
- 0121320: Add a 6-tier letter-spacing ramp to typography tokens (VI-447). The theme schema's
  `typography.letter-spacing` block now accepts `xl | lg | md | sm | xs | tight` and the
  engine emits a matching `--letter-spacing-{xl,lg,md,sm,xs,tight}` ramp, resolved per
  theme (em-based defaults: xl `0.16em` → tight `-0.01em`, with `md` anchored at `0.05em`).

  Additive and back-compatible: the legacy triad keys stay valid input and fold onto the
  ramp (`normal`→md, `wide`→lg, `tight`→tight), and the engine still emits
  `--letter-spacing-normal` (= md) plus a new `--letter-spacing-wide` (= lg) alias, so
  existing consumers resolve unchanged. Editorial themes can now carry a coherent rem-based
  letter-spacing system that the previous `tight | normal | wide` triad could not express.

- a356625: The `nextjs` theme adapter now emits the full `visor-semantic` cascade layer (VI-453).
  It outputs all 38 semantic aliases — intent shortcuts (`--primary`, `--accent`,
  `--success`, `--warning`, `--destructive`, `--info`, `--primary-text`), hairlines
  (`--hairline`, `--hairline-strong`), surface/text extensions (`--surface-screen`,
  `--surface-elev`, `--text-muted`), and discrete pixel scales (`--text-{11..48}`,
  `--space-{1..16}`) — reusing the same generators the `docs` adapter consumes. Mode
  scoping mirrors the docs adapter: `html:not(.dark)` for light, `html.dark`
  (+ `prefers-color-scheme: dark`) for dark; discrete scales emit unconditionally in
  `:root`.

  **Consumer impact:** themes generated via `npx visor add theme` now ship a populated
  `visor-semantic` layer. Consumers who declared a bridge `:root` block to fill these
  aliases can delete it after regenerating their theme CSS against this release.

## 0.14.0

### Minor Changes

- b256dd9: Pass-through brand tokens (VI-493). Unrecognized `overrides` keys are no longer
  silently dropped — they now emit as bare `--<key>` custom properties inside
  `@layer visor-brand` in both the nextjs and docs adapters, with mode-specific
  values (light keys under the light selector, dark keys under the dark toggle +
  `prefers-color-scheme` media query). This ends the dual-source-of-truth between
  `.visor.yaml` and hand-maintained `:root` blocks. New public API:
  `collectBrandPassthrough`, `hasBrandPassthrough`, and the `BrandPassthrough`
  type. Dev builds emit a fail-loud sentinel comment naming every pass-through
  token and render any unresolved (empty) value as a bright `#ff00ff` sentinel
  color. The `UNKNOWN_OVERRIDE_KEY` validation message now describes the
  pass-through behavior.
- cb9a6dc: Adds a `--strict-dark` flag to `visor theme validate` that promotes `DARK_LIGHT_PARITY` warnings and missing `colors-dark.neutral` entries from non-blocking warnings to blocking errors. This enforces the "always both modes" authoring convention — every theme that sets `colors.neutral` must also set `colors-dark.neutral` to prevent brand-identical dark mid-surfaces across unrelated themes. The flag is opt-in today; flip to default in CI after all convergent themes supply their dark neutral. Documentation added to the theme authoring guide and CLI reference.

### Patch Changes

- cec4a8d: Four independent correctness fixes from the architecture audit: `visor-theme.schema.json` (both copies) now declares `label` and `default-mode` properties so themes using these fields pass JSON Schema linting; the docs adapter's `prefers-color-scheme: dark` media queries now use the correct triple-negation selector (`:not(.light):not(.theme-light):not([data-theme="light"])`) so the light-mode escape-hatch actually works; the private-theme generator threads `defaultMode` from the YAML `default-mode` field through `PrivateThemeEntry` so the switcher can force a theme's preferred color mode on activation; and `--primary-text` in the intent group is now a single-source alias of `var(--interactive-primary-text)` eliminating the duplicated constant while preserving per-theme overrides.

## 0.13.0

### Minor Changes

- 4d5de2d: Add `animated` as a first-class, optional, SVG-only brand slot. Themes may declare `brand.animated` (a self-contained animated SVG); the engine emits mode-scoped `--brand-animated` / `-light` / `-dark` CSS vars. The slot is optional (no Visor default — stock themes emit nothing) and SVG-only (validation rejects non-SVG formats and non-`.svg` paths). Unblocks the docs Visual Explorer animated render (VI-488) and BO-46.

## 0.12.0

### Minor Changes

- fe490fd: VI-470 feat: brand block in theme schema + visor-brand layer emit.

  Adds a `brand` block to the Visor theme schema and a brand subsystem modeled on the fonts subsystem. Themes can declare per-slot brand assets (`logo`, `brandmark`, `wordmark`, `monochrome`, `favicon`, plus `custom` slots); the engine emits mode-scoped `--brand-{variant}` CSS variables (with explicit `-light`/`-dark` forced-mode aliases) and per-variant `clearSpace`/`aspectRatio` tokens into a dedicated `visor-brand` cascade layer, ordered immediately after `visor-semantic`.

  Phase 1 (no CDN): `source: local` resolves to `public/`-relative paths. Stock themes that omit a `brand` block fall back to the Visor default brand. The shared `LAYER_ORDER` declaration in both the theme-engine adapters and `visor-core` gains `visor-brand` for cascade consistency.

### Patch Changes

- c7a06c2: VI-480 fix: correct `DEFAULT_VISOR_BRAND` asset paths to match the shipped VI-469 SVGs.

  The default brand emitted `--brand-*` URLs for `logo.svg` / `brandmark.svg` / `wordmark.svg` / `monochrome.svg` / `favicon.svg`, but the VI-469 asset set ships `visor-logo-light.svg` / `visor-logo-dark.svg` / `visor-brandmark.svg` / `visor-wordmark-{light,dark}.svg` / `visor-monochrome.svg` — so every default-brand var 404'd for stock themes. Repoints all five slots to the real filenames (brandmark and monochrome are single-file marks), adds a `visor-favicon.svg` source (the Visor symbol), and corrects per-variant `aspectRatio` tokens to the actual SVG viewBoxes (logo `1269.97 / 540`, wordmark `1100 / 316`, monochrome `2210 / 636`).

## 0.11.0

### Minor Changes

- ae3a711: VI-478: emit brand soft/glow/strong + status-soft alpha-overlay tokens

  Add `interactive-primary-soft`, `interactive-primary-glow`, `interactive-primary-strong`
  to the interactive semantic map and `surface-success-soft`, `surface-warning-soft`,
  `surface-error-soft` to the surface map. These BL-193 alpha-overlay families were
  previously present in theme overrides but absent from the semantic map, so
  `applyOverrides` silently dropped them and they emitted no CSS under any theme.

  soft/glow default to a theme-tracking `color-mix()` of the corresponding color
  (distinct from the OPAQUE `surface-*-subtle` tints); `strong` is a solid lightened-brand
  emphasis color. Themes pin exact values via `overrides`. The status-soft keys are
  prefixed (`surface-*-soft`) so they route through the surface map. Clears the
  `UNKNOWN_OVERRIDE_KEY` warnings for these families.

## 0.10.0

### Minor Changes

- 0abb273: VI-451 feat: semantic alias surface (intent, hairline, discrete scales).

  Adds an engine-wide alias layer on top of the existing primitive ramp so consumers can reference brand/feedback colors, alpha-based hairlines, and discrete pixel-named scales without redeclaring a parallel token surface. All new aliases emit into the `visor-semantic` cascade layer (declared but previously empty) so consumer overrides in app-globals still take precedence.

  New tokens — 38 total — emitted by every theme:

  - Bare-name intent (shadcn convention): `--primary`, `--primary-text`, `--accent`, `--success`, `--warning`, `--destructive`, `--info`
  - Alpha hairlines: `--hairline`, `--hairline-strong`
  - Surface extensions: `--surface-screen`, `--surface-elev`
  - Text extension: `--text-muted`
  - Discrete font-size aliases: `--text-{11,13,14,16,20,24,32,40,48}`
  - Discrete 4px-grid space aliases: `--space-{1..16}`

  Themes pin per-mode values via flat-key overrides (e.g. `primary: "#6BEBA5"`); bare `primary` resolves to the new `intent` group while prefixed `text-primary` continues to route to the text group — no collision with existing tokens. Discrete scale values are mode-agnostic; `--space-N` derives from `spacing.base` so a theme with a non-default base gets a proportional scale.

  Engine ships with derived defaults so every theme picks up the alias surface automatically. Theme-specific values flow through the existing `overrides.{light,dark}` path. Surfaces the gap [VI-451](https://linear.app/low-orbit-studio/issue/VI-451) flagged from the admin-ui organization-management reference build — consumers can now `var(--surface-card)`, `var(--primary)`, `var(--hairline)`, `var(--text-14)`, etc. directly.

  Drive-by: engine schema now accepts opt-in `motion.easing-overshoot` for themes that want bouncy entrances (emitted as `--motion-easing-overshoot` only when set, so the default token surface is unchanged for themes that don't opt in).

## 0.9.0

### Minor Changes

- 36b4b26: VI-445 feat: per-theme CDN routing for `source: visor-fonts`.

  Themes can now declare `typography.cdn-overrides.visor-fonts` to route their licensed-font URLs at a project-owned bucket instead of the shared `fonts.visor.design`. When the override is in play, the per-slot `org` may be empty (the override CDN encodes the project namespace), and resolution emits `{cdn}/{slug}/{prefix}-{weight}.woff2`. Preconnect hints deduplicate per unique CDN. Schema validation relaxes the `org` requirement only when an override is set and rejects empty override URLs.

  This unblocks Knowmentum's Hoefler Gotham bucket (EULA-mitigation CORS scoped to knowmentum.ai origins) and the same pattern for any future Lineto/Hoefler-style font under a theme-specific license. Themes without an override resolve to `fonts.visor.design` exactly as before — fully backwards compatible.

## 0.8.1

### Patch Changes

- 8bd7a00: chore(theme-engine): add Gotham weight alias (400 → Book)

  Hoefler's Gotham uses "Book" instead of "Regular" at weight 400. Light (300) and Medium (500) match `WEIGHT_NAMES` defaults. Knowmentum theme consumes Gotham via the visor-fonts CDN; this alias makes `fonts.visor.design/low-orbit-studio/gotham/Gotham-Book.woff2` resolve.

- 98d6a9b: VI-420 feat: theme validator catches override-incompleteness — would have caught VI-417.

  `validate()` in `packages/theme-engine/src/validate.ts` now emits `INCOMPLETE_OVERRIDE` warnings when a theme manifest declares `overrides.light` with a `surface-page` or `surface-card` override (signaling inverted always-dark light treatment) but omits the leak-prone semantic tokens that the engine would otherwise resolve to bright light-mode defaults.

  The required set covers text (4), surface (20), border (4), and interactive (7) tokens whose engine defaults leak on inverted themes. Saturated brand/status tokens are excluded — their defaults render correctly across modes.

  Trigger is narrowed to `surface-page` / `surface-card` overrides specifically (D1's literal "text-_ or surface-_" rule false-positives on light-bg themes that stylistically tweak text alphas like modern-minimal, neutral, space). Dark-mode completeness is intentionally out of scope — engine dark defaults are already dark and rarely leak symmetrically.

  Severity: WARNING (D3) — non-blocking. Operators may have intentional reasons for partial overrides, and emerging themes shouldn't be blocked.

  Live verification:

  - `npx visor theme validate themes/blackout.visor.yaml` → 0 INCOMPLETE_OVERRIDE warnings (post-VI-417 baseline is clean).
  - Pre-VI-417 Blackout fixture → 19 INCOMPLETE_OVERRIDE warnings, exactly matching the tokens VI-417 added.
  - modern-minimal, neutral, space → 0 INCOMPLETE_OVERRIDE warnings (no false positives).
  - borderless → 25 warnings (true positive — same class of bug as pre-VI-417 Blackout, follow-up).

## 0.8.0

### Minor Changes

- dc9a96d: VI-368: add `--scope-prefix` option to the nextjs theme adapter.

  `visor theme apply --adapter nextjs` now accepts an optional `--scope-prefix <selector>` flag that wraps all generated CSS under the supplied selector instead of `:root`. This enables the body-class repaint pattern that `/lo-prototype-to-visor` Phase 3 prescribes, where multiple themes coexist on a page and swap via a body class (e.g. `body.blacklight-theme`).

  **Behavior when `--scope-prefix 'body.blacklight-theme'` is set:**

  - Primitives + light tokens emit under `body.blacklight-theme { ... }` instead of `:root { ... }`.
  - The manual-toggle dark block scopes to the composed selectors `body.blacklight-theme.dark`, `body.blacklight-theme.theme-dark`, `body.blacklight-theme[data-theme="dark"]` — matching the body-class + `html.dark` dual-toggle pattern used by R2's `body.entr-theme` / `body.blackout-theme`.
  - The `@media (prefers-color-scheme: dark)` block composes the prefix with the existing `:not(.light)` guards: `body.blacklight-theme:not(.light):not(.theme-light):not([data-theme="light"])`.

  **Backward compatible.** When `--scope-prefix` is omitted, output is unchanged (`:root` selectors), so existing setups continue to work without modification.

  New programmatic option `NextJSAdapterOptions.scopePrefix?: string` on `nextjsAdapter()` for callers using the adapter directly. The same prefix is threaded through `generatePrimitivesCss`, `generateLightCss`, and `generateDarkCss` via an optional `options.scopePrefix` parameter on each.

### Patch Changes

- 9fac26a: VI-373 fix: register `PP Model Sans` in `FONT_WEIGHT_ALIASES`.

  `FONT_WEIGHT_ALIASES` (in `packages/theme-engine/src/fonts/font-aliases.ts`) had entries for `PP Model Mono` and `PP Model Plastic` mapping weights 400 → `Book` and 800 → `Super`, but was missing `PP Model Sans`. Result: `buildVisorFontUrl` generated `PPModelSans-Regular.woff2` and `PPModelSans-ExtraBold.woff2` — both 404 on the Visor font CDN, where the real files are `-Book.woff2` and `-Super.woff2` (Pangram-Pangram's PostScript naming).

  Net effect on the Blacklight Underground theme: every `--font-sans` slot at weight 400 or 800 silently failed `@font-face` loading. Because the Underground stack is `"PP Model Sans [blacklight-underground]", "PP Model Sans"` with no terminal generic fallback by design (VI-354), the browser fell through to its default (Times) instead of rendering Sans. Visible in the docs sidebar and any non-display text driven by `--font-sans`.

  Fix is a three-line addition mirroring the existing Mono/Plastic entries. Test coverage in `font-aliases.test.ts` extended to assert `lookupFontWeightAlias` resolves Sans at 400/800 and `buildVisorFontUrl` emits the correct `PPModelSans-Book.woff2` / `PPModelSans-Super.woff2` URLs.

## 0.7.0

### Minor Changes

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

## 0.6.0

### Minor Changes

- 74627cc: VI-354 fix: scope cross-theme `@font-face` declarations by aliasing the family name per theme so co-loaded themes don't overwrite each other's per-theme properties (e.g. `size-adjust`).

  When two themes that share a visor-fonts family (e.g. both reference `PP Model Mono`) declared different `typography.scale` values, the generated `@font-face` blocks collided globally — the later-declared theme's `size-adjust` silently overrode the earlier theme's for shared weights, corrupting typography rendering in the earlier theme without warning.

  The fix aliases each theme's visor-fonts `@font-face` family as `"{family} [{theme-slug}]"` in both the docs and nextjs adapters. The theme's `--font-*` CSS vars now list the aliased name first with the bare family as a fallback, so DevTools surface the alias for debugging and the cascade has a graceful-degradation hint. No `.visor.yaml` changes required — the fix is contained in the engine's CSS emitter.

  **Consumer migration note:** The engine no longer emits an `@font-face` block for the bare family name. Consumer CSS that hardcodes `font-family: "PP Model Mono"` (or any bare visor-fonts family name) will no longer load that font — the browser falls through to system fonts. **Always reference fonts through `var(--font-heading)` / `var(--font-sans)` / `var(--font-mono)` / etc.** The bare family in those stacks is a fallback hint, not a registered font.

  Affects: themes that share a visor-fonts family across multiple co-loaded themes will start emitting aliased `@font-face` family names. Themes using only Google Fonts or local fonts are unaffected.

- 821c491: VI-355 fix: respect `typography.heading.family` in the docs adapter.

  The docs adapter previously hard-aliased `--font-heading: var(--font-sans);`, silently overriding the theme's heading slot. Every other adapter (`generate-css.ts`, `adapters/deck.ts`, `fonts/pipeline.ts`) already read from `config.typography.heading.family`; the docs adapter — the one operators actually visually verify themes against — was the lone outlier. Themes like Blacklight that intentionally pair a display family for headings with a different body family rendered the wrong font in the docs Typography specimen as a result.

  The docs adapter now emits `--font-heading` from `config.typography.heading.family` (falling back to `body.family` when no heading slot is defined), routed through the same alias-aware `fontStack()` helper used elsewhere so VI-354's per-theme `@font-face` aliasing still applies. Themes without an explicit heading slot keep the previous behavior because the engine's defaults resolve heading and body to the same family.

- 167860f: VI-358 fix: route Satoshi (and Monaspace Neon for Space) through the visor-fonts CDN for stock themes that were shipping `--font-*` overrides without matching `@font-face` blocks. Adds a build-time `validateFontCoverage` validator that catches future drift.

  Stock themes Blackout, Borderless, and Space declared `--font-*: Satoshi` (and Space also `--font-mono: Monaspace Neon`) with no matching `@font-face` because neither font is in the Google Fonts catalog, so the resolver fell through to `source: local` which emits a commented-out placeholder instead of a real `@font-face`. On any machine without Satoshi installed locally — i.e. every visitor to visor.design who isn't the operator — the browser silently fell back to system-ui.

  The `.visor.yaml` files now carry `source: visor-fonts` + `org: low-orbit-studio` annotations on the affected slots, so the engine emits real `@font-face` URLs pointing at `fonts.visor.design`. The schema and resolver were extended so `typography.mono` accepts the same `weight | weights | source | org` fields as the other slots; previously only `family` was allowed, which forced custom mono fonts into the same broken fall-through path.

  New `validateFontCoverage(css)` in `@loworbitstudio/visor-theme-engine` scans emitted CSS and errors when any `--font-*` declaration names a custom family with no matching `@font-face` (or Google Fonts `@import`). Wired into `visor theme sync` and `generate-private-themes.mjs` so any new theme that drifts back into the broken state fails the build immediately.

  Operator follow-up (out of this changeset):

  - Upload Satoshi (Regular/Bold) and Monaspace Neon (Regular) to R2 under `low-orbit-studio/{satoshi,monaspace-neon}/` via `npm run fonts:add`. Until then the new `@font-face` URLs return 404 and browsers still fall back — but the structural fix is correct and the validator passes.
  - Satoshi license check for public CDN distribution.

- cb3c72e: VI-359 feat: add `fontshare` source type for typography slots, and migrate Blackout, Borderless, and Space (heading + body) to it. Resolves the license blocker on the VI-358 follow-up: Indian Type Foundry's Fontshare EULA (the license shipped with Satoshi) forbids public CDN re-hosting in §02, so the visor-fonts CDN path was not a viable distribution channel for Satoshi. Fontshare's own hosted API is the licensor-controlled channel and is explicitly permitted by the EULA.

  The new `source: fontshare` (no `org:` required) emits `@import url("https://api.fontshare.com/v2/css?f[]=<slug>@<weights>&display=swap")` at the top of the theme's CSS — Fontshare's response ships the real `@font-face` blocks, so the engine doesn't need to fabricate them. The `validateFontCoverage` validator was extended to recognize Fontshare `@import` URLs (alongside Google Fonts `@import`) as legitimate font-face coverage, mapping the lowercase-hyphenated slug back to the title-cased CSS family.

  Behavior is additive: themes still on `source: visor-fonts` (e.g. Space's Monaspace Neon) are unchanged; the new source type is opt-in per slot. Per-theme `@font-face` aliasing (VI-354) is not applied to fontshare sources because all themes sharing a family share Fontshare's hosted `@font-face` blocks — the browser dedupes by URL and the weights union naturally across themes.

  Wisdom captured at `docs/wisdom/W026-satoshi-license-forbids-public-cdn.md` for the license reading and the generalizable rule: read the EULA before adding a font to a CDN namespace under `npm run fonts:add`.

  Operator follow-up:

  - Companion PR in `visor-themes-private` migrates Strata's Satoshi slots from `source: visor-fonts` to `source: fontshare`.
  - Monaspace Neon (OFL-licensed) remains a candidate for the visor-fonts CDN; the upload (and any cross-machine smoke retest) is independent of this change.

## 0.5.0

### Minor Changes

- e61b904: VI-352 — Add per-family weight-name alias registry for visor-fonts CDN URL builder.

  Foundries like Pangram Pangram ship non-standard PostScript names (e.g. `Book` for the regular weight, `Super` for the heaviest). The new `font-aliases.ts` module maps `family → weight → PostScript suffix`; `buildVisorFontUrl()` consults the registry before falling back to the standard `WEIGHT_NAMES` table. Seeded with PP Model Mono and PP Model Plastic (`400 → Book`, `800 → Super`).

  No behavior change for any family not listed in the registry — Google-Fonts-style PostScript names continue to resolve through the existing table.

## 0.4.2

### Patch Changes

- c621d04: Fix neutral-ramp lightness interpolation: replaced the `-1` placeholder in `LIGHTNESS_TARGETS[500]` with `0.55` (Tailwind gray-500's OKLCH L) so `computeLightness()` produces well-distributed ramps for any input neutral, not just inputs that coincidentally land near L≈0.55. Removes dead `anchorShade === 600` branches (every role anchors at 500). Affects auto-derived `neutral.50–neutral.950` shades for themes that don't override neutrals explicitly; neutral.200–500 now land in proper gray territory instead of being pushed toward near-white.
- 8f444af: Rebalance `SEMANTIC_TEXT_MAP` so the auto-derived text scale clears WCAG AA contrast by default for any reasonable input neutral. `text-secondary` now maps to neutral 700/300 (light/dark) and `text-tertiary` to neutral 600/400 — both fixed-L shades. Previously `text-tertiary` landed on neutral 400 (L 0.65), giving ~3.5:1 contrast on white and forcing every stock theme to override the entire text scale. `text-primary` (900/50) and `text-disabled` (300/600) are unchanged. Stock themes (`neutral`) drop their defensive text overrides; `modern-minimal`, `blackout`, and `space` keep theirs as intentional brand language. Borderless dark text-secondary contrast improves from 2.96:1 to 6.77:1.
- 1b5c01a: Expand the runtime contrast validator (`checkContrastWarnings` in `validate.ts`) to check WCAG AA contrast for all standard text levels (`text-primary`, `text-secondary`, `text-tertiary`) and status text levels (`text-error`, `text-warning`, `text-success`, `text-info`) against `bg` and `surface` in both light and dark modes. Coverage expanded from 4 checks to 28 per theme. The validator now drives token values through the same semantic pipeline consumers render (`generatePrimitives` + `assignSemanticTokens` + `applyOverrides`), so theme-specific neutrals and overrides are respected instead of hardcoded `#111827` / `#f9fafb` proxies. `text-disabled` remains exempt per WCAG 1.4.3 Note; `text-link`, `text-link-hover`, `text-inverse`, `text-inverse-secondary` are out of scope (rendered on contextual / inverted surfaces). Theme authors iterating on `.visor.yaml` will now catch tertiary/secondary/status text contrast failures during validation instead of in production.

## 0.4.1

### Patch Changes

- 33f4853: Republish to include `flutterAdapter` export. The 0.4.0 tarball was stale — the local source had added `flutterAdapter` to `adapters/index.ts` but the published artifact did not include it, breaking `@loworbitstudio/visor@0.5.0` (which depends on `^0.4.0`) at import time.

## [Unreleased]

## [0.3.0] - Initial release

### Added

- Initial release of the Visor theme engine for building and distributing design system themes.

## 0.1.0 — Initial Release

### Themes

- **ENTR theme** — First extracted production theme from client project (VI-115)
- **Stock vs custom theme separation** — `themes/` directory split into stock (shipped) and custom (gitignored, consumer-owned) (VI-148)
- **Docs adapter** — `docsAdapter` for registering themes in the fumadocs site (VI-121)
- **Dark-first color scale** — Brand anchor at 500; dark/light scale generated separately to avoid wash-out (VI-152 + subsequent)
- **Label, group, and default-mode fields** — Theme metadata extended for registry and UI display

### Typography

- **Display font slot** — `.visor.yaml` typography section supports a dedicated display font separate from body (VI-118)
- **Font scale adjust** — `size-adjust` on `@font-face` declarations for themes with non-1 typography scale

### Infrastructure

- **Validator hardening** — Dark/light parity warnings; hooks/patterns/registry rule enforcement (VI-152)
- **License & package metadata** — MIT license, keywords, homepage, repository fields (VI-111)
- **npm audit clean** — Resolved all audit vulnerabilities at time of release (VI-108)
- **Removed broken `./fonts` subpath** — Dropped non-functional subpath export that caused resolution errors in consumers (VI-145)
