/**
 * Component-scoped theme-bindable token contract (VI-625).
 *
 * Visor themes have always been able to repaint the Tier-1 semantic surface
 * (`--surface-*`, `--text-*`, `--border-*`, `--interactive-*`). That is enough
 * to make an admin UI *functional*, but not enough to make it *look like one
 * thing*: nothing stopped a page inventing its own table-header treatment, its
 * own chip tracking, its own filter-bar padding. The AN-366 Fidelity-Mirror
 * retro measured the result — 247 element categories across 13 families whose
 * inconsistency traced to the substrate, not to any one component.
 *
 * This module is the answer: a **contract**, not new components. For every
 * family in the admin kit it names the component-scoped custom properties a
 * theme may bind, and — critically — the Tier-1 expression each one falls back
 * to when the theme is silent.
 *
 * ## The two invariants
 *
 * 1. **Unbound renders identically.** Every token is consumed by its component
 *    as `var(--<token>, <fallback>)` where `<fallback>` is byte-for-byte the
 *    expression that shipped before the token existed. A theme that binds
 *    nothing is pixel-identical to a theme from before this contract.
 * 2. **Bound changes everything at once.** A theme that binds a token retunes
 *    every consuming surface in one place, instead of each page re-deriving the
 *    look in local CSS.
 *
 * Both are enforced by tests, not prose — see
 * `components/ui/__tests__/component-token-contract.test.ts`.
 *
 * ## Authoring
 *
 * ```yaml
 * # my-theme.visor.yaml
 * components:
 *   table:
 *     head-height: "2.5rem"
 *     head-text-transform: uppercase
 *     head-letter-spacing: "0.06em"
 *     head-bg:
 *       light: "#f7f7f8"
 *       dark: "#141418"
 *   chip:
 *     md-font-size: "11px"
 *     letter-spacing: "0.04em"
 * ```
 *
 * A bare string binds both modes; `{ light, dark }` binds them independently.
 *
 * ## Prior art
 *
 * VI-620 / VI-621 did exactly this for the dialog substrate
 * (`--dialog-form-panel-border`, `--field-control-bg`, `--input-*`) and the
 * field language stayed consistent across all twelve modals. This extends the
 * same move to the page-level families. D3 additionally promotes the Playbook's
 * admin-ui Tier-2 treatment layer
 * (`design-prototypes/admin-ui/audits/admin-ui-theme-portability.md`) from prose
 * in an audit doc to a first-class bindable contract.
 *
 * NOTE: this module is intentionally dependency-free (pure data + types) so it
 * can be imported from the engine, from repo-root component tests, and from
 * docs tooling without pulling in the pipeline.
 */

/** A single consuming declaration of a component-scoped token. */
export interface ComponentTokenConsumer {
  /** Repo-relative path of the CSS module that reads the token. */
  file: string;
  /**
   * The exact fallback expression the component uses, i.e. the `X` in
   * `var(--token, X)`. `null` means the token is read bare (`var(--token)`)
   * because a default is supplied elsewhere — visor-core's `visor-semantic`
   * layer for the `--sidebar-*` palette roles.
   */
  fallback: string | null;
}

/** One theme-bindable, component-scoped custom property. */
export interface ComponentTokenSpec {
  /** Key under `components.<family>` in `.visor.yaml`. */
  key: string;
  /** The CSS property (or properties) the token drives — documentation only. */
  property: string;
  /** What binding this token achieves, in one line. */
  description: string;
  /**
   * Every place a Visor component reads this token. An empty array marks an
   * **emit-only role**: the engine can emit it so a generated theme carries it,
   * but the consumer is a pattern shell (the admin-ui prototype layer), not a
   * Visor component.
   */
  consumers: ComponentTokenConsumer[];
  /** Recommended value for an emit-only role, for the docs table. */
  recommended?: string;
}

/** A family of component-scoped tokens a theme can bind as a unit. */
export interface ComponentTokenFamily {
  /** Key under `components:` in `.visor.yaml`. */
  family: string;
  /**
   * Custom-property prefix. The emitted name is `--<prefix>-<key>`.
   * Every family declares one — there are no verbatim-key families.
   */
  prefix: string;
  /** One-line summary for the docs page. */
  description: string;
  tokens: ComponentTokenSpec[];
}

/** Emitted custom-property name (without the leading `--`) for a family key. */
export function componentTokenName(family: ComponentTokenFamily, key: string): string {
  return `${family.prefix}-${key}`;
}

const TABLE = "components/ui/table/table.module.css";
const DATA_TABLE = "components/ui/data-table/data-table.module.css";
const CHIP = "components/ui/chip/chip.module.css";
const STATUS_DOT = "components/ui/status-dot/status-dot.module.css";
const OFFLINE_BANNER = "components/ui/offline-banner/offline-banner.module.css";
const BADGE = "components/ui/badge/badge.module.css";
const STATUS_BADGE = "components/ui/status-badge/status-badge.module.css";
const FILTER_BAR = "components/ui/filter-bar/filter-bar.module.css";
const PAGE_HEADER = "components/ui/page-header/page-header.module.css";
const EMPTY_STATE = "components/ui/empty-state/empty-state.module.css";
const BANNER = "components/ui/banner/banner.module.css";
const SIDEBAR = "components/ui/sidebar/sidebar.module.css";
const TABS = "components/ui/tabs/tabs.module.css";
const SKELETON = "components/ui/skeleton/skeleton.module.css";
const SPINNER = "components/ui/spinner/spinner.module.css";
const STEPPER = "components/ui/stepper/stepper.module.css";
const CHECKBOX = "components/ui/checkbox/checkbox.module.css";
const INPUT = "components/ui/input/input.module.css";
const SEPARATOR = "components/ui/separator/separator.module.css";
const ALERT = "components/ui/alert/alert.module.css";
const NUMBER_INPUT = "components/ui/number-input/number-input.module.css";
const TEXTAREA = "components/ui/textarea/textarea.module.css";
const SELECT = "components/ui/select/select.module.css";
const SWITCH = "components/ui/switch/switch.module.css";
const TAG_INPUT = "components/ui/tag-input/tag-input.module.css";
const FILE_UPLOAD = "components/ui/file-upload/file-upload.module.css";
const BUTTON = "components/ui/button/button.module.css";
const FIELD = "components/ui/field/field.module.css";
const TEXT = "components/ui/text/text.module.css";
const INLINE_EDIT = "components/ui/inline-edit/inline-edit.module.css";
const SAVE_STATUS = "components/ui/save-status/save-status.module.css";
const SEGMENTED_CONTROL = "components/ui/segmented-control/segmented-control.module.css";
const LAYER_CHART = "components/ui/layer-chart/layer-chart.module.css";
const PROPORTION_BAR = "components/ui/proportion-bar/proportion-bar.module.css";
const TOGGLE_GROUP = "components/ui/toggle-group/toggle-group.module.css";
const RADIO_GROUP = "components/ui/radio-group/radio-group.module.css";
const REACH_RINGS = "components/ui/reach-rings/reach-rings.module.css";
const PROGRESS_RING = "components/ui/progress-ring/progress-ring.module.css";
const TOOLTIP = "components/ui/tooltip/tooltip.module.css";
const ACTION_ROW = "components/ui/action-row/action-row.module.css";
const DIALOG_FIELD = "blocks/dialog-field/dialog-field.module.css";
const ADMIN_SHELL = "blocks/admin-shell/admin-shell.module.css";
const BILLING_SLIDER = "components/ui/billing-slider/billing-slider.module.css";
const RESIZABLE_SPLIT = "components/ui/resizable-split/resizable-split.module.css";
const SCROLL_HINT = "components/ui/scroll-hint/scroll-hint.module.css";
const DIALOG = "components/ui/dialog/dialog.module.css";
const POPOVER = "components/ui/popover/popover.module.css";
const STAT_CARD = "components/ui/stat-card/stat-card.module.css";
const KEY_VALUE_LIST = "components/ui/key-value-list/key-value-list.module.css";
const CARD = "components/ui/card/card.module.css";
const RICH_TEXT = "components/ui/rich-text/rich-text.module.css";

/** Shorthand for the common single-consumer case. */
function at(file: string, fallback: string | null): ComponentTokenConsumer[] {
  return [{ file, fallback }];
}

/** Shorthand for a token every listed file reads with the same fallback. */
function each(files: string[], fallback: string): ComponentTokenConsumer[] {
  return files.map((file) => ({ file, fallback }));
}

// ─────────────────────────────────────────────────────────────────────────────
// D2 priority order — table · chip/status badge · filter bar · page header ·
// empty state · banner · sidebar/nav item · tabs · skeleton · spinner — then
// the D3 Tier-2 admin-ui treatment layer.
// ─────────────────────────────────────────────────────────────────────────────

const tableFamily: ComponentTokenFamily = {
  family: "table",
  prefix: "table",
  description:
    "Table head, row and cell treatment. The retro measured the same header cell rendered four ways across one admin app; binding this family pins it once.",
  tokens: [
    { key: "font-size", property: "font-size", description: "Base table type size.", consumers: at(TABLE, "var(--font-size-sm, 0.875rem)") },
    { key: "text-color", property: "color", description: "Base table text colour.", consumers: at(TABLE, "var(--text-primary, #111827)") },
    { key: "head-height", property: "height", description: "Header row height.", consumers: at(TABLE, "3rem") },
    { key: "head-padding-x", property: "padding-left / padding-right", description: "Header cell horizontal padding.", consumers: at(TABLE, "var(--spacing-3, 0.75rem)") },
    { key: "head-font-family", property: "font-family", description: "Header cell family — set a mono/condensed face for a chrome-style header.", consumers: at(TABLE, "inherit") },
    { key: "head-font-size", property: "font-size", description: "Header cell type size.", consumers: at(TABLE, "inherit") },
    { key: "head-font-weight", property: "font-weight", description: "Header cell weight.", consumers: at(TABLE, "var(--font-weight-medium, 500)") },
    { key: "head-letter-spacing", property: "letter-spacing", description: "Header cell tracking.", consumers: at(TABLE, "inherit") },
    { key: "head-text-transform", property: "text-transform", description: "Header cell casing — `uppercase` for the editorial admin header.", consumers: at(TABLE, "inherit") },
    { key: "head-color", property: "color", description: "Header cell text colour.", consumers: at(TABLE, "var(--text-primary, #111827)") },
    { key: "head-bg", property: "background-color", description: "Header cell fill. Sits above the shared `--dt-header-bg` surface role.", consumers: at(TABLE, "var(--dt-header-bg, transparent)") },
    { key: "row-border", property: "border-bottom", description: "Row separator (width, style and colour).", consumers: at(TABLE, "1px solid var(--border-default, #e5e7eb)") },
    { key: "row-hover-bg", property: "background-color", description: "Row hover fill.", consumers: at(TABLE, "var(--surface-muted, #f3f4f6)") },
    { key: "row-selected-bg", property: "background-color", description: "Selected-row fill.", consumers: at(TABLE, "var(--surface-muted, #f3f4f6)") },
    { key: "cell-padding", property: "padding", description: "Body cell padding.", consumers: at(TABLE, "var(--spacing-3, 0.75rem)") },
    { key: "cell-font-size", property: "font-size", description: "Body cell type size.", consumers: at(TABLE, "inherit") },
    { key: "cell-color", property: "color", description: "Body cell text colour.", consumers: at(TABLE, "var(--text-primary, #111827)") },
    { key: "cell-bg", property: "background-color", description: "Body cell fill. Sits above the shared `--dt-row-bg` surface role.", consumers: at(TABLE, "var(--dt-row-bg, transparent)") },
    { key: "cell-border-top", property: "border-top", description: "Cell hairline.", consumers: at(TABLE, "var(--hairline-width, 1px) solid var(--hairline, transparent)") },
    { key: "footer-bg", property: "background-color", description: "Footer row fill.", consumers: at(TABLE, "var(--surface-muted, #f3f4f6)") },
    { key: "caption-color", property: "color", description: "Caption text colour.", consumers: at(TABLE, "var(--text-secondary, #6b7280)") },
  ],
};

const dataTableFamily: ComponentTokenFamily = {
  family: "data-table",
  prefix: "dt",
  description:
    "The admin-ui Tier-2 data-table surface stack (D3). Shared between the Table primitive and the DataTable shell so a list page and its table read as one surface.",
  tokens: [
    {
      key: "header-bg",
      property: "background-color",
      description: "Header-row surface tier.",
      consumers: [
        { file: TABLE, fallback: "transparent" },
        { file: DATA_TABLE, fallback: "var(--surface-card)" },
      ],
    },
    {
      key: "row-bg",
      property: "background-color",
      description: "Data-row surface tier — a hair above the page so rows track any palette.",
      consumers: [
        { file: TABLE, fallback: "transparent" },
        { file: DATA_TABLE, fallback: "color-mix(in srgb, var(--surface-page) 75%, var(--surface-card) 25%)" },
      ],
    },
    {
      key: "container-radius",
      property: "border-radius",
      description: "Table container rounding — `0` lets the consumer shell own the corners.",
      consumers: [
        { file: TABLE, fallback: "var(--radius-lg, 0.5rem)" },
        { file: DATA_TABLE, fallback: "0" },
      ],
    },
    {
      key: "container-shadow",
      property: "box-shadow",
      description: "Table container elevation.",
      consumers: [
        { file: TABLE, fallback: "var(--shadow-sm)" },
        { file: DATA_TABLE, fallback: "none" },
      ],
    },
    { key: "row-py", property: "padding-top / padding-bottom", description: "Row vertical rhythm (the density axis).", consumers: at(DATA_TABLE, "var(--spacing-3, 0.75rem)") },
    { key: "cell-px", property: "padding-left / padding-right", description: "Cell horizontal inset.", consumers: at(DATA_TABLE, "var(--spacing-5, 1.25rem)") },
    { key: "header-font-size", property: "font-size", description: "Sort-header type size.", consumers: at(DATA_TABLE, "11px") },
  ],
};

const chipFamily: ComponentTokenFamily = {
  family: "chip",
  prefix: "chip",
  description:
    "Chip / filter-pill treatment. The retro found the same mono status chip at 8.5 / 9 / 9.5 / 10 / 11px with tracking .03–.14em across nine implementations; this family is the single dial.",
  tokens: [
    { key: "radius", property: "border-radius", description: "Chip corner rounding.", consumers: at(CHIP, "var(--radius-full, 9999px)") },
    {
      key: "border",
      property: "outline-color (outlined variant, on ::after)",
      description: "Outlined-chip edge colour. Width and style come from the shared `control` edge, so `control.edge-width: 0` turns it off.",
      consumers: at(CHIP, "var(--control-edge-color, var(--border-default, #e5e7eb))"),
    },
    // VI-801: the default variant reads these too, over the muted fill it drew before.
    {
      key: "bg",
      property: "background-color",
      description: "Resting chip fill, on the base chip and the default variant.",
      consumers: [...at(CHIP, "var(--surface-card, #ffffff)"), ...at(CHIP, "var(--surface-muted, #f3f4f6)")],
    },
    { key: "text-color", property: "color", description: "Chip label colour.", consumers: each([CHIP, CHIP], "var(--text-primary, #111827)") },
    { key: "font-family", property: "font-family", description: "Chip label family — bind a mono face for token/ID chips.", consumers: at(CHIP, "var(--font-body, inherit)") },
    { key: "font-weight", property: "font-weight", description: "Chip label weight.", consumers: at(CHIP, "var(--font-weight-medium, 500)") },
    { key: "letter-spacing", property: "letter-spacing", description: "Chip label tracking.", consumers: at(CHIP, "inherit") },
    { key: "text-transform", property: "text-transform", description: "Chip label casing.", consumers: at(CHIP, "inherit") },
    { key: "sm-height", property: "height", description: "Small chip height.", consumers: at(CHIP, "1.5rem") },
    { key: "sm-padding-x", property: "padding", description: "Small chip horizontal padding.", consumers: at(CHIP, "var(--spacing-2, 0.5rem)") },
    { key: "sm-font-size", property: "font-size", description: "Small chip type size.", consumers: at(CHIP, "var(--font-size-xs, 0.75rem)") },
    { key: "md-height", property: "height", description: "Default chip height.", consumers: at(CHIP, "2rem") },
    { key: "md-padding-x", property: "padding", description: "Default chip horizontal padding.", consumers: at(CHIP, "var(--spacing-3, 0.75rem)") },
    { key: "md-font-size", property: "font-size", description: "Default chip type size.", consumers: at(CHIP, "var(--font-size-sm, 0.875rem)") },
    { key: "lg-height", property: "height", description: "Large chip height.", consumers: at(CHIP, "2.5rem") },
    { key: "lg-padding-x", property: "padding", description: "Large chip horizontal padding.", consumers: at(CHIP, "var(--spacing-4, 1rem)") },
    { key: "lg-font-size", property: "font-size", description: "Large chip type size.", consumers: at(CHIP, "var(--font-size-base, 1rem)") },
    { key: "selected-bg", property: "background-color", description: "Selected chip fill.", consumers: at(CHIP, "var(--surface-accent-subtle, #eff6ff)") },
    { key: "selected-border-color", property: "outline-color (on ::after)", description: "Selected chip edge colour.", consumers: at(CHIP, "var(--surface-accent-default, #3b82f6)") },
    { key: "selected-text-color", property: "color", description: "Selected chip label colour.", consumers: at(CHIP, "var(--text-link, #2563eb)") },
  ],
};

// VI-801: StatusDot's size, so a theme can draw a larger dot (the Honcho kit's 9px).
// A colour outside the five tones is per element (`--status-dot-color`), not a theme value.
const statusDotFamily: ComponentTokenFamily = {
  family: "status-dot",
  prefix: "status-dot",
  description: "StatusDot size. A caller sets `--status-dot-color` on a dot for a colour outside its five tones.",
  tokens: [{ key: "size", property: "width / height", description: "Dot diameter.", consumers: at(STATUS_DOT, "6px") }],
};

// VI-801: OfflineBanner's pill variant, the compact status a top bar carries. Each
// key falls back to the pill's own defaults. Under the glass switch (VI-795) the
// pill reads the glass layer's control fill, ring, ink and blur ahead of these.
const offlineBannerFamily: ComponentTokenFamily = {
  family: "offline-banner",
  prefix: "offline-banner",
  description:
    "OfflineBanner's pill variant \u2014 height, padding, gap, type size, label and detail weight, detail opacity, icon size, fill, ink and edge. Under `data-glass=\"on\"` the pill reads the glass layer's control values instead.",
  tokens: [
    { key: "pill-height", property: "height", description: "Pill height.", consumers: at(OFFLINE_BANNER, "2.5rem") },
    { key: "pill-padding-x", property: "padding", description: "Pill horizontal padding.", consumers: at(OFFLINE_BANNER, "var(--spacing-4, 1rem)") },
    { key: "pill-gap", property: "gap", description: "Space between the icon, label and detail.", consumers: at(OFFLINE_BANNER, "var(--spacing-2, 0.5rem)") },
    { key: "pill-font-size", property: "font-size", description: "Pill type size.", consumers: at(OFFLINE_BANNER, "var(--font-size-sm, 0.875rem)") },
    { key: "pill-font-weight", property: "font-weight", description: "Label weight.", consumers: at(OFFLINE_BANNER, "var(--font-weight-semibold, 600)") },
    { key: "pill-detail-font-weight", property: "font-weight", description: "Detail weight.", consumers: at(OFFLINE_BANNER, "var(--font-weight-medium, 500)") },
    { key: "pill-detail-opacity", property: "opacity", description: "Detail opacity, so it reads quieter than the label in any ink.", consumers: at(OFFLINE_BANNER, "var(--opacity-80, 0.8)") },
    { key: "pill-icon-size", property: "width / height", description: "Icon size.", consumers: at(OFFLINE_BANNER, "1.125rem") },
    { key: "pill-bg", property: "background-color", description: "Solid pill fill.", consumers: at(OFFLINE_BANNER, "var(--surface-muted, #f3f4f6)") },
    { key: "pill-text-color", property: "color", description: "Pill ink: label, detail and icon.", consumers: at(OFFLINE_BANNER, "var(--text-primary, #111827)") },
    { key: "pill-border", property: "box-shadow (inset edge)", description: "Solid pill edge colour.", consumers: at(OFFLINE_BANNER, "var(--border-default, #e5e7eb)") },
  ],
};

const badgeFamily: ComponentTokenFamily = {
  family: "badge",
  prefix: "badge",
  description:
    "Badge treatment — the D3 Tier-2 `--badge-text-transform` / `-letter-spacing` / `-font-size` / `-font-weight` set, promoted from the admin-ui audit to a bindable contract.",
  tokens: [
    { key: "radius", property: "border-radius", description: "Badge corner rounding.", consumers: at(BADGE, "var(--radius-full, 9999px)") },
    { key: "border", property: "border", description: "Badge outline.", consumers: at(BADGE, "1px solid transparent") },
    { key: "font-family", property: "font-family", description: "Badge label family.", consumers: at(BADGE, "inherit") },
    { key: "font-weight", property: "font-weight", description: "Badge label weight (Tier-2: 600).", consumers: at(BADGE, "var(--font-weight-medium, 500)") },
    { key: "text-transform", property: "text-transform", description: "Badge casing (Tier-2: uppercase).", consumers: at(BADGE, "none") },
    { key: "letter-spacing", property: "letter-spacing", description: "Badge tracking (Tier-2: 0.04em).", consumers: at(BADGE, "normal") },
    {
      key: "font-size",
      property: "font-size",
      description: "Default badge type size (Tier-2: 11px). Drives both the standard and editorial-density steps.",
      consumers: [
        { file: BADGE, fallback: "var(--font-size-xs, 0.75rem)" },
        { file: BADGE, fallback: "11px" },
      ],
    },
    { key: "md-padding", property: "padding", description: "Default badge padding.", consumers: at(BADGE, "calc(var(--spacing-1, 0.25rem) / 2) var(--spacing-2, 0.5rem)") },
    { key: "md-gap", property: "gap", description: "Default badge icon gap.", consumers: at(BADGE, "var(--spacing-1, 0.25rem)") },
    {
      key: "bg",
      property: "background-color",
      description: "Badge ground in every variant (an accent tint, an on-image scrim). Unset, each variant keeps its own surface.",
      consumers: [
        "var(--interactive-primary-bg, currentColor)",
        "var(--interactive-secondary-bg, var(--surface-subtle, transparent))",
        "var(--surface-card, #ffffff)",
        "transparent",
        "var(--surface-error-subtle, transparent)",
        "color-mix(in srgb, var(--destructive) 20%, transparent)",
        "var(--surface-success-subtle, transparent)",
        "color-mix(in srgb, var(--success) 18%, transparent)",
        "var(--surface-warning-subtle, transparent)",
        "color-mix(in srgb, var(--warning) 20%, transparent)",
        "var(--surface-info-subtle, transparent)",
        "color-mix(in srgb, var(--info) 18%, transparent)",
        "var(--surface-muted, #f3f4f6)",
        "var(--surface-error-default, transparent)",
        "var(--surface-success-default, transparent)",
        "var(--surface-warning-default, transparent)",
        "var(--surface-info-default, transparent)",
        "var(--color-neutral-600, #4b5563)",
      ].map((fallback) => ({ file: BADGE, fallback })),
    },
    {
      key: "ink",
      property: "color",
      description: "Badge label colour in every variant. Unset, each variant keeps its own text colour.",
      consumers: [
        "var(--interactive-primary-text, var(--text-inverse, #f9fafb))",
        "var(--interactive-secondary-text, var(--text-primary, currentColor))",
        "var(--text-primary, #111827)",
        "var(--text-error, currentColor)",
        "var(--text-success, currentColor)",
        "var(--text-warning, currentColor)",
        "var(--text-info, currentColor)",
        "var(--text-secondary, var(--text-primary, #374151))",
        "var(--text-inverse, currentColor)",
        "var(--color-white, #ffffff)",
      ].map((fallback) => ({ file: BADGE, fallback })),
    },
  ],
};

const statusBadgeFamily: ComponentTokenFamily = {
  family: "status-badge",
  prefix: "status-badge",
  description: "Status-badge indicator dot and the mono readout label. Chrome is inherited from the Badge family.",
  tokens: [
    { key: "dot-size", property: "width / height", description: "Indicator dot diameter.", consumers: at(STATUS_BADGE, "0.5rem") },
    { key: "dot-radius", property: "border-radius", description: "Indicator dot rounding — square it for a Linear-style status marker.", consumers: at(STATUS_BADGE, "var(--radius-full, 9999px)") },
    { key: "mono-font-family", property: "font-family", description: "Mono-label family.", consumers: at(STATUS_BADGE, 'var(--font-mono, "SF Mono", "Fira Code", "Fira Mono", monospace)') },
    { key: "mono-font-size", property: "font-size", description: "Mono-label type size.", consumers: at(STATUS_BADGE, "var(--text-11, 0.6875rem)") },
    { key: "mono-letter-spacing", property: "letter-spacing", description: "Mono-label tracking.", consumers: at(STATUS_BADGE, "0.02em") },
  ],
};

const filterBarFamily: ComponentTokenFamily = {
  family: "filter-bar",
  prefix: "filter-bar",
  description:
    'The operator\'s named case: "the filter bar above the table in many admin pages was pretty different from one to the next; that should be streamlined."',
  tokens: [
    { key: "bg", property: "background-color", description: "Filter-bar fill.", consumers: at(FILTER_BAR, "var(--surface-card, #ffffff)") },
    { key: "border", property: "border", description: "Filter-bar frame.", consumers: at(FILTER_BAR, "1px solid var(--border-default, #e5e7eb)") },
    { key: "radius", property: "border-radius", description: "Filter-bar corner rounding.", consumers: at(FILTER_BAR, "var(--radius-lg, 0.75rem)") },
    { key: "padding", property: "padding", description: "Filter-bar inset.", consumers: at(FILTER_BAR, "var(--spacing-3, 0.75rem) var(--spacing-4, 1rem)") },
    { key: "gap", property: "gap", description: "Vertical rhythm between the control row and the chip row.", consumers: at(FILTER_BAR, "var(--spacing-3, 0.75rem)") },
    { key: "text-color", property: "color", description: "Filter-bar text colour.", consumers: at(FILTER_BAR, "var(--text-primary, #111827)") },
    { key: "dense-padding", property: "padding", description: "Dense-variant inset.", consumers: at(FILTER_BAR, "var(--spacing-2, 0.5rem) var(--spacing-3, 0.75rem)") },
    { key: "dense-gap", property: "gap", description: "Dense-variant rhythm.", consumers: at(FILTER_BAR, "var(--spacing-2, 0.5rem)") },
    { key: "control-radius", property: "border-radius", description: "Rounding of the search input and filter triggers inside the bar.", consumers: at(FILTER_BAR, "var(--radius-md, 0.25rem)") },
    { key: "results-font-size", property: "font-size", description: "Results-count type size.", consumers: at(FILTER_BAR, "var(--font-size-sm, 0.875rem)") },
    { key: "results-color", property: "color", description: "Results-count colour.", consumers: at(FILTER_BAR, "var(--text-secondary, #6b7280)") },
  ],
};

const pageHeaderFamily: ComponentTokenFamily = {
  family: "page-header",
  prefix: "page-header",
  description: "Page-header lockup. The retro found the page title rendered five ways across one app.",
  tokens: [
    { key: "gap", property: "gap", description: "Header stack rhythm.", consumers: at(PAGE_HEADER, "var(--spacing-4, 1rem)") },
    { key: "text-color", property: "color", description: "Header text colour.", consumers: at(PAGE_HEADER, "var(--text-primary, #111827)") },
    { key: "leading-gap", property: "gap", description: "Gap between the leading media slot and the text stack.", consumers: at(PAGE_HEADER, "var(--spacing-3, 0.75rem)") },
    { key: "eyebrow-font-size", property: "font-size", description: "Eyebrow type size.", consumers: at(PAGE_HEADER, "var(--font-size-xs, 0.75rem)") },
    { key: "eyebrow-font-weight", property: "font-weight", description: "Eyebrow weight.", consumers: at(PAGE_HEADER, "var(--font-weight-semibold, 600)") },
    { key: "eyebrow-letter-spacing", property: "letter-spacing", description: "Eyebrow tracking.", consumers: at(PAGE_HEADER, "var(--letter-spacing-wide, 0.05em)") },
    { key: "eyebrow-text-transform", property: "text-transform", description: "Eyebrow casing.", consumers: at(PAGE_HEADER, "uppercase") },
    { key: "eyebrow-color", property: "color", description: "Eyebrow colour.", consumers: at(PAGE_HEADER, "var(--text-tertiary, #6b7280)") },
    {
      key: "title-family",
      property: "font-family",
      description: 'Marquee title family (`titleFamily="display"`). Falls through to the admin-ui marquee role before the theme display font.',
      consumers: at(PAGE_HEADER, "var(--admin-ui-marquee-family, var(--font-display, var(--font-family-heading, inherit)))"),
    },
    { key: "title-size", property: "font-size", description: "Marquee title size (`titleSize=\"marquee\"`).", consumers: at(PAGE_HEADER, "3.5rem") },
    { key: "title-leading", property: "line-height", description: "Title leading.", consumers: [{ file: PAGE_HEADER, fallback: "var(--line-height-tight, 1.2)" }, { file: PAGE_HEADER, fallback: "1" }] },
    { key: "title-font-size", property: "font-size", description: "Standard title size.", consumers: at(PAGE_HEADER, "var(--font-size-2xl, 1.5rem)") },
    { key: "title-font-weight", property: "font-weight", description: "Title weight.", consumers: at(PAGE_HEADER, "var(--font-weight-semibold, 600)") },
    { key: "title-letter-spacing", property: "letter-spacing", description: "Title tracking.", consumers: at(PAGE_HEADER, "var(--letter-spacing-tight, -0.01em)") },
    { key: "title-color", property: "color", description: "Title colour.", consumers: at(PAGE_HEADER, "var(--text-primary, #111827)") },
    { key: "description-font-size", property: "font-size", description: "Description type size.", consumers: at(PAGE_HEADER, "var(--font-size-sm, 0.875rem)") },
    { key: "description-color", property: "color", description: "Description colour.", consumers: at(PAGE_HEADER, "var(--text-secondary, #6b7280)") },
    { key: "actions-gap", property: "gap", description: "Gap between header action buttons.", consumers: at(PAGE_HEADER, "var(--spacing-2, 0.5rem)") },
  ],
};

const emptyStateFamily: ComponentTokenFamily = {
  family: "empty-state",
  prefix: "empty-state",
  description: "Empty-state placard — surface, icon chip and copy scale.",
  tokens: [
    { key: "radius", property: "border-radius", description: "Placard corner rounding.", consumers: at(EMPTY_STATE, "var(--radius-lg, 0.75rem)") },
    { key: "text-color", property: "color", description: "Placard base text colour.", consumers: at(EMPTY_STATE, "var(--text-secondary, #6b7280)") },
    { key: "gap", property: "gap", description: "Placard stack rhythm.", consumers: at(EMPTY_STATE, "var(--spacing-2, 0.5rem)") },
    { key: "padding", property: "padding", description: "Default-size placard inset.", consumers: at(EMPTY_STATE, "var(--spacing-8, 2rem) var(--spacing-5, 1.25rem)") },
    { key: "bg", property: "background-color", description: "Default-tone fill.", consumers: at(EMPTY_STATE, "var(--surface-muted, #f9fafb)") },
    {
      key: "border",
      property: "outline-color",
      description: "Default-tone dashed-edge colour. Width and style come from the shared `control` drop edge, so `control.edge-width: 0` turns it off.",
      consumers: at(EMPTY_STATE, "var(--control-edge-color, var(--border-default, #e5e7eb))"),
    },
    { key: "icon-size", property: "width / height", description: "Icon-chip diameter.", consumers: at(EMPTY_STATE, "72px") },
    { key: "icon-radius", property: "border-radius", description: "Icon-chip rounding.", consumers: at(EMPTY_STATE, "var(--radius-full, 9999px)") },
    { key: "icon-bg", property: "background-color", description: "Icon-chip fill.", consumers: at(EMPTY_STATE, "var(--surface-subtle, #f5f5f6)") },
    { key: "icon-color", property: "color", description: "Icon-chip glyph colour.", consumers: at(EMPTY_STATE, "var(--text-tertiary, #6b7280)") },
    { key: "heading-font-family", property: "font-family", description: "Heading family.", consumers: at(EMPTY_STATE, "var(--font-family-heading, inherit)") },
    { key: "heading-font-size", property: "font-size", description: "Default-size heading type size.", consumers: at(EMPTY_STATE, "var(--font-size-base, 1rem)") },
    { key: "heading-font-weight", property: "font-weight", description: "Heading weight.", consumers: at(EMPTY_STATE, "var(--font-weight-semibold, 600)") },
    { key: "heading-color", property: "color", description: "Heading colour.", consumers: at(EMPTY_STATE, "var(--text-primary, #111827)") },
    { key: "description-font-size", property: "font-size", description: "Description type size.", consumers: at(EMPTY_STATE, "var(--font-size-sm, 0.875rem)") },
    { key: "description-color", property: "color", description: "Description colour.", consumers: at(EMPTY_STATE, "var(--text-secondary, #6b7280)") },
    { key: "error-color", property: "color", description: "Icon, chip glyph and heading colour for `intent=\"error\"`.", consumers: at(EMPTY_STATE, "var(--destructive, #dc2626)") },
    { key: "actions-gap", property: "gap", description: "Gap between placard actions.", consumers: at(EMPTY_STATE, "var(--spacing-2, 0.5rem)") },
  ],
};

const bannerFamily: ComponentTokenFamily = {
  family: "banner",
  prefix: "banner",
  description:
    "Full-width notice bar. The retro found six separate banner systems across ~180 instances in one app; binding this family collapses them to one.",
  tokens: [
    { key: "padding", property: "padding", description: "Banner inset.", consumers: at(BANNER, "var(--spacing-3, 0.75rem) var(--spacing-4, 1rem)") },
    { key: "gap", property: "gap", description: "Gap between icon, content and actions.", consumers: at(BANNER, "var(--spacing-3, 0.75rem)") },
    { key: "font-size", property: "font-size", description: "Banner base type size.", consumers: at(BANNER, "var(--font-size-sm, 0.875rem)") },
    { key: "radius", property: "border-radius", description: "Banner corner rounding — `0` keeps the full-bleed bar.", consumers: at(BANNER, "0") },
    { key: "border-width", property: "border-bottom-width", description: "Banner rule weight.", consumers: at(BANNER, "1px") },
    { key: "shadow", property: "box-shadow", description: "Banner elevation.", consumers: at(BANNER, "var(--shadow-sm)") },
    { key: "title-font-weight", property: "font-weight", description: "Banner title weight.", consumers: at(BANNER, "var(--font-weight-semibold, 600)") },
    { key: "description-font-size", property: "font-size", description: "Banner description type size.", consumers: at(BANNER, "var(--font-size-sm, 0.875rem)") },
    { key: "info-bg", property: "background-color", description: "Info-intent fill.", consumers: at(BANNER, "var(--surface-info-subtle, transparent)") },
    { key: "info-text-color", property: "color", description: "Info-intent text colour.", consumers: at(BANNER, "var(--text-info, currentColor)") },
    { key: "info-border-color", property: "border-color", description: "Info-intent rule colour.", consumers: at(BANNER, "var(--border-info, currentColor)") },
    { key: "info-description-color", property: "color", description: "Info-intent description colour.", consumers: at(BANNER, "color-mix(in srgb, var(--text-info, currentColor) 90%, transparent)") },
    { key: "warning-bg", property: "background-color", description: "Warning-intent fill.", consumers: at(BANNER, "var(--surface-warning-subtle, transparent)") },
    { key: "warning-text-color", property: "color", description: "Warning-intent text colour.", consumers: at(BANNER, "var(--text-warning, currentColor)") },
    { key: "warning-border-color", property: "border-color", description: "Warning-intent rule colour.", consumers: at(BANNER, "var(--border-warning, currentColor)") },
    { key: "warning-description-color", property: "color", description: "Warning-intent description colour.", consumers: at(BANNER, "color-mix(in srgb, var(--text-warning, currentColor) 90%, transparent)") },
    { key: "error-bg", property: "background-color", description: "Error-intent fill.", consumers: at(BANNER, "var(--surface-error-subtle, transparent)") },
    { key: "error-text-color", property: "color", description: "Error-intent text colour.", consumers: at(BANNER, "var(--text-error, currentColor)") },
    { key: "error-border-color", property: "border-color", description: "Error-intent rule colour.", consumers: at(BANNER, "var(--border-error, currentColor)") },
    { key: "error-description-color", property: "color", description: "Error-intent description colour.", consumers: at(BANNER, "color-mix(in srgb, var(--text-error, currentColor) 90%, transparent)") },
    { key: "success-bg", property: "background-color", description: "Success-intent fill.", consumers: at(BANNER, "var(--surface-success-subtle, transparent)") },
    { key: "success-text-color", property: "color", description: "Success-intent text colour.", consumers: at(BANNER, "var(--text-success, currentColor)") },
    { key: "success-border-color", property: "border-color", description: "Success-intent rule colour.", consumers: at(BANNER, "var(--border-success, currentColor)") },
    { key: "success-description-color", property: "color", description: "Success-intent description colour.", consumers: at(BANNER, "color-mix(in srgb, var(--text-success, currentColor) 90%, transparent)") },
    { key: "neutral-bg", property: "background-color", description: "Neutral-intent (ink) fill.", consumers: at(BANNER, "var(--text-primary, currentColor)") },
    { key: "neutral-text-color", property: "color", description: "Neutral-intent text colour, the page colour on the ink ground.", consumers: at(BANNER, "var(--surface-page, #fff)") },
    { key: "neutral-description-color", property: "color", description: "Neutral-intent description colour.", consumers: at(BANNER, "color-mix(in srgb, var(--banner-neutral-text-color, var(--surface-page, #fff)) 86%, transparent)") },
  ],
};

const sidebarFamily: ComponentTokenFamily = {
  family: "sidebar",
  prefix: "sidebar",
  description:
    "Sidebar chrome and nav-item treatment. The palette roles (`bg`, `text`, `border`, `accent-*`) already ship defaults from visor-core's `visor-semantic` layer and are read bare; the structural roles below are new in VI-625.",
  tokens: [
    { key: "bg", property: "background-color", description: "Sidebar rail fill. Defaulted by visor-core.", consumers: at(SIDEBAR, null) },
    { key: "text", property: "color", description: "Sidebar text colour. Defaulted by visor-core.", consumers: at(SIDEBAR, null) },
    { key: "text-muted", property: "color", description: "Sidebar group-label colour. Defaulted by visor-core.", consumers: at(SIDEBAR, null) },
    { key: "border", property: "background-color / box-shadow", description: "Sidebar separator + rail colour. Defaulted by visor-core.", consumers: at(SIDEBAR, null) },
    { key: "accent-bg", property: "background-color", description: "Active / hover nav-item fill. Defaulted by visor-core.", consumers: at(SIDEBAR, null) },
    { key: "accent-text", property: "color", description: "Active / hover nav-item text. Defaulted by visor-core.", consumers: at(SIDEBAR, null) },
    { key: "header-padding", property: "padding", description: "Sidebar header inset.", consumers: at(SIDEBAR, "var(--spacing-2, 0.5rem)") },
    { key: "footer-padding", property: "padding", description: "Sidebar footer inset.", consumers: at(SIDEBAR, "var(--spacing-2, 0.5rem)") },
    { key: "content-padding", property: "padding", description: "Scrollable nav-area inset.", consumers: at(SIDEBAR, "var(--spacing-1, 0.25rem)") },
    { key: "menu-gap", property: "gap", description: "Gap between nav items.", consumers: at(SIDEBAR, "var(--spacing-1, 0.25rem)") },
    { key: "group-label-height", property: "height", description: "Nav group-label height.", consumers: at(SIDEBAR, "2rem") },
    { key: "group-label-font-size", property: "font-size", description: "Nav group-label type size.", consumers: at(SIDEBAR, "var(--font-size-xs, 0.75rem)") },
    { key: "group-label-font-weight", property: "font-weight", description: "Nav group-label weight.", consumers: at(SIDEBAR, "var(--font-weight-medium, 500)") },
    { key: "group-label-letter-spacing", property: "letter-spacing", description: "Nav group-label tracking.", consumers: at(SIDEBAR, "inherit") },
    { key: "group-label-text-transform", property: "text-transform", description: "Nav group-label casing.", consumers: at(SIDEBAR, "inherit") },
    { key: "item-radius", property: "border-radius", description: "Nav-item corner rounding.", consumers: at(SIDEBAR, "var(--radius-md, 0.375rem)") },
    { key: "item-gap", property: "gap", description: "Nav-item icon gap.", consumers: at(SIDEBAR, "var(--spacing-2, 0.5rem)") },
    { key: "item-font-size", property: "font-size", description: "Nav-item type size.", consumers: at(SIDEBAR, "var(--font-size-sm, 0.875rem)") },
    { key: "item-font-weight", property: "font-weight", description: "Nav-item resting weight.", consumers: at(SIDEBAR, "inherit") },
    { key: "item-letter-spacing", property: "letter-spacing", description: "Nav-item tracking.", consumers: at(SIDEBAR, "inherit") },
    { key: "item-text-transform", property: "text-transform", description: "Nav-item casing.", consumers: at(SIDEBAR, "inherit") },
    { key: "item-height", property: "height", description: "Default nav-item height.", consumers: at(SIDEBAR, "2.25rem") },
    { key: "item-padding", property: "padding", description: "Default nav-item inset.", consumers: at(SIDEBAR, "0 var(--spacing-3, 0.75rem)") },
    { key: "item-active-font-weight", property: "font-weight", description: "Active nav-item weight.", consumers: at(SIDEBAR, "var(--font-weight-medium, 500)") },
  ],
};

const adminShellFamily: ComponentTokenFamily = {
  family: "admin-shell",
  prefix: "admin-shell",
  description:
    "AdminShell block chrome. Every rule the shell draws is a token, so a theme that separates surfaces by tone (Paper) sets them to `none` and gets a borderless shell.",
  tokens: [
    { key: "sidebar-border", property: "border-right", description: "Rule between the sidebar and the body.", consumers: at(ADMIN_SHELL, "1px solid var(--border-default, #e5e7eb)") },
    { key: "sidebar-header-border", property: "border-bottom", description: "Rule under the sidebar header.", consumers: at(ADMIN_SHELL, "1px solid var(--border-muted, #e5e7eb)") },
    { key: "sidebar-footer-border", property: "border-top", description: "Rule above the sidebar footer.", consumers: at(ADMIN_SHELL, "1px solid var(--border-muted, #e5e7eb)") },
    { key: "topbar-bg", property: "background", description: "Topbar fill.", consumers: at(ADMIN_SHELL, "var(--surface-card, #ffffff)") },
    { key: "topbar-border", property: "border-bottom", description: "Rule under the topbar.", consumers: at(ADMIN_SHELL, "1px solid var(--border-default, #e5e7eb)") },
    { key: "rail-width", property: "width", description: "Sidebar width when a collapsible shell folds to its icon rail.", consumers: at(ADMIN_SHELL, "4.25rem") },
    { key: "rail-duration", property: "transition-duration", description: "How long the sidebar takes to fold to the rail and back.", consumers: at(ADMIN_SHELL, "var(--motion-duration-slow, 500ms)") },
    { key: "rail-easing", property: "transition-timing-function", description: "Easing of the fold to the rail and back.", consumers: at(ADMIN_SHELL, "var(--motion-easing-default, ease)") },
  ],
};

// VI-768: the billing slider (LO-345). The hue comes from the `hue` prop; a theme binds
// the track, the thumb and the money-at-stake gap.
const billingSliderFamily: ComponentTokenFamily = {
  family: "billing-slider",
  prefix: "billing-slider",
  description:
    "BillingSlider — the empty track, the thumb's pill and grip lines, and the striped money-at-stake gap between the thumb and the evidence tick.",
  tokens: [
    { key: "track-bg", property: "background", description: "The empty track.", consumers: at(BILLING_SLIDER, "color-mix(in srgb, var(--text-primary, #111827) 7%, transparent)") },
    { key: "thumb-bg", property: "background", description: "The thumb's pill.", consumers: at(BILLING_SLIDER, "var(--surface-popover, #ffffff)") },
    { key: "thumb-grip", property: "background", description: "The two grip lines down the pill.", consumers: at(BILLING_SLIDER, "color-mix(in srgb, var(--_ink) 45%, transparent)") },
    { key: "gap-color", property: "background (striped band)", description: "The gap's stripes: undecided, and worked past what it bills (money at stake).", consumers: at(BILLING_SLIDER, "var(--color-success-600, #16a34a)") },
  ],
};

// VI-778: the resizable split's divider (BL-1430). A theme draws the line at rest, on hover and while dragging.
const resizableSplitFamily: ComponentTokenFamily = {
  family: "resizable-split",
  prefix: "resizable-split",
  description:
    "ResizableSplit — the line the divider draws between the two panes, at rest, under the pointer and while dragging.",
  tokens: [
    { key: "divider-color", property: "background-color", description: "The divider's line at rest.", consumers: at(RESIZABLE_SPLIT, "var(--border-default, #e5e7eb)") },
    { key: "divider-hover-color", property: "background-color", description: "The divider's line under the pointer.", consumers: at(RESIZABLE_SPLIT, "var(--border-strong, #d1d5db)") },
    { key: "divider-active-color", property: "background-color", description: "The divider's line while it is dragged.", consumers: at(RESIZABLE_SPLIT, "var(--interactive-primary-bg, #111827)") },
  ],
};

// VI-784: Dialog's panel and scrim, so a theme can skin it (a glass sheet) and keep
// Dialog's focus trap, scroll lock and Escape. Each key also reads in the editorial
// density with that density's fallback; the bottom sheet keeps full width.
const dialogFamily: ComponentTokenFamily = {
  family: "dialog",
  prefix: "dialog",
  description:
    "Dialog's panel and page scrim — width, corners, fill, inset, shadow, a backdrop filter for glass, and the scrim's colour and blur. ConfirmDialog shares them.",
  tokens: [
    { key: "max-width", property: "max-width", description: "The centred panel's widest. The bottom sheet stays full width.", consumers: [{ file: DIALOG, fallback: "32rem" }, { file: DIALOG, fallback: "480px" }] },
    { key: "radius", property: "border-radius", description: "Panel corners; the bottom sheet's top corners.", consumers: [{ file: DIALOG, fallback: "var(--radius-lg, 0.5rem)" }, { file: DIALOG, fallback: "var(--radius-xl)" }] },
    { key: "bg", property: "background-color", description: "Panel fill. Translucent for glass, with `backdrop-filter`.", consumers: [{ file: DIALOG, fallback: "var(--surface-page, #ffffff)" }, { file: DIALOG, fallback: "var(--surface-popover, var(--surface-page, #ffffff))" }] },
    { key: "padding", property: "padding", description: "Panel inset. The bottom sheet keeps its own bottom inset over the safe area.", consumers: [{ file: DIALOG, fallback: "var(--spacing-6, 1.5rem)" }, { file: DIALOG, fallback: "var(--spacing-8)" }] },
    { key: "shadow", property: "box-shadow", description: "Panel shadow.", consumers: [{ file: DIALOG, fallback: "var(--shadow-xl)" }, { file: DIALOG, fallback: "var(--shadow-lg)" }] },
    { key: "backdrop-filter", property: "backdrop-filter", description: "Filter on what shows through the panel, e.g. `blur(32px) saturate(110%)` for glass.", consumers: at(DIALOG, "none") },
    { key: "overlay-bg", property: "background-color", description: "The page scrim's colour.", consumers: at(DIALOG, "var(--overlay-bg, rgba(0, 0, 0, 0.8))") },
    { key: "overlay-blur", property: "backdrop-filter: blur()", description: "How much the scrim blurs the page, a length.", consumers: [{ file: DIALOG, fallback: "4px" }, { file: DIALOG, fallback: "2px" }] },
  ],
};

// VI-808: Popover's panel and its stay-mounted fade, so a theme can draw the kit's
// glass menu (corners, inset, fill, shadow, a 250ms fade with a small rise). Each key
// falls back to what Popover drew before it. Under the glass switch (VI-795) the
// panel reads the glass layer's fill, lift, blur, shadow and ink; a bound `bg` or
// `shadow` still wins there, so a theme can keep its menu fill over a photo.
const popoverFamily: ComponentTokenFamily = {
  family: "popover",
  prefix: "popover",
  description:
    "Popover's panel \u2014 corners, inset, fill and shadow \u2014 and the stay-mounted (`forceMount`) fade's timing, curve and rise. Under `data-glass=\"on\"` the panel reads the glass layer's fill, blur, shadow and ink; a bound `bg` or `shadow` wins in every look.",
  tokens: [
    { key: "radius", property: "border-radius", description: "Panel corners.", consumers: at(POPOVER, "var(--radius-lg, 0.5rem)") },
    { key: "padding", property: "padding", description: "Panel inset, one length. PopoverFooter's rule spans it.", consumers: [{ file: POPOVER, fallback: "var(--spacing-4, 1rem)" }, { file: POPOVER, fallback: "var(--spacing-4, 1rem)" }, { file: POPOVER, fallback: "var(--spacing-4, 1rem)" }] },
    { key: "bg", property: "background", description: "Panel fill, in every look. Unset, the glass layer's fill over a photo and `--surface-popover` elsewhere.", consumers: at(POPOVER, "var(--glass-on-fill, var(--surface-popover, var(--surface-card, #ffffff)))") },
    { key: "shadow", property: "box-shadow", description: "Panel shadow (and any inset ring), in every look. Unset, the glass layer's shadow over a photo and `--shadow-lg` elsewhere.", consumers: at(POPOVER, "var(--glass-on-shadow, var(--shadow-lg))") },
    { key: "duration", property: "transition-duration", description: "Stay-mounted fade length.", consumers: each([POPOVER, POPOVER, POPOVER], "var(--motion-duration-normal, 200ms)") },
    { key: "easing", property: "transition-timing-function", description: "Stay-mounted fade curve.", consumers: each([POPOVER, POPOVER], "var(--motion-easing-enter, ease-out)") },
    { key: "rise", property: "translate", description: "How far the stay-mounted panel rises as it fades in. None under reduced motion.", consumers: at(POPOVER, "6px") },
    { key: "item-bg", property: "background-color", description: "Menu row fill (a ghost Button in a stay-mounted panel). Unset, the glass layer's control fill over a photo and a faint ink tint elsewhere.", consumers: at(POPOVER, "var(--glass-on-control-fill, color-mix(in srgb, var(--text-primary, #111827) 5%, transparent))") },
    { key: "item-bg-hover", property: "background-color", description: "Menu row fill on hover. Unset, the glass layer's control hover fill over a photo and a stronger ink tint elsewhere.", consumers: at(POPOVER, "var(--glass-on-control-hover-fill, color-mix(in srgb, var(--text-primary, #111827) 10%, transparent))") },
  ],
};

// VI-795: the glass layer. A theme binds what glass looks like per tone; visor-core's
// `[data-glass="on"]` switch (packages/tokens) reads each one into a `--glass-on-<key>`
// variable, and components read only those, so glass draws only under the switch.
// No component reads `--glass-<key>` itself: each is emit-only, with the Visor default
// (lifted from Honcho's GlassCard and Backstage controls) as its recommended value.
const glassFamily: ComponentTokenFamily = {
  family: "glass",
  prefix: "glass",
  description:
    "The glass layer over a photo: surface fill, blur, edge, lift, shadow, on-photo ink, the scrim under white labels with its ink and shadow, plus the glass values controls read. Draws only inside `data-glass=\"on\"`; elsewhere components keep their solid surface and border.",
  tokens: [
    { key: "fill", property: "background", description: "Glass surface fill, see-through.", consumers: [], recommended: "color-mix(in srgb, var(--text-primary) 5%, transparent)" },
    { key: "blur", property: "backdrop-filter", description: "Filter on the photo behind a glass surface.", consumers: [], recommended: "blur(32px) saturate(110%)" },
    { key: "edge", property: "border-color", description: "Edge colour, drawn with `mix-blend-mode: soft-light`.", consumers: [], recommended: "color-mix(in srgb, var(--text-primary) 25%, transparent)" },
    { key: "lift", property: "background", description: "White lift laid over the fill, e.g. `rgb(255 255 255 / 0.45)` in light.", consumers: [], recommended: "transparent" },
    { key: "shadow", property: "box-shadow", description: "Glass surface shadow.", consumers: [], recommended: "var(--shadow-xl)" },
    { key: "ink", property: "color", description: "Text colour on glass over a photo.", consumers: [], recommended: "var(--text-primary)" },
    // VI-810: a dark scrim under white labels in the dark photo look: at 55% black, white clears 4.5:1 (4.95:1)
    // even over pure white, so over any photo; and FormDeck's label shadow. Light + Photo keeps the light glass and its ink.
    { key: "scrim", property: "background", description: "Dark glass laid under white labels on a photo in dark mode (e.g. Stepper's rail panel in Dark + Photo), dark enough that white clears 4.5:1 on a bright photo.", consumers: [], recommended: "rgb(0 0 0 / 0.55)" },
    { key: "scrim-ink", property: "color", description: "Label colour on the scrim, in dark mode over a photo.", consumers: [], recommended: "#ffffff" },
    { key: "ink-shadow", property: "text-shadow", description: "Shadow under the scrim ink in dark mode over a photo, seating the labels.", consumers: [], recommended: "0 0 10px rgb(0 0 0 / 0.55), 0 1px 3px rgb(0 0 0 / 0.5)" },
    { key: "control-fill", property: "background", description: "Glass control fill (icon buttons, toggles).", consumers: [], recommended: "color-mix(in srgb, var(--text-primary) 14%, transparent)" },
    { key: "control-hover-fill", property: "background", description: "Glass control fill on hover.", consumers: [], recommended: "color-mix(in srgb, var(--text-primary) 24%, transparent)" },
    { key: "control-ring", property: "box-shadow (inset ring)", description: "Glass control ring colour.", consumers: [], recommended: "color-mix(in srgb, var(--text-primary) 16%, transparent)" },
    { key: "control-ink", property: "color", description: "Glass control icon and label colour.", consumers: [], recommended: "var(--text-primary)" },
    { key: "control-blur", property: "backdrop-filter", description: "Filter on the photo behind a glass control.", consumers: [], recommended: "blur(16px)" },
  ],
};

// VI-814: the "More Below" pill. A solid chip in plain looks; over a photo (data-glass="on") the glass fill.
const scrollHintFamily: ComponentTokenFamily = {
  family: "scroll-hint",
  prefix: "scroll-hint",
  description:
    "ScrollHint — the \"More Below\" pill pinned to a scroll box's bottom edge: the solid chip's fill, edge and ink, the fill it takes over a photo, and the gap it undoes.",
  tokens: [
    { key: "bg", property: "background", description: "The chip's fill, glass off.", consumers: at(SCROLL_HINT, "var(--surface-card, #ffffff)") },
    { key: "border", property: "box-shadow (inset ring)", description: "The chip's edge, glass off. Over a photo the pill has no edge.", consumers: at(SCROLL_HINT, "var(--border-default, #e5e7eb)") },
    { key: "color", property: "color", description: "The pill's words and caret.", consumers: at(SCROLL_HINT, "var(--text-secondary, #4b5563)") },
    { key: "glass-bg", property: "background", description: "The pill's fill inside `data-glass=\"on\"`, blurred with the glass layer's control blur.", consumers: at(SCROLL_HINT, "color-mix(in srgb, var(--surface-page, #ffffff) 70%, transparent)") },
    { key: "gap", property: "margin-top (negated)", description: "The scroll box's row gap, which the zero-height hint row undoes so it adds no space.", consumers: at(SCROLL_HINT, "0px") },
  ],
};

const tabsFamily: ComponentTokenFamily = {
  family: "tabs",
  prefix: "tabs",
  description: "Tab rail and trigger treatment, for the segmented (`default`), underlined (`line`) and sliding-highlight (`keyed`) variants.",
  tokens: [
    { key: "list-radius", property: "border-radius", description: "Tab-rail corner rounding.", consumers: at(TABS, "var(--radius-full, 9999px)") },
    { key: "list-height", property: "height", description: "Tab-rail height.", consumers: at(TABS, "2.25rem") },
    { key: "list-padding", property: "padding", description: "Tab-rail inset.", consumers: at(TABS, "calc(var(--spacing-1, 0.25rem) * 0.75)") },
    { key: "list-color", property: "color", description: "Tab-rail base text colour.", consumers: at(TABS, "var(--text-secondary, #6b7280)") },
    { key: "list-bg", property: "background-color", description: "Segmented-variant rail fill.", consumers: at(TABS, "var(--surface-muted, #f3f4f6)") },
    { key: "line-border-bottom", property: "border-bottom", description: "Underlined-variant rail rule (width, style and colour). Unbound, the rail rule is painted at `--hairline-width`; binding this draws your border instead.", consumers: at(TABS, "1px solid transparent") },
    { key: "trigger-radius", property: "border-radius", description: "Trigger corner rounding. Leave unset: derived from the rail (rail radius minus rail padding minus the 1px trigger inset), so the corners stay concentric (VI-837); the line variant falls back to `--radius-md`. Bound, an explicit override.", consumers: at(TABS, "var(--_inner-radius)") },
    { key: "trigger-padding", property: "padding", description: "Trigger inset.", consumers: at(TABS, "var(--spacing-1, 0.25rem) var(--spacing-2, 0.5rem)") },
    { key: "trigger-font-size", property: "font-size", description: "Trigger type size.", consumers: at(TABS, "var(--font-size-sm, 0.875rem)") },
    { key: "trigger-font-weight", property: "font-weight", description: "Trigger weight.", consumers: at(TABS, "var(--font-weight-medium, 500)") },
    { key: "trigger-letter-spacing", property: "letter-spacing", description: "Trigger tracking.", consumers: at(TABS, "inherit") },
    { key: "trigger-text-transform", property: "text-transform", description: "Trigger casing.", consumers: at(TABS, "inherit") },
    { key: "trigger-color", property: "color", description: "Resting trigger colour.", consumers: at(TABS, "var(--text-secondary, #6b7280)") },
    { key: "trigger-active-bg", property: "background-color", description: "Active trigger fill.", consumers: at(TABS, "var(--surface-page, #ffffff)") },
    { key: "trigger-active-color", property: "color", description: "Active trigger colour.", consumers: at(TABS, "var(--text-primary, #111827)") },
    { key: "trigger-active-shadow", property: "box-shadow", description: "Active trigger elevation.", consumers: at(TABS, "var(--shadow-sm)") },
    { key: "indicator-height", property: "height", description: "Underline indicator thickness.", consumers: at(TABS, "2px") },
    { key: "indicator-color", property: "background-color", description: "Underline indicator colour.", consumers: at(TABS, "var(--text-primary, #111827)") },
    { key: "keyed-key", property: "border-color, color", description: "Keyed variant key colour: the sliding highlight's 1px edge and the active tab's icon.", consumers: at(TABS, "var(--surface-accent-default)") },
    { key: "keyed-fill", property: "background-color", description: "Keyed variant highlight fill. Unbound, the key colour at 10%.", consumers: at(TABS, "color-mix(in srgb, var(--_keyed-key) 10%, transparent)") },
    { key: "keyed-ink", property: "color", description: "Keyed variant label ink: full on the active tab, 80% on hover, 55% at rest.", consumers: at(TABS, "var(--text-primary)") },
    { key: "keyed-radius", property: "border-radius", description: "Keyed variant tab and highlight corners.", consumers: at(TABS, "var(--radius-md, 0.375rem)") },
  ],
};

const skeletonFamily: ComponentTokenFamily = {
  family: "skeleton",
  prefix: "skeleton",
  description: "Loading-placeholder shimmer and the content-shape geometry the admin list/table/detail skeletons use.",
  tokens: [
    { key: "from", property: "background (gradient stop)", description: "Shimmer gradient start.", consumers: at(SKELETON, "#f3f4f6") },
    { key: "to", property: "background (gradient stop)", description: "Shimmer gradient peak.", consumers: at(SKELETON, "#e5e7eb") },
    { key: "radius", property: "border-radius", description: "Default placeholder rounding.", consumers: at(SKELETON, "var(--radius-md, 0.375rem)") },
    { key: "duration", property: "animation-duration", description: "Shimmer cycle length.", consumers: at(SKELETON, "1.5s") },
    { key: "logo-width", property: "width", description: "Logo-plate placeholder width.", consumers: at(SKELETON, "104px") },
    { key: "logo-height", property: "height", description: "Logo-plate placeholder height.", consumers: at(SKELETON, "24px") },
    { key: "pill-width", property: "width", description: "Badge-pill placeholder width.", consumers: at(SKELETON, "64px") },
    { key: "pill-height", property: "height", description: "Badge-pill placeholder height.", consumers: at(SKELETON, "18px") },
    { key: "line-h1-height", property: "height", description: "Display-line placeholder height.", consumers: at(SKELETON, "24px") },
    { key: "line-heading-height", property: "height", description: "Heading-line placeholder height.", consumers: at(SKELETON, "18px") },
    { key: "line-body-height", property: "height", description: "Body-line placeholder height.", consumers: at(SKELETON, "14px") },
    { key: "avatar-size", property: "width / height", description: "Avatar placeholder diameter.", consumers: at(SKELETON, "40px") },
    { key: "avatar-lg-size", property: "width / height", description: "Large avatar placeholder diameter.", consumers: at(SKELETON, "64px") },
    { key: "badge-width", property: "width", description: "Row-badge placeholder width.", consumers: at(SKELETON, "72px") },
    { key: "badge-height", property: "height", description: "Row-badge placeholder height.", consumers: at(SKELETON, "22px") },
    { key: "row-gap", property: "gap", description: "Skeleton row gap.", consumers: at(SKELETON, "var(--spacing-3, 0.75rem)") },
    { key: "row-padding", property: "padding", description: "Skeleton row inset.", consumers: at(SKELETON, "var(--spacing-3, 0.75rem) 0") },
    { key: "row-border-bottom", property: "border-bottom", description: "Skeleton row separator.", consumers: at(SKELETON, "1px solid var(--border-default, #e5e7eb)") },
  ],
};

const spinnerFamily: ComponentTokenFamily = {
  family: "spinner",
  prefix: "spinner",
  description: "Inline loading ring — track, leading edge, an optional theme glyph, per-size geometry, cycle length, the delayed fade-in and the visible words.",
  tokens: [
    { key: "track-color", property: "border-color", description: "Ring track colour.", consumers: at(SPINNER, "var(--border-default, #e5e7eb)") },
    { key: "edge-color", property: "border-top-color", description: "Leading-edge colour (default tone).", consumers: at(SPINNER, "var(--text-tertiary, #6b7280)") },
    { key: "primary-edge-color", property: "border-top-color", description: "Leading-edge colour (primary tone).", consumers: at(SPINNER, "var(--primary, #111827)") },
    { key: "glyph", property: "mask-image", description: "Glyph drawn in place of the ring: a mask image, e.g. `url(\"data:image/svg+xml,...\")`. Unset keeps the border ring.", consumers: at(SPINNER, "none") },
    { key: "glyph-color", property: "background-color", description: "Glyph ink (default tone; the primary tone inks the glyph with `primary-edge-color`).", consumers: at(SPINNER, "currentColor") },
    { key: "radius", property: "border-radius", description: "Ring rounding.", consumers: at(SPINNER, "var(--radius-full, 9999px)") },
    { key: "duration", property: "animation-duration", description: "Rotation cycle length.", consumers: at(SPINNER, "var(--motion-duration-1500, 1500ms)") },
    { key: "xs-size", property: "width / height", description: "Extra-small ring diameter.", consumers: at(SPINNER, "12px") },
    { key: "xs-border-width", property: "border-width", description: "Extra-small ring stroke.", consumers: at(SPINNER, "var(--stroke-width-thin, 1px)") },
    { key: "sm-size", property: "width / height", description: "Small ring diameter.", consumers: at(SPINNER, "16px") },
    { key: "sm-border-width", property: "border-width", description: "Small ring stroke.", consumers: at(SPINNER, "var(--stroke-width-regular, 1.5px)") },
    { key: "md-size", property: "width / height", description: "Default ring diameter.", consumers: at(SPINNER, "24px") },
    { key: "md-border-width", property: "border-width", description: "Default ring stroke.", consumers: at(SPINNER, "var(--stroke-width-medium, 2px)") },
    { key: "appear-duration", property: "animation-duration", description: "Fade-in length once a `delay` passes.", consumers: at(SPINNER, "var(--motion-duration-500, 500ms)") },
    { key: "label-gap", property: "gap", description: "Space between the spinner and its visible words (`showLabel`).", consumers: at(SPINNER, "var(--spacing-2, 0.5rem)") },
    { key: "label-font-size", property: "font-size", description: "Visible words size (`showLabel`).", consumers: at(SPINNER, "var(--font-size-sm, 0.875rem)") },
    { key: "label-font-weight", property: "font-weight", description: "Visible words weight (`showLabel`).", consumers: at(SPINNER, "var(--font-weight-medium, 500)") },
    { key: "label-color", property: "color", description: "Visible words colour (`showLabel`).", consumers: at(SPINNER, "var(--text-secondary, #4b5563)") },
  ],
};

// VI-810: Stepper's rail variant, the side list of form sections (FormDeck's section
// rail). Sizes only: the ink is --text-primary, or over a photo the glass ink (light) or scrim ink (dark).
const stepperFamily: ComponentTokenFamily = {
  family: "stepper",
  prefix: "stepper",
  description: "Stepper's `rail` variant — row gap and inset, the space between mark and label, label size, weight and tracking, and the dot mark's size and current width.",
  tokens: [
    { key: "rail-gap", property: "gap", description: "Space between rail rows.", consumers: at(STEPPER, "0") },
    { key: "rail-padding", property: "padding", description: "Rail row inset.", consumers: at(STEPPER, "var(--spacing-2, 0.5rem) var(--spacing-1, 0.25rem)") },
    { key: "rail-mark-gap", property: "gap", description: "Space between the mark and the label.", consumers: at(STEPPER, "var(--spacing-3, 0.75rem)") },
    { key: "rail-font-size", property: "font-size", description: "Rail label size.", consumers: at(STEPPER, "var(--font-size-sm, 0.875rem)") },
    { key: "rail-font-weight", property: "font-weight", description: "Rail label weight.", consumers: at(STEPPER, "var(--font-weight-medium, 500)") },
    { key: "rail-letter-spacing", property: "letter-spacing", description: "Rail label tracking.", consumers: at(STEPPER, "normal") },
    { key: "rail-mark-size", property: "width / height", description: "Dot mark diameter.", consumers: at(STEPPER, "calc(var(--spacing-1, 0.25rem) * 1.5)") },
    { key: "rail-mark-active-width", property: "width", description: "The current row's mark, stretched to a pill.", consumers: at(STEPPER, "var(--spacing-5, 1.25rem)") },
  ],
};

const checkboxFamily: ComponentTokenFamily = {
  family: "checkbox",
  prefix: "checkbox",
  description:
    "Control sizing — the D3 Tier-2 `--checkbox-size` / `-radius` / `-bg` / `-border` set, promoted from the admin-ui audit to a bindable contract.",
  tokens: [
    { key: "size", property: "width / height", description: "Checkbox box size.", consumers: at(CHECKBOX, "1rem") },
    { key: "radius", property: "border-radius", description: "Checkbox corner rounding — square it for the editorial admin look.", consumers: at(CHECKBOX, "var(--radius-sm, 0.25rem)") },
    { key: "bg", property: "background-color", description: "Unchecked fill.", consumers: at(CHECKBOX, "transparent") },
    {
      key: "border",
      property: "outline-color",
      description: "Unchecked edge colour. Width and style come from the shared `control` edge, so `control.edge-width: 0` turns it off.",
      consumers: at(CHECKBOX, "var(--control-edge-color, var(--border-default, #e5e7eb))"),
    },
    {
      key: "edgeless-bg",
      property: "background-image",
      description: "Unchecked fill shown only while the shared edge is off (`control.edge-width: 0`), so the box still reads as a control.",
      consumers: at(CHECKBOX, "var(--control-edge-color, var(--border-default, #e5e7eb))"),
    },
    { key: "bg-checked", property: "background-color", description: "Checked fill.", consumers: at(CHECKBOX, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "border-checked", property: "outline-color", description: "Checked edge colour.", consumers: at(CHECKBOX, "var(--interactive-primary-bg, var(--primary, #111827))") },
  ],
};

const FOCUS_HALO = "color-mix(in srgb, var(--border-focus, #111827) 15%, transparent)";
const INVALID_HALO = "color-mix(in srgb, var(--border-error, #ef4444) 15%, transparent)";
const INVALID_HALO_FOCUSED = "color-mix(in srgb, var(--border-error, #ef4444) 30%, transparent)";

// VI-663 (filed from BL-1133). The control shapes Blacklight's editor draws
// visibly unlike the shipped defaults. Input's md keys fall back to the
// `--input-height-md` / `--input-padding-md` / `--input-radius-md` variables
// that predate the contract, so a scope that already sets those keeps working
// while the theme leaves the key unbound. A bound key wins.
// The unsized Textarea and Select keys drive the default `md` size.
const INPUT_MD_PADDING = "var(--spacing-3_5, 0.875rem) var(--spacing-4, 1rem)";
const INPUT_MD_PADDING_NUDGED =
  "calc(var(--spacing-3_5, 0.875rem) + var(--input-nudge, 0px)) var(--spacing-4, 1rem) calc(var(--spacing-3_5, 0.875rem) - var(--input-nudge, 0px))";

const inputFamily: ComponentTokenFamily = {
  family: "input",
  prefix: "input",
  description:
    "Input shape at the default `md` size. Each key falls back to the matching `--input-*-md` variable, so a scope that sets one still applies while the key is unbound; a bound key wins.",
  tokens: [
    {
      key: "md-height",
      property: "height",
      description: "`md` height. Unbound, the height follows the padding and the line. Bind `md-padding` with it.",
      consumers: at(INPUT, "var(--input-height-md, auto)"),
    },
    {
      key: "md-padding",
      property: "padding",
      description: "`md` padding. Also the padding of DialogField's medium well, so the well tracks the field.",
      consumers: [
        { file: INPUT, fallback: `var(--input-padding-md, ${INPUT_MD_PADDING})` },
        { file: INPUT, fallback: `var(--input-padding-md, ${INPUT_MD_PADDING_NUDGED})` },
        { file: DIALOG_FIELD, fallback: `var(--input-padding-md, ${INPUT_MD_PADDING})` },
      ],
    },
    {
      key: "md-radius",
      property: "border-radius",
      description: "`md` corner rounding. Also the rounding of DialogField's well.",
      consumers: each([INPUT, DIALOG_FIELD], "var(--input-radius-md, var(--radius-sm, 0.5rem))"),
    },
    // VI-699: the refused-value well, read by every text-entry control.
    {
      key: "bg-invalid",
      property: "background-color",
      description: "Well of a refused field (`aria-invalid`). Input, Textarea, Select and TagInput all read it. Unbound, Input uses `--surface-error-subtle` and the others keep their resting well.",
      consumers: [
        { file: INPUT, fallback: "var(--surface-error-subtle, color-mix(in srgb, var(--border-error, #ef4444) 6%, var(--field-control-bg, var(--input-bg, #f9fafb))))" },
        { file: INPUT, fallback: "var(--surface-error-subtle, color-mix(in srgb, var(--border-error, #ef4444) 6%, var(--field-control-bg, var(--surface-card))))" },
        { file: TEXTAREA, fallback: "var(--textarea-bg, var(--surface-interactive-default, #f9fafb))" },
        { file: SELECT, fallback: "var(--field-control-bg, var(--select-bg, var(--surface-interactive-default, #f9fafb)))" },
        { file: SELECT, fallback: "var(--field-control-bg, var(--surface-card))" },
        { file: TAG_INPUT, fallback: "var(--tag-input-bg, var(--surface-interactive-default, #f9fafb))" },
      ],
    },
  ],
};

const textareaFamily: ComponentTokenFamily = {
  family: "textarea",
  prefix: "textarea",
  description: "Textarea shape at the default `md` size.",
  tokens: [
    { key: "padding", property: "padding", description: "`md` padding.", consumers: at(TEXTAREA, INPUT_MD_PADDING) },
    { key: "radius", property: "border-radius", description: "`md` corner rounding.", consumers: at(TEXTAREA, "var(--radius-sm, 0.5rem)") },
  ],
};

const selectFamily: ComponentTokenFamily = {
  family: "select",
  prefix: "select",
  description: "Select trigger shape at the default `md` size.",
  tokens: [
    {
      key: "height",
      property: "height",
      description: "`md` trigger height. Unbound, the height follows the padding and the line. Bind `padding` with it.",
      consumers: [
        { file: SELECT, fallback: "auto" },
        { file: SELECT, fallback: "calc(1lh + var(--spacing-3_5, 0.875rem) * 2 + 2px)" },
      ],
    },
    { key: "padding", property: "padding", description: "`md` trigger padding.", consumers: at(SELECT, INPUT_MD_PADDING) },
    { key: "radius", property: "border-radius", description: "`md` trigger corner rounding.", consumers: at(SELECT, "var(--radius-sm, 0.5rem)") },
  ],
};

const tagInputFamily: ComponentTokenFamily = {
  family: "tag-input",
  prefix: "tag-input",
  description:
    "TagInput — the field around the tags, each held tag, and the opt-in typing slot (`entryAs=\"slot\"`). The slot follows the tag's shape unless its own keys are set.",
  tokens: [
    { key: "min-height", property: "min-height", description: "Field minimum height. The field grows as tags wrap.", consumers: at(TAG_INPUT, "2.25rem") },
    { key: "padding", property: "padding", description: "Field padding around the tags.", consumers: at(TAG_INPUT, "var(--spacing-1, 0.25rem) var(--spacing-2, 0.5rem)") },
    { key: "radius", property: "border-radius", description: "Field corner rounding.", consumers: at(TAG_INPUT, "var(--radius-md, 0.375rem)") },
    { key: "tag-height", property: "height", description: "Held-tag height. Unbound, the tag is as tall as its line.", consumers: at(TAG_INPUT, "auto") },
    { key: "tag-padding-x", property: "padding-left / padding-right", description: "Held-tag horizontal padding.", consumers: at(TAG_INPUT, "var(--spacing-2, 0.5rem)") },
    { key: "tag-font-size", property: "font-size", description: "Held-tag type size. The typing slot types at it too.", consumers: each([TAG_INPUT, TAG_INPUT], "var(--font-size-xs, 0.75rem)") },
    { key: "tag-font-weight", property: "font-weight", description: "Held-tag weight. Unbound, the tag inherits its row's weight.", consumers: at(TAG_INPUT, "revert-layer") },
    { key: "tag-radius", property: "border-radius", description: "Held-tag corner rounding (a pill today).", consumers: at(TAG_INPUT, "var(--radius-full, 9999px)") },
    { key: "slot-height", property: "height", description: "Typing-slot height. Follows `tag-height`.", consumers: at(TAG_INPUT, "var(--tag-input-tag-height, 1.375rem)") },
    { key: "slot-padding-x", property: "padding-left / padding-right", description: "Typing-slot horizontal padding. Follows `tag-padding-x`.", consumers: at(TAG_INPUT, "var(--tag-input-tag-padding-x, var(--spacing-2, 0.5rem))") },
    { key: "slot-radius", property: "border-radius", description: "Typing-slot corner rounding. Follows `tag-radius`.", consumers: at(TAG_INPUT, "var(--tag-input-tag-radius, var(--radius-full, 9999px))") },
    { key: "slot-min-width", property: "min-width", description: "Typing-slot minimum width. The slot grows with what is typed.", consumers: at(TAG_INPUT, "4rem") },
  ],
};

// VI-655 (filed from BL-1090). One shared set of edge tokens that every form
// control reads for its resting edge, so a single binding turns every edge off:
//
//   components:
//     control:
//       edge-width: "0"     # or the top-level shorthand `edges: off`
//
// The edge is drawn with `outline` + a matching negative `outline-offset` over
// a transparent geometry border, never with a visible `border`: it takes no
// layout space, so the switch never moves anything, and no consumer needs a
// `border-color … !important` override to remove it. Focus and invalid draw
// with `state-edge-width`, which the switch deliberately does not touch.
const EDGE_CONTROLS = [INPUT, NUMBER_INPUT, TEXTAREA, SELECT, CHECKBOX, SWITCH, TAG_INPUT, BUTTON];
const controlFamily: ComponentTokenFamily = {
  family: "control",
  prefix: "control",
  description:
    "The one switch for form-control edges (VI-655). Every form control draws its resting edge from these, so `edge-width: 0` removes every resting edge at once, dashed edges included, with no layout shift.",
  tokens: [
    {
      key: "edge-width",
      property: "outline-width",
      description: "THE switch. Resting-edge weight for every form control; `0` turns every resting edge off.",
      consumers: [
        ...each(EDGE_CONTROLS, "1px"),
        { file: FIELD, fallback: "1px" },
        { file: CHIP, fallback: "var(--stroke-width-thin, 1px)" },
        { file: FILE_UPLOAD, fallback: "1px" },
        { file: EMPTY_STATE, fallback: "1px" },
      ],
    },
    {
      key: "edge-color",
      property: "outline-color",
      description: "Resting-edge colour. A component's own `--<component>-border` override still wins over it.",
      consumers: each([INPUT, NUMBER_INPUT, TEXTAREA, SELECT, CHECKBOX, TAG_INPUT, CHIP, FILE_UPLOAD, EMPTY_STATE, BUTTON, FIELD], "var(--border-default, #e5e7eb)"),
    },
    {
      key: "edge-style",
      property: "outline-style",
      description: "Resting-edge style for solid edges.",
      consumers: each([...EDGE_CONTROLS, CHIP], "solid"),
    },
    {
      key: "drop-edge-width",
      property: "outline-width",
      description: "Dashed-edge weight (file-upload draws it at 2×). Follows `edge-width` unless set — set it alone to keep dashed edges while solid edges are off.",
      consumers: each([FILE_UPLOAD, EMPTY_STATE, TAG_INPUT], "var(--control-edge-width, 1px)"),
    },
    {
      key: "drop-edge-style",
      property: "outline-style",
      description: "Dashed-edge style for drop targets, empty states and the TagInput typing slot.",
      consumers: each([FILE_UPLOAD, EMPTY_STATE, TAG_INPUT], "dashed"),
    },
    {
      key: "state-edge-width",
      property: "outline-width",
      description: "Focus and invalid edge weight. Independent of `edge-width`, so focus and invalid stay visible with edges off.",
      consumers: each([INPUT, NUMBER_INPUT, TEXTAREA, SELECT, CHECKBOX, SWITCH, TAG_INPUT], "1px"),
    },
    // VI-663: the refused-value look on Input, Textarea and Select — a ring in
    // the error colour plus a halo around it. Neither reads `edge-width`, so
    // invalid stays visible with edges off.
    {
      key: "invalid-ring-width",
      property: "box-shadow (Input) / outline-width",
      description: "Width of the error-colour ring on a refused value. Unbound, Input draws a 1.5px inset ring and Textarea and Select draw it at `state-edge-width`.",
      consumers: [
        ...each([INPUT, INPUT], "1.5px"),
        ...each([TEXTAREA, TEXTAREA, SELECT, SELECT], "var(--control-state-edge-width, 1px)"),
      ],
    },
    {
      key: "invalid-halo-width",
      property: "box-shadow",
      description: "Width of the soft error-colour halo outside the ring. Unbound, Input draws none and Textarea and Select draw it at `--focus-ring-width`.",
      consumers: [
        { file: INPUT, fallback: "0px" },
        ...each([TEXTAREA, SELECT], "var(--focus-ring-width, 2px)"),
      ],
    },
    // VI-699: colours of the focus halo and the refused field's ring and halo.
    {
      key: "focus-halo-color",
      property: "box-shadow",
      description: "Focus halo colour, apart from the ring (`border-focus`). Unbound, 15% of `border-focus`.",
      consumers: each([INPUT, TEXTAREA, SELECT, TAG_INPUT], FOCUS_HALO),
    },
    {
      key: "focus-halo-width",
      property: "box-shadow",
      description: "Focus halo width, apart from `--focus-ring-width` (the focus ring's own width). Unbound, `--focus-ring-width`. Also the halo of a focused refused field.",
      consumers: each([INPUT, TEXTAREA, SELECT, TAG_INPUT], "var(--focus-ring-width, 2px)"),
    },
    {
      key: "invalid-ring-color",
      property: "box-shadow (Input) / outline-color",
      description: "Colour of the ring on a refused value. Unbound, `--border-error`.",
      consumers: each([INPUT, TEXTAREA, SELECT], "var(--border-error, #ef4444)"),
    },
    {
      key: "invalid-halo-color",
      property: "box-shadow",
      description: "Colour of the halo around a refused value's ring. Unbound, 15% of `--border-error` (30% on a focused Input).",
      consumers: [...each([INPUT, TEXTAREA, SELECT], INVALID_HALO), ...at(INPUT, INVALID_HALO_FOCUSED)],
    },
  ],
};

// VI-656 (filed from BL-1090). Type treatment — size, case and tracking — on
// Field label, Button and Text, the Switch's dimensions, and (on Text) a
// warning tone, following the badge precedent above. Every hook defaults to
// what shipped before it existed. The inherited type properties (case,
// tracking) are declared in `@layer visor-base` with a `revert-layer`
// fallback, so an unset hook is exactly "as if the declaration were absent":
// every consumer rule, layered or unlayered, still wins, and otherwise the
// element inherits or keeps the `<button>` UA `normal` / `none`. An unlayered
// declaration cannot do that — `inherit` beats a layered utility and
// `revert-layer` drops an unlayered consumer rule. None of these hooks draws an
// edge: the dlg outline Button and the Switch track take theirs from the
// `control` family, so `control.edge-width: 0` still removes them.
const fieldFamily: ComponentTokenFamily = {
  family: "field",
  prefix: "field",
  description:
    "Field's parts: the label (size, weight, line height, case, tracking, colour, the \"optional\" mark), the hint, the error line (a theme error colour, weight, icon gap and size) and the `FieldControl` box a control sits in (height, corners, fill, focus ring, invalid fill and line, the control's padding, type and placeholder, the tall box for a Textarea). Under `data-glass=\"on\"` the box reads the glass layer's control values and the error line its on-photo ink.",
  tokens: [
    { key: "gap", property: "gap", description: "Space between the label, the control, the hint and the error line.", consumers: at(FIELD, "var(--spacing-2, 0.5rem)") },
    { key: "text-inset", property: "padding-inline-start", description: "Start inset of the label, the hint and the error line, so their text lines up inside the box's corner.", consumers: [{ file: FIELD, fallback: "0" }, { file: FIELD, fallback: "0" }, { file: FIELD, fallback: "0" }] },
    { key: "label-font-weight", property: "font-weight", description: "Label weight.", consumers: at(FIELD, "var(--font-weight-medium, 500)") },
    { key: "label-line-height", property: "line-height", description: "Label line height.", consumers: at(FIELD, "1.4") },
    { key: "label-optional-color", property: "color", description: "Colour of the \"optional\" mark after the label (`FieldLabel optional`).", consumers: at(FIELD, "var(--text-secondary, currentColor)") },
    { key: "label-optional-font-weight", property: "font-weight", description: "Weight of the \"optional\" mark.", consumers: at(FIELD, "var(--font-weight-normal, 400)") },
    {
      key: "description-font-size",
      property: "font-size",
      description: "Hint (`FieldDescription`) type size. Drives both the standard and editorial-density steps.",
      consumers: [
        { file: FIELD, fallback: "var(--font-size-xs, 0.75rem)" },
        { file: FIELD, fallback: "11px" },
      ],
    },
    {
      key: "description-color",
      property: "color",
      description: "Hint colour. Drives both the standard and editorial-density steps.",
      consumers: [
        { file: FIELD, fallback: "var(--text-secondary, currentColor)" },
        { file: FIELD, fallback: "var(--text-tertiary)" },
      ],
    },
    { key: "description-line-height", property: "line-height", description: "Hint line height.", consumers: at(FIELD, "1.5") },
    { key: "error-color", property: "color", description: "The error line's colour, icon included. Under `data-glass=\"on\"` the glass layer's on-photo ink (`glass.ink`) draws it instead.", consumers: at(FIELD, "var(--text-error, currentColor)") },
    { key: "error-font-weight", property: "font-weight", description: "Error line weight.", consumers: at(FIELD, "var(--font-weight-normal, 400)") },
    { key: "error-line-height", property: "line-height", description: "Error line height.", consumers: at(FIELD, "inherit") },
    { key: "error-icon-gap", property: "gap", description: "Space between the error icon and its message.", consumers: at(FIELD, "calc(var(--spacing-1, 0.25rem) + var(--spacing-1, 0.25rem) / 2)") },
    { key: "error-icon-size", property: "width / height", description: "Error icon size: the icon's width and height, whatever size the icon was passed at. It sits centred on the message's first line.", consumers: at(FIELD, "1.077em") },
    { key: "error-fill", property: "background-color", description: "`FieldControl` fill while its control is invalid. Under glass, the glass hover fill.", consumers: at(FIELD, "var(--input-bg-invalid, var(--surface-error-subtle, color-mix(in srgb, var(--border-error, #ef4444) 6%, var(--field-control-bg, var(--input-bg, #f9fafb)))))") },
    { key: "error-line", property: "box-shadow (inset ring)", description: "`FieldControl` edge colour while its control is invalid. Under glass, the on-photo ink.", consumers: at(FIELD, "var(--control-invalid-ring-color, var(--border-error, #ef4444))") },
    { key: "error-line-width", property: "box-shadow (inset ring)", description: "`FieldControl` edge width while its control is invalid.", consumers: at(FIELD, "var(--control-invalid-ring-width, 1.5px)") },
    { key: "control-height", property: "height", description: "`FieldControl` box height.", consumers: at(FIELD, "var(--input-md-height, 2.75rem)") },
    { key: "control-radius", property: "border-radius", description: "`FieldControl` corner radius.", consumers: at(FIELD, "var(--input-md-radius, var(--input-radius-md, var(--radius-sm, 0.5rem)))") },
    { key: "control-fill", property: "background-color", description: "`FieldControl` fill. Under glass, the glass control fill.", consumers: at(FIELD, "var(--field-control-bg, var(--input-bg, var(--surface-interactive-default, #f9fafb)))") },
    { key: "control-fill-hover", property: "background-color", description: "`FieldControl` fill on hover and focus. Unset, the resting fill. Under glass, the glass hover fill.", consumers: [{ file: FIELD, fallback: "var(--field-control-fill, var(--field-control-bg, var(--input-bg, var(--surface-interactive-default, #f9fafb))))" }, { file: FIELD, fallback: "var(--field-control-fill, var(--field-control-bg, var(--input-bg, var(--surface-interactive-default, #f9fafb))))" }] },
    { key: "control-focus-ring-color", property: "box-shadow (inset ring)", description: "Focus ring colour: 1px on pointer focus, the full ring on keyboard focus. Under glass, the glass control ink.", consumers: [{ file: FIELD, fallback: "var(--border-focus, #111827)" }, { file: FIELD, fallback: "var(--border-focus, #111827)" }] },
    { key: "control-focus-ring-width", property: "box-shadow (inset ring)", description: "Keyboard focus ring width. Unset, the shared focus ring width.", consumers: at(FIELD, "var(--focus-ring-width, 2px)") },
    { key: "control-padding-x", property: "padding-inline", description: "Side inset of the control inside the box.", consumers: [{ file: FIELD, fallback: "var(--spacing-4, 1rem)" }, { file: FIELD, fallback: "var(--spacing-4, 1rem)" }] },
    { key: "control-font-size", property: "font-size", description: "The control's type size inside the box.", consumers: at(FIELD, "var(--font-size-sm, 0.875rem)") },
    { key: "control-font-weight", property: "font-weight", description: "The control's weight inside the box.", consumers: at(FIELD, "inherit") },
    { key: "control-letter-spacing", property: "letter-spacing", description: "The control's tracking inside the box.", consumers: at(FIELD, "inherit") },
    { key: "control-placeholder-color", property: "color", description: "Placeholder colour inside the box, the Select trigger's placeholder included.", consumers: at(FIELD, "var(--input-placeholder-color, var(--text-secondary, #9ca3af))") },
    { key: "control-tall-min-height", property: "min-height", description: "The tall box's (`FieldControl tall`) shortest; it grows with the Textarea's content.", consumers: at(FIELD, "6.25rem") },
    { key: "control-tall-max-height", property: "max-height", description: "The tall box's tallest; the Textarea scrolls beyond it.", consumers: at(FIELD, "none") },
    { key: "control-tall-padding-y", property: "padding-block", description: "Top and bottom inset of the Textarea in the tall box.", consumers: at(FIELD, "var(--spacing-3_5, 0.875rem)") },
    {
      key: "label-font-size",
      property: "font-size",
      description: "Label type size. Drives both the standard and editorial-density steps.",
      consumers: [
        { file: FIELD, fallback: "var(--font-size-sm, 0.875rem)" },
        { file: FIELD, fallback: "13px" },
      ],
    },
    { key: "label-text-transform", property: "text-transform", description: "Label casing.", consumers: at(FIELD, "revert-layer") },
    { key: "label-letter-spacing", property: "letter-spacing", description: "Label tracking.", consumers: at(FIELD, "revert-layer") },
    {
      key: "label-color",
      property: "color",
      description: "Label colour. Drives both the standard and editorial-density steps.",
      consumers: [
        { file: FIELD, fallback: "var(--text-primary, currentColor)" },
        { file: FIELD, fallback: "var(--text-secondary)" },
      ],
    },
  ],
};

/** Button sizes, each with its shipped type size and corner rounding. */
const BUTTON_SIZES = [
  { size: "sm", fontSize: ["var(--font-size-xs, 0.75rem)", "0.8125rem"], fontWeight: "var(--font-weight-medium, 500)", radius: "var(--radius-md, 0.375rem)" },
  { size: "md", fontSize: ["var(--font-size-sm, 0.875rem)"], fontWeight: "var(--font-weight-medium, 500)", radius: "var(--radius-md, 0.375rem)" },
  { size: "lg", fontSize: ["var(--font-size-base, 1rem)"], fontWeight: "var(--font-weight-medium, 500)", radius: "var(--radius-md, 0.375rem)" },
  { size: "dlg", fontSize: ["var(--font-size-2xs, 0.6875rem)"], fontWeight: "var(--font-weight-semibold, 600)", radius: "var(--radius-lg, 0.5rem)" },
];
const buttonFamily: ComponentTokenFamily = {
  family: "button",
  prefix: "button",
  description:
    "Button type treatment and rounding. The unprefixed keys set every size at once; a size key (`dlg-radius`) overrides one size.",
  tokens: [
    // VI-699: fill and ink per variant, apart from the shared `interactive-*`
    // roles (Switch's on track reads `interactive-primary-bg`).
    { key: "icon-gap", property: "gap", description: "Gap between an icon and its label, on every size. Apart from `icon-pad` (the icon-only hit target).", consumers: at(BUTTON, "var(--spacing-2, 0.5rem)") },
    { key: "default-bg", property: "background-color", description: "`default` variant fill, apart from `interactive-primary-bg`.", consumers: at(BUTTON, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "default-bg-hover", property: "background-color", description: "`default` variant fill on hover.", consumers: at(BUTTON, "var(--interactive-primary-bg-hover, #1f2937)") },
    { key: "default-text", property: "color", description: "`default` variant ink, apart from `interactive-primary-text`.", consumers: at(BUTTON, "var(--interactive-primary-text, #f9fafb)") },
    { key: "dlg-destructive-bg", property: "background-color", description: "`dlg` size `destructive` fill, the subtle error face. Apart from `interactive-destructive-bg` (the solid destructive button).", consumers: at(BUTTON, "var(--surface-error-subtle, color-mix(in srgb, var(--destructive, #ef4444) 8%, transparent))") },
    { key: "dlg-destructive-bg-hover", property: "background-color", description: "`dlg` size `destructive` fill on hover.", consumers: at(BUTTON, "color-mix(in srgb, var(--destructive, #ef4444) 14%, transparent)") },
    { key: "dlg-destructive-text", property: "color", description: "`dlg` size `destructive` ink.", consumers: at(BUTTON, "var(--text-error, var(--destructive, #b91c1c))") },
    { key: "hero-bg", property: "background-color", description: "`hero` variant fill, the solid face for special moments. Unbound, it is the `default` look.", consumers: at(BUTTON, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "hero-bg-hover", property: "background-color", description: "`hero` variant fill on hover.", consumers: at(BUTTON, "var(--interactive-primary-bg-hover, #1f2937)") },
    { key: "hero-text", property: "color", description: "`hero` variant ink.", consumers: at(BUTTON, "var(--interactive-primary-text, #f9fafb)") },
    { key: "ghost-text", property: "color", description: "`ghost` variant ink at rest. The `dlg` size rests in secondary ink.", consumers: [...at(BUTTON, "var(--text-primary, #111827)"), ...at(BUTTON, "var(--text-secondary, #6b7280)")] },
    { key: "ghost-text-hover", property: "color", description: "`ghost` variant ink on hover.", consumers: [...at(BUTTON, "var(--text-primary, #111827)"), ...at(BUTTON, "var(--text-secondary, #6b7280)")] },
    { key: "md-height", property: "height", description: "`md` height. Bind `auto` with `md-padding` to let the padding set the height.", consumers: at(BUTTON, "var(--label-box-height)") },
    { key: "md-padding", property: "padding", description: "`md` padding.", consumers: at(BUTTON, "0 var(--spacing-4, 1rem)") },
    { key: "dlg-padding", property: "padding", description: "`dlg` padding.", consumers: at(BUTTON, "var(--spacing-2, 0.5rem) var(--spacing-3, 0.75rem)") },
    // VI-807: the pill hooks. With `radius` / `icon-radius` at `999px` they draw
    // the Honcho kit's pill: a taller `lg`, a lifted default face, a grow on
    // hover and a press. Unbound, every one renders as before.
    { key: "lg-height", property: "height", description: "`lg` height (`54px` for the kit's pill).", consumers: at(BUTTON, "var(--label-box-height)") },
    { key: "lg-padding", property: "padding", description: "`lg` padding.", consumers: at(BUTTON, "0 var(--spacing-6, 1.5rem)") },
    { key: "default-shadow", property: "box-shadow", description: "`default` variant drop shadow. Unbound, no shadow is declared.", consumers: at(BUTTON, "revert-layer") },
    { key: "default-shadow-hover", property: "box-shadow", description: "`default` variant drop shadow on hover. Defaults to `default-shadow`.", consumers: at(BUTTON, "var(--button-default-shadow, revert-layer)") },
    { key: "outline-text", property: "color", description: "`outline` variant ink.", consumers: at(BUTTON, "var(--text-primary, #111827)") },
    { key: "outline-bg-hover", property: "background-color", description: "`outline` variant fill on hover.", consumers: at(BUTTON, "var(--surface-muted, #f3f4f6)") },
    // VI-824: the kit's outline squircle button ('Not Now'): 0 26px, 520, a 24% ink ring.
    { key: "outline-bg", property: "background-color", description: "`outline` variant fill at rest. Unbound, it is transparent.", consumers: at(BUTTON, "transparent") },
    { key: "outline-padding", property: "padding", description: "`outline` variant padding on every labelled size, over the size's own padding (`0 26px` for the kit). Unbound, each size keeps its padding.", consumers: at(BUTTON, null) },
    { key: "outline-font-weight", property: "font-weight", description: "`outline` variant weight on every size, over the size and family weights (`520` for the kit). Unbound, each size keeps its weight.", consumers: at(BUTTON, null) },
    { key: "outline-ring-color", property: "outline-color", description: "`outline` variant ring colour, apart from the shared `--control-edge-color`.", consumers: at(BUTTON, "var(--control-edge-color, var(--border-strong, #e5e7eb))") },
    { key: "outline-backdrop-filter", property: "backdrop-filter", description: "`outline` variant backdrop filter, so it can frost over a photo like the glass icon button. Unbound, none.", consumers: at(BUTTON, "none") },
    { key: "hover-scale", property: "scale", description: "Grow on hover, every variant (`1.06` for the kit). Off for disabled, gated and pending buttons.", consumers: at(BUTTON, "revert-layer") },
    { key: "press-scale", property: "scale", description: "Scale while pressed (`0.97` for the kit). Replaces the hover grow while held.", consumers: at(BUTTON, "revert-layer") },
    { key: "press-transform", property: "transform", description: "Press nudge. Bind `none` when `press-scale` carries the press.", consumers: at(BUTTON, "translateY(1px)") },
    { key: "press-duration", property: "transition-duration", description: "How fast the press lands. Unbound, it is instant.", consumers: at(BUTTON, "0s") },
    { key: "motion-duration", property: "transition-duration", description: "Duration of the fill, ink, grow, shadow and arrow-swap transitions.", consumers: at(BUTTON, "var(--motion-duration-150, 150ms)") },
    { key: "motion-easing", property: "transition-timing-function", description: "Curve of the fill, ink, grow, shadow and arrow-swap transitions.", consumers: at(BUTTON, "var(--motion-easing-default, ease-in-out)") },
    {
      key: "text-transform",
      property: "text-transform",
      description: "Casing for every size.",
      consumers: BUTTON_SIZES.map(() => ({ file: BUTTON, fallback: "revert-layer" })),
    },
    {
      key: "letter-spacing",
      property: "letter-spacing",
      description: "Tracking for every size.",
      consumers: BUTTON_SIZES.map(() => ({ file: BUTTON, fallback: "revert-layer" })),
    },
    {
      key: "font-weight",
      property: "font-weight",
      description: "Weight for every size.",
      consumers: BUTTON_SIZES.map(({ fontWeight }) => ({ file: BUTTON, fallback: fontWeight })),
    },
    {
      key: "radius",
      property: "border-radius",
      description: "Corner rounding for every size (`999px` for a pill).",
      consumers: [
        ...BUTTON_SIZES.map(({ radius }) => ({ file: BUTTON, fallback: radius })),
        { file: BUTTON, fallback: "var(--radius-md, 0.375rem)" },
      ],
    },
    ...BUTTON_SIZES.flatMap(({ size, fontSize, fontWeight, radius }) => [
      {
        key: `${size}-font-size`,
        property: "font-size",
        description:
          fontSize.length > 1
            ? `\`${size}\` type size. Drives both the standard and editorial-density steps.`
            : `\`${size}\` type size.`,
        consumers: fontSize.map((fallback) => ({ file: BUTTON, fallback })),
      },
      {
        key: `${size}-font-weight`,
        property: "font-weight",
        description: `\`${size}\` weight.`,
        consumers: at(BUTTON, `var(--button-font-weight, ${fontWeight})`),
      },
      {
        key: `${size}-text-transform`,
        property: "text-transform",
        description: `\`${size}\` casing.`,
        consumers: at(BUTTON, "var(--button-text-transform, revert-layer)"),
      },
      {
        key: `${size}-letter-spacing`,
        property: "letter-spacing",
        description: `\`${size}\` tracking.`,
        consumers: at(BUTTON, "var(--button-letter-spacing, revert-layer)"),
      },
      {
        key: `${size}-radius`,
        property: "border-radius",
        description: `\`${size}\` corner rounding.`,
        consumers: at(BUTTON, `var(--button-radius, ${radius})`),
      },
    ]),
    // VI-659: the icon-only size. A square box of glyph + 2 × pad.
    // VI-658: InlineEdit's pencil is the same mark, so it reads the same size,
    // pad and ink.
    {
      key: "icon-size",
      property: "width / height / font-size",
      description: "Icon-only (`size=\"icon\"`) glyph size. The square box is this plus `icon-pad` on every side. Also sizes the InlineEdit pencil and the SaveStatus retry mark.",
      consumers: [...each(Array(5).fill(BUTTON), "1rem"), ...each(Array(3).fill(INLINE_EDIT), "1rem"), ...each(Array(3).fill(SAVE_STATUS), "1rem")],
    },
    {
      key: "icon-pad",
      property: "width / height",
      description: "Icon-only hit-target pad around the glyph, on every side. Also the hit target of the InlineEdit pencil and the SaveStatus retry mark.",
      consumers: [...each([BUTTON, BUTTON], "var(--spacing-2, 0.5rem)"), ...at(INLINE_EDIT, "var(--spacing-2, 0.5rem)"), ...at(SAVE_STATUS, "var(--spacing-2, 0.5rem)")],
    },
    {
      key: "icon-radius",
      property: "border-radius",
      description: "Icon-only corner rounding (`999px` for a round mark).",
      consumers: at(BUTTON, "var(--button-radius, var(--radius-md, 0.375rem))"),
    },
    {
      key: "icon-ghost-color",
      property: "color",
      description: "Icon-only ghost ink at rest. Hover comes up to `--text-primary`. Also the ink of the InlineEdit pencil and the SaveStatus retry mark.",
      consumers: [...at(BUTTON, "var(--text-secondary, #6b7280)"), ...at(INLINE_EDIT, "var(--text-secondary, #6b7280)"), ...at(SAVE_STATUS, "var(--text-secondary, #6b7280)")],
    },
  ],
};

/** Text sizes and the type size each shipped with. */
const TEXT_SIZES = [
  { size: "xs", fontSize: "var(--font-size-xs, 0.75rem)" },
  { size: "sm", fontSize: "var(--font-size-sm, 0.875rem)" },
  { size: "md", fontSize: "var(--font-size-base, 1rem)" },
  { size: "lg", fontSize: "var(--font-size-lg, 1.125rem)" },
  { size: "xl", fontSize: "var(--font-size-xl, 1.25rem)" },
];
// Every key begins with a size, so the family never claims a Tier-1 `--text-*`
// colour role (`--text-primary`, `--text-warning`, …) that shares its prefix.
const textFamily: ComponentTokenFamily = {
  family: "text",
  prefix: "text",
  description:
    "Text type treatment, per size — set `sm-font-size: 13px` for a 13px step, or caps and tracking on `xs` for a state tag. `eyebrow` also takes a weight, colour and gap. Every key begins with a size.",
  tokens: TEXT_SIZES.flatMap(({ size, fontSize }) => [
    { key: `${size}-font-size`, property: "font-size", description: `\`${size}\` type size.`, consumers: at(TEXT, fontSize) },
    { key: `${size}-text-transform`, property: "text-transform", description: `\`${size}\` casing.`, consumers: at(TEXT, "revert-layer") },
    { key: `${size}-letter-spacing`, property: "letter-spacing", description: `\`${size}\` tracking.`, consumers: at(TEXT, "revert-layer") },
  ]).concat([
    // VI-801: the eyebrow, an all-caps label above a section. It drops Text's default
    // weight and colour classes, so its own weight, colour and gap keys set them.
    { key: "eyebrow-font-size", property: "font-size", description: "`eyebrow` type size.", consumers: at(TEXT, "var(--font-size-xs, 0.75rem)") },
    { key: "eyebrow-text-transform", property: "text-transform", description: "`eyebrow` casing.", consumers: at(TEXT, "uppercase") },
    { key: "eyebrow-letter-spacing", property: "letter-spacing", description: "`eyebrow` tracking.", consumers: at(TEXT, "var(--letter-spacing-wide, 0.05em)") },
    { key: "eyebrow-font-weight", property: "font-weight", description: "`eyebrow` weight, unless the caller passes `weight`.", consumers: at(TEXT, "var(--font-weight-semibold, 600)") },
    { key: "eyebrow-color", property: "color", description: "`eyebrow` colour, unless the caller passes `color`.", consumers: at(TEXT, "var(--text-secondary, #6b7280)") },
    { key: "eyebrow-gap", property: "gap", description: "Space between an `eyebrow` and a leading dot or icon.", consumers: at(TEXT, "var(--spacing-2, 0.5rem)") },
  ]),
};

// VI-693 adds the knob and hover colours. Unbound they read the pair Switch
// always read (`--surface-page` for the knob, `--border-strong` under the
// pointer). A dark, borderless theme cannot leave them there: its page colour
// is a black knob on a dark track (under 3:1, WCAG 1.4.11) and its
// `--border-strong` is transparent, so the hovered track vanishes.
const switchFamily: ComponentTokenFamily = {
  family: "switch",
  prefix: "switch",
  description:
    "Switch track and knob dimensions (default size; `size=\"sm\"` keeps its own) and colours. Set `knob-inset` to size the knob from the track: it sits that far from the track's outer edge on every side.",
  tokens: [
    { key: "track-width", property: "width", description: "Track width.", consumers: at(SWITCH, "2rem") },
    {
      key: "track-height",
      property: "height",
      description: "Track height. With `knob-inset` set, the knob is the track height less the inset on both sides.",
      consumers: at(SWITCH, "1.15rem"),
    },
    {
      key: "knob-inset",
      property: "width / height / transform (knob)",
      description:
        "Gap between the knob and the track's outer edge, on every side. Unset, the knob keeps its shipped 1rem size and position.",
      consumers: at(SWITCH, null),
    },
    { key: "track-bg", property: "background-color", description: "Unchecked track fill.", consumers: at(SWITCH, "var(--border-default, #e5e7eb)") },
    {
      key: "edge-color",
      property: "outline-color",
      description: "Track edge colour — transparent by default. Width and style come from the shared `control` edge, so `control.edge-width: 0` turns it off.",
      consumers: at(SWITCH, "transparent"),
    },
    {
      key: "track-hover-bg",
      property: "background-color (hover)",
      description: "Unchecked track fill under the pointer. Bind it in a borderless theme, where `--border-strong` is transparent.",
      consumers: at(SWITCH, "var(--border-strong, #d1d5db)"),
    },
    {
      key: "track-hover-bg-checked",
      property: "background-color (hover)",
      description: "Checked track fill under the pointer. Unbound it is `--border-strong`, as it always was; bind it to keep the checked fill under the pointer.",
      consumers: at(SWITCH, "var(--border-strong, #d1d5db)"),
    },
    {
      key: "knob-bg",
      property: "background-color (knob)",
      description: "Unchecked knob fill. Bind it in a dark theme, where the page colour is a black knob on a dark track.",
      consumers: at(SWITCH, "var(--surface-page, #ffffff)"),
    },
    {
      key: "knob-bg-checked",
      property: "background-color (knob)",
      description: "Checked knob fill. Independent of `knob-bg`, so a light unchecked knob can sit beside a dark knob on a bright checked track.",
      consumers: at(SWITCH, "var(--surface-page, #ffffff)"),
    },
  ],
};

// VI-657: the autosave readout. Font, case and tracking are inherited
// properties, so they fall back to revert-layer inside @layer visor-base
// (unset = absent, the VI-656 pattern).
const saveStatusFamily: ComponentTokenFamily = {
  family: "save-status",
  prefix: "save-status",
  description:
    "SaveStatus readout — the fixed-width slot, its type, the Syncing ink and the Unsaved dot, so the readout never reflows its row.",
  tokens: [
    { key: "width", property: "width", description: "Slot width. Unbound, the slot is as wide as the longest label in the current font plus the retry mark, the same in every state. Bind it to pin a width; a longer label then truncates inside it.", consumers: at(SAVE_STATUS, "auto") },
    { key: "syncing-color", property: "color", description: "Ink of the Syncing state (a first sync from an outside source). Unbound it reads `--text-secondary`.", consumers: at(SAVE_STATUS, "var(--text-secondary, #6b7280)") },
    { key: "font-size", property: "font-size", description: "Readout type size.", consumers: at(SAVE_STATUS, "var(--font-size-xs, 0.75rem)") },
    {
      key: "dot-size",
      property: "width / height",
      description: "Diameter of the status dot (`dot`), in every state but Unsaved. Also the Unsaved dot's, until `unsaved-dot-size` is set. The slot width does not change.",
      consumers: [
        { file: SAVE_STATUS, fallback: "var(--spacing-2, 0.5rem)" },
        { file: SAVE_STATUS, fallback: "var(--spacing-2, 0.5rem)" },
      ],
    },
    {
      key: "unsaved-dot-size",
      property: "width / height",
      description: "Diameter of the dot that draws Unsaved — the status dot while Unsaved, and the dot alone of `unsavedAs=\"dot\"`. Follows `dot-size`.",
      consumers: each([SAVE_STATUS, SAVE_STATUS], "var(--save-status-dot-size, var(--spacing-2, 0.5rem))"),
    },
    { key: "font-family", property: "font-family", description: "Readout family (e.g. the theme's mono).", consumers: at(SAVE_STATUS, "revert-layer") },
    { key: "text-transform", property: "text-transform", description: "Readout casing.", consumers: at(SAVE_STATUS, "revert-layer") },
    { key: "letter-spacing", property: "letter-spacing", description: "Readout tracking.", consumers: at(SAVE_STATUS, "revert-layer") },
  ],
};

// VI-683. The tooltip's own ground and ink. Unbound it reads the inverse pair
// it always read (`--surface-overlay` under `--text-inverse`), so every theme
// renders identically. A dark theme needs the override: there both of those
// resolve dark, and `--text-inverse` cannot turn light for the tooltip because
// it is the dark ink Calendar, Badge and Chip set on light and accent fills.
const tooltipFamily: ComponentTokenFamily = {
  family: "tooltip",
  prefix: "tooltip",
  description:
    "Tooltip ground and ink, so a dark theme can keep the label legible without retuning the shared inverse pair other components read.",
  tokens: [
    { key: "bg", property: "background-color", description: "Tooltip ground.", consumers: at(TOOLTIP, "var(--surface-overlay, #111827)") },
    { key: "text", property: "color", description: "Tooltip label colour.", consumers: at(TOOLTIP, "var(--text-inverse, #ffffff)") },
  ],
};

// VI-666. ActionRow: one tappable list row. Each state has its own token, so a
// theme can lift the selected fill without retuning the shared surface ramp
// (Blacklight's dark selection rule: a lifted dark fill with a light inset edge,
// never white). The row has no resting edge. The selected edge is a state
// edge, drawn at `--control-state-edge-width` (the width focus and invalid use),
// so `edges: off` does not remove it: a state indicator needs 3:1 (WCAG 1.4.11).
const actionRowFamily: ComponentTokenFamily = {
  family: "action-row",
  prefix: "action-row",
  description:
    "ActionRow state fills, edge and geometry: rest, hover, open, selected and disabled each read their own token.",
  tokens: [
    { key: "min-height", property: "min-height", description: "Row floor height; the whole row is the target.", consumers: at(ACTION_ROW, "2.75rem") },
    { key: "padding", property: "padding", description: "Row inset, kept inside the hover and selected fills.", consumers: at(ACTION_ROW, "var(--spacing-2, 0.5rem) var(--spacing-3, 0.75rem)") },
    { key: "gap", property: "gap", description: "Gap between the leading slot, the title block and the trailing slot.", consumers: at(ACTION_ROW, "var(--spacing-3, 0.75rem)") },
    { key: "radius", property: "border-radius", description: "Row corner rounding (the hover and selected fill).", consumers: at(ACTION_ROW, "var(--radius-md, 0.375rem)") },
    { key: "hover-bg", property: "background-color", description: "Hover fill.", consumers: at(ACTION_ROW, "var(--surface-interactive-hover, #f3f4f6)") },
    { key: "open-bg", property: "background-color", description: "Fill of a row that has opened a picker or popover (`aria-expanded`).", consumers: at(ACTION_ROW, "var(--surface-interactive-hover, #f3f4f6)") },
    { key: "selected-bg", property: "background-color", description: "Selected fill. A lifted fill, never white.", consumers: at(ACTION_ROW, "var(--surface-interactive-active, #e5e7eb)") },
    { key: "selected-edge-color", property: "outline-color", description: "Selected row's inset edge colour. Its width is `--control-state-edge-width`, so `edges: off` keeps it.", consumers: at(ACTION_ROW, "var(--text-secondary, #6b7280)") },
    { key: "disabled-opacity", property: "opacity", description: "Disabled row opacity.", consumers: at(ACTION_ROW, "var(--opacity-50, 0.5)") },
    { key: "title-weight", property: "font-weight", description: "Title weight.", consumers: at(ACTION_ROW, "var(--font-weight-medium, 500)") },
    { key: "line-color", property: "color", description: "Second-line colour.", consumers: at(ACTION_ROW, "var(--text-secondary, #6b7280)") },
    { key: "leading-color", property: "color", description: "Leading icon colour.", consumers: at(ACTION_ROW, "var(--text-secondary, #6b7280)") },
    { key: "leading-size", property: "font-size", description: "Leading icon size.", consumers: at(ACTION_ROW, "1.25rem") },
    { key: "trailing-color", property: "color", description: "Trailing value or caret colour.", consumers: at(ACTION_ROW, "var(--text-secondary, #6b7280)") },
  ],
};

// VI-662. The fixed text an Input or NumberInput shows inside its well, beside
// the value (a currency symbol, a unit, `.epk.pro`). Unbound, the gap is the
// 8px step and the ink is the secondary text colour. The affix draws no edge of
// its own: the well keeps its one edge from the `control` family above.
const inputAffixFamily: ComponentTokenFamily = {
  family: "input-affix",
  prefix: "input-affix",
  description:
    "Input and NumberInput prefix and suffix: the gap between a fixed affix and the value, and the affix's ink.",
  tokens: [
    {
      key: "gap",
      property: "gap",
      description: "Space between a prefix or suffix and the value.",
      consumers: [...at(INPUT, "var(--spacing-2, 0.5rem)"), ...at(NUMBER_INPUT, "var(--spacing-2, 0.5rem)")],
    },
    {
      key: "color",
      property: "color",
      description: "Prefix and suffix ink.",
      consumers: [...at(INPUT, "var(--text-secondary, #6b7280)"), ...at(NUMBER_INPUT, "var(--text-secondary, #6b7280)")],
    },
  ],
};

// VI-798: NumberInput's skin, so a theme can draw the kit's count stepper (a tall
// field, round buttons in wide end columns, a large bold value). Each key falls
// back to what NumberInput drew before it. Under the glass switch (VI-795) the
// field reads the glass layer's shared control values ahead of these.
const numberInputFamily: ComponentTokenFamily = {
  family: "number-input",
  prefix: "number-input",
  description:
    "NumberInput \u2014 the field fill (resting and focused), edge colour, corner radius, height, the value's width, size and weight, and the \u2212 and + buttons' size, inset, corners, ink, hover fill and icon size. Under `data-glass=\"on\"` the field reads the glass layer's control values instead.",
  tokens: [
    { key: "bg", property: "background-color", description: "Field fill.", consumers: at(NUMBER_INPUT, "var(--surface-interactive-default, #f9fafb)") },
    { key: "bg-focus", property: "background-color", description: "Field fill while the value has focus. Unset, the resting fill.", consumers: at(NUMBER_INPUT, "var(--number-input-bg, var(--surface-interactive-default, #f9fafb))") },
    { key: "border", property: "outline-color", description: "Resting edge colour. Unset, the shared `control` edge colour.", consumers: at(NUMBER_INPUT, "var(--control-edge-color, var(--border-default, #e5e7eb))") },
    { key: "radius", property: "border-radius", description: "Field corner radius.", consumers: at(NUMBER_INPUT, "var(--radius-md, 0.375rem)") },
    { key: "height", property: "height", description: "Field and value height.", consumers: at(NUMBER_INPUT, "2.25rem") },
    { key: "value-width", property: "width", description: "Width of the value between the buttons.", consumers: at(NUMBER_INPUT, "4rem") },
    { key: "value-font-size", property: "font-size", description: "Value size.", consumers: at(NUMBER_INPUT, "var(--font-size-sm, 0.875rem)") },
    { key: "value-font-weight", property: "font-weight", description: "Value weight.", consumers: at(NUMBER_INPUT, "inherit") },
    { key: "button-size", property: "width / height", description: "\u2212 and + button size.", consumers: at(NUMBER_INPUT, "2.25rem") },
    { key: "button-inset", property: "margin-inline", description: "Space either side of each button, so a round button sits centred in a wider end column.", consumers: at(NUMBER_INPUT, "0") },
    { key: "button-radius", property: "border-radius", description: "Button corner radius (`50%` for round buttons).", consumers: at(NUMBER_INPUT, "0") },
    { key: "button-color", property: "color", description: "Button icon ink.", consumers: at(NUMBER_INPUT, "var(--text-secondary, #9ca3af)") },
    { key: "button-hover-bg", property: "background-color", description: "Button fill on hover.", consumers: at(NUMBER_INPUT, "var(--surface-muted, #f3f4f6)") },
    { key: "icon-size", property: "width / height", description: "Button icon size.", consumers: at(NUMBER_INPUT, "0.875rem") },
  ],
};

// VI-671. The line a Separator draws, bare or either side of a label. Unbound it
// is the default border colour, so nothing moves; a borderless theme that sets
// `border-default` to transparent binds this to keep the rule visible.
const separatorFamily: ComponentTokenFamily = {
  family: "separator",
  prefix: "separator",
  description: "Separator rule: the colour of the line, bare or on both sides of a label.",
  tokens: [
    {
      key: "color",
      property: "background-color",
      description: "Rule colour. Falls back to the default border colour.",
      consumers: at(SEPARATOR, "var(--border-default, #e5e7eb)"),
    },
  ],
};

// VI-698. Alert's `appearance="soft"` — the inline alert Animal Booking
// (AN-724) and Blacklight (BL-1204) each built locally. Every key is soft-only,
// so binding the family never moves an edged Alert. The two approved builds
// differ in type (14px/700 vs 13px/600); each binds its own here instead of
// forking the component.
const alertFamily: ComponentTokenFamily = {
  family: "alert",
  prefix: "alert",
  description:
    "Alert's soft appearance: the inline alert under a control or in a dialog — icon size, inset, gap, rounding and type.",
  tokens: [
    { key: "icon-size", property: "width / height / min-height", description: "Soft icon size for the destructive, warning and success tones; the content is at least this tall.", consumers: at(ALERT, "2rem") },
    { key: "icon-size-note", property: "width / height / min-height", description: "Soft icon size for the neutral note (`default` and `info`).", consumers: at(ALERT, "1.5rem") },
    { key: "soft-padding", property: "padding", description: "Soft alert inset.", consumers: at(ALERT, "var(--spacing-3, 0.75rem) calc(var(--spacing-3, 0.75rem) + var(--spacing-1, 0.25rem) / 2)") },
    { key: "gap", property: "gap", description: "Gap between the soft icon and its text.", consumers: at(ALERT, "var(--spacing-3, 0.75rem)") },
    { key: "radius", property: "border-radius", description: "Soft alert corner rounding.", consumers: at(ALERT, "var(--radius-lg, 0.5rem)") },
    { key: "font-size", property: "font-size", description: "Soft alert type size.", consumers: at(ALERT, "var(--font-size-sm, 0.875rem)") },
    { key: "lead-font-weight", property: "font-weight", description: "Weight of the inline `AlertLead` sentence.", consumers: at(ALERT, "var(--font-weight-bold, 700)") },
  ],
};

// VI-680. The hairline mirror of the VI-655 edge switch: one token every
// hairline rule reads for its weight, so a single binding turns every hairline
// off:
//
//   components:
//     hairline:
//       width: "0"          # or the top-level shorthand `hairlines: off`
//
// Hairlines are the soft separators and rings coloured by `--hairline` /
// `--hairline-strong`. The switch is independent of `edges`: it never touches
// a `--control-*` token, and focus and invalid edges are not hairlines.
const HAIRLINE_PX = [
  "components/ui/bulk-action-bar/bulk-action-bar.module.css",
  "components/ui/dialog/dialog.module.css",
  "components/ui/dropdown-menu/dropdown-menu.module.css",
  "components/ui/matrix-table/matrix-table.module.css",
  TABLE,
  TABS,
];
const HAIRLINE_THIN = [
  ACTION_ROW,
  "blocks/dialog-form/dialog-form.module.css",
  "components/ui/coherence-check/coherence-check.module.css",
  "components/ui/doc-frame/doc-frame.module.css",
  "components/ui/doc-nav/doc-nav.module.css",
  "components/ui/editable-block/editable-block.module.css",
  "components/ui/fidelity-mirror/fidelity-mirror.module.css",
  "components/ui/infographic-bar/infographic-bar.module.css",
  "components/ui/popover/popover.module.css",
  "components/ui/section-nav/section-nav.module.css",
  "components/ui/specimen-card/specimen-card.module.css",
  "components/ui/structured-prompt/structured-prompt.module.css",
  "components/visual/browser-frame/browser-frame.module.css",
];
const hairlineFamily: ComponentTokenFamily = {
  family: "hairline",
  prefix: "hairline",
  description:
    "The one switch for hairlines (VI-680). Every hairline rule, divider and ring reads its weight from `--hairline-width`, so `width: 0` removes them all at once. Independent of the `control` edge switch.",
  tokens: [
    {
      key: "width",
      property: "border-width / box-shadow spread / height",
      description: "THE switch. Hairline weight for every `--hairline` / `--hairline-strong` rule; `0` turns every hairline off. Focus and invalid edges are untouched.",
      consumers: [
        ...each(HAIRLINE_PX, "1px"),
        ...each(HAIRLINE_THIN, "var(--stroke-width-thin, 1px)"),
      ],
    },
  ],
};

// VI-766: one measured total split into parts. A theme binds the default fills by
// position, the built-in hatched, striped and alert fills, and the empty track.
const proportionBarFamily: ComponentTokenFamily = {
  family: "proportion-bar",
  prefix: "proportion-bar",
  description:
    "ProportionBar — the default part fills by position, the built-in hatched, striped and alert fills, the alert's legend text and the empty track.",
  tokens: [
    { key: "fill-1", property: "background", description: "First part's fill when it sets none (then every fourth).", consumers: at(PROPORTION_BAR, "var(--chart-1, #2563eb)") },
    { key: "fill-2", property: "background", description: "Second part's default fill.", consumers: at(PROPORTION_BAR, "var(--chart-2, #16a34a)") },
    { key: "fill-3", property: "background", description: "Third part's default fill.", consumers: at(PROPORTION_BAR, "var(--chart-3, #d97706)") },
    { key: "fill-4", property: "background", description: "Fourth part's default fill.", consumers: at(PROPORTION_BAR, "var(--chart-4, #0891b2)") },
    { key: "hatch-color", property: "background (hatched stroke)", description: "Stroke of the `hatched` fill (not billable, written off).", consumers: at(PROPORTION_BAR, "var(--text-tertiary, #9ca3af)") },
    { key: "hatch-gap", property: "background (hatched gap)", description: "Ground between the hatch strokes.", consumers: at(PROPORTION_BAR, "color-mix(in srgb, var(--surface-card, #ffffff) 70%, transparent)") },
    { key: "stripe-a", property: "background (striped band)", description: "First band of the `striped` fill (earned, not yet collected).", consumers: at(PROPORTION_BAR, "var(--color-success-500, #22c55e)") },
    { key: "stripe-b", property: "background (striped band)", description: "Second band of the `striped` fill.", consumers: at(PROPORTION_BAR, "var(--color-success-600, #16a34a)") },
    { key: "alert-bg", property: "background", description: "The `alert` fill: the one part that needs a decision.", consumers: at(PROPORTION_BAR, "var(--interactive-destructive-bg, #dc2626)") },
    { key: "alert-text", property: "color", description: "The alert part's legend label and value.", consumers: at(PROPORTION_BAR, "var(--text-error, #b91c1c)") },
    { key: "track-bg", property: "background", description: "The one neutral track drawn when nothing is measured.", consumers: at(PROPORTION_BAR, "var(--surface-muted, #e5e7eb)") },
  ],
};

// VI-615: the single-select pill group. Its resting edge is the shared `control` edge
// (no token of its own), so `control.edge-width: 0` turns it off.
const segmentedControlFamily: ComponentTokenFamily = {
  family: "segmented-control",
  prefix: "segmented-control",
  description:
    "SegmentedControl — the well, its corner radius and padding, the segment height, sides, label size and corners, the sliding pill and its corners, the ink and the state edge on it. The resting edge is the shared `control` edge. Under `data-glass=\"on\"` the well blurs the photo and, unbound, takes the glass layer's control fill.",
  tokens: [
    { key: "track-bg", property: "background-color", description: "The well the pill slides in. Default is the page nudged 12% toward the ink, so it reads as a well in light and dark; under glass, the glass layer's control fill.", consumers: at(SEGMENTED_CONTROL, "var(--glass-on-control-fill, color-mix(in srgb, var(--text-primary, #111827) 12%, var(--surface-page, #ffffff)))") },
    {
      key: "radius",
      property: "border-radius",
      description: "Track corner radius. Unset, each size keeps its ToggleGroup radius (md and sm `--radius-lg`, xs `--radius-md`, lg `--radius-xl`).",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "var(--radius-md, 0.375rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--radius-lg, 0.5rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--radius-xl, 0.75rem)" },
      ],
    },
    // VI-785: the segment box. Each size falls back to its ToggleGroup value.
    {
      key: "track-padding",
      property: "padding",
      description: "Inset between the well's edge and the segments. Unset, xs keeps 2px and sm, md and lg `--spacing-1`.",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "calc(var(--spacing-1, 0.25rem) / 2)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--spacing-1, 0.25rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--spacing-1, 0.25rem)" },
      ],
    },
    {
      key: "item-height",
      property: "height (via --label-box-height)",
      description: "Segment height, which the pill follows. Unset, xs 24px, sm 28px, md 36px, lg 44px.",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "1.5rem" },
        { file: SEGMENTED_CONTROL, fallback: "1.75rem" },
        { file: SEGMENTED_CONTROL, fallback: "2.25rem" },
        { file: SEGMENTED_CONTROL, fallback: "2.75rem" },
      ],
    },
    {
      key: "item-padding-x",
      property: "padding-inline",
      description: "Segment sides. Unset, each size keeps its ToggleGroup padding (xs reads `toggle-group.xs-padding-x`).",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "var(--toggle-group-xs-padding-x, var(--spacing-2, 0.5rem))" },
        { file: SEGMENTED_CONTROL, fallback: "var(--spacing-2, 0.5rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--spacing-3, 0.75rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--spacing-4, 1rem)" },
      ],
    },
    {
      key: "font-size",
      property: "font-size",
      description: "Segment label size. Unset, each size keeps its ToggleGroup size (xs reads `toggle-group.xs-font-size`).",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "var(--toggle-group-xs-font-size, var(--font-size-xs, 0.75rem))" },
        { file: SEGMENTED_CONTROL, fallback: "var(--font-size-xs, 0.75rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--font-size-sm, 0.875rem)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--font-size-base, 1rem)" },
      ],
    },
    {
      key: "item-radius",
      property: "border-radius",
      description: "Segment corners: the hover fill and the focus ring. Leave unset: derived from the track (track radius minus track padding minus its 1px border), so the corners stay concentric (VI-837). Bound, an explicit override (xs reads `toggle-group.xs-item-radius` first).",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "var(--_inner-radius)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--toggle-group-xs-item-radius, var(--_inner-radius))" },
      ],
    },
    {
      key: "indicator-radius",
      property: "border-radius",
      description: "Sliding pill corners. Leave unset: derived from the track, so binding `radius: 999px` alone gives a fully round switch (VI-837). Bound, an explicit override (xs reads `toggle-group.xs-item-radius` first).",
      consumers: [
        { file: SEGMENTED_CONTROL, fallback: "var(--_inner-radius)" },
        { file: SEGMENTED_CONTROL, fallback: "var(--toggle-group-xs-item-radius, var(--_inner-radius))" },
      ],
    },
    { key: "indicator-bg", property: "background-color", description: "Sliding active pill. Bind a lifted dark fill where the theme wants one.", consumers: at(SEGMENTED_CONTROL, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "indicator-text", property: "color", description: "Active segment label ink, on the pill.", consumers: at(SEGMENTED_CONTROL, "var(--interactive-primary-text, #f9fafb)") },
    { key: "indicator-edge", property: "box-shadow (inset, at --control-state-edge-width)", description: "Colour of the 1px state edge on the active pill. Set `transparent` where the fill already clears 3:1 against the well.", consumers: at(SEGMENTED_CONTROL, "var(--text-primary, #111827)") },
    { key: "inactive-text", property: "color", description: "Inactive segment label colour.", consumers: at(SEGMENTED_CONTROL, "var(--text-primary, #111827)") },
    { key: "active-weight", property: "font-weight", description: "Active segment label weight.", consumers: at(SEGMENTED_CONTROL, "var(--font-weight-medium, 500)") },
  ],
};

// VI-709: the ToggleGroup's track, selected and unselected inks, and its compact (xs)
// size. SegmentedControl is built on ToggleGroup: it re-skins the track, pill and inks
// with its own family, but takes these xs option sizes.
const toggleGroupFamily: ComponentTokenFamily = {
  family: "toggle-group",
  prefix: "toggle-group",
  description:
    "ToggleGroup — the outline track's fill, the selected option's fill and ink, the unselected ink, and the compact (`xs`) size: its label size, option sides and corners. SegmentedControl takes the `xs` option keys too. The `option-*` keys draw the option variant's rows, letter key, description line, check box and round mark.",
  tokens: [
    { key: "track-bg", property: "background-color", description: "The outline variant's track. Bind a well darker than its plane where the theme wants one.", consumers: at(TOGGLE_GROUP, "transparent") },
    {
      key: "selected-bg",
      property: "background-color",
      description: "The selected option's fill: the sliding indicator (outline, single) and the item itself (default, and outline multiple).",
      consumers: each([TOGGLE_GROUP, TOGGLE_GROUP, TOGGLE_GROUP], "var(--interactive-primary-bg, var(--primary, #111827))"),
    },
    { key: "selected-text", property: "color", description: "The selected option's label ink.", consumers: at(TOGGLE_GROUP, "var(--interactive-primary-text, #f9fafb)") },
    { key: "unselected-text", property: "color", description: "Every option that is not selected.", consumers: at(TOGGLE_GROUP, "var(--text-primary, #111827)") },
    { key: "xs-font-size", property: "font-size", description: "Compact (`xs`) label size.", consumers: at(TOGGLE_GROUP, "var(--font-size-xs, 0.75rem)") },
    { key: "xs-padding-x", property: "padding-inline", description: "Compact (`xs`) option sides.", consumers: at(TOGGLE_GROUP, "var(--spacing-2, 0.5rem)") },
    { key: "xs-track-radius", property: "border-radius", description: "Compact (`xs`) outline track corner radius.", consumers: at(TOGGLE_GROUP, "var(--radius-md, 0.375rem)") },
    {
      key: "xs-item-radius",
      property: "border-radius",
      description: "Compact (`xs`) option and indicator corner radius. Leave unset: in the outline track it is derived from the track (track radius minus padding minus its 1px border), so the corners stay concentric (VI-837). Bound, an explicit override. The default variant has no track and falls back to `--radius-sm`.",
      consumers: [
        { file: TOGGLE_GROUP, fallback: "var(--radius-sm, 0.25rem)" },
        { file: TOGGLE_GROUP, fallback: "var(--_inner-radius)" },
        { file: TOGGLE_GROUP, fallback: "var(--_inner-radius)" },
      ],
    },
    { key: "option-gap", property: "gap", description: "Option variant (VI-787): the space between rows.", consumers: at(TOGGLE_GROUP, "var(--spacing-2, 0.5rem)") },
    { key: "option-inner-gap", property: "gap", description: "Option row: the space between key, label and check.", consumers: at(TOGGLE_GROUP, "var(--spacing-3_5, 0.875rem)") },
    { key: "option-min-height", property: "min-height", description: "Option row height; a wrapped label grows past it.", consumers: at(TOGGLE_GROUP, "3.375rem") },
    { key: "option-padding", property: "padding", description: "Option row padding (top, end, bottom, start).", consumers: at(TOGGLE_GROUP, "var(--spacing-2, 0.5rem) var(--spacing-4_5, 1.125rem) var(--spacing-2, 0.5rem) var(--spacing-3, 0.75rem)") },
    { key: "option-radius", property: "border-radius", description: "Option row corner radius.", consumers: at(TOGGLE_GROUP, "var(--radius-lg, 0.5rem)") },
    { key: "option-bg", property: "background-color", description: "Option row fill at rest, a glass wash of the ink.", consumers: at(TOGGLE_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 9%, transparent)") },
    { key: "option-hover-bg", property: "background-color", description: "Option row fill on hover, when not picked.", consumers: at(TOGGLE_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 13%, transparent)") },
    { key: "option-selected-bg", property: "background-color", description: "Picked option row fill.", consumers: at(TOGGLE_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 20%, transparent)") },
    { key: "option-selected-ring", property: "box-shadow", description: "Picked option row's 1px inset ring colour.", consumers: at(TOGGLE_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 40%, transparent)") },
    { key: "option-text", property: "color", description: "Option label ink.", consumers: at(TOGGLE_GROUP, "var(--text-primary, #111827)") },
    { key: "option-font-size", property: "font-size", description: "Option label size.", consumers: at(TOGGLE_GROUP, "var(--font-size-base, 1rem)") },
    { key: "option-font-weight", property: "font-weight", description: "Option label weight.", consumers: at(TOGGLE_GROUP, "var(--font-weight-medium, 500)") },
    { key: "option-description-text", property: "color", description: "Option row description line ink (VI-806).", consumers: at(TOGGLE_GROUP, "var(--text-secondary, #4b5563)") },
    { key: "option-description-font-size", property: "font-size", description: "Option row description line size.", consumers: at(TOGGLE_GROUP, "var(--font-size-sm, 0.875rem)") },
    { key: "option-key-size", property: "width / height", description: "Letter key badge size.", consumers: at(TOGGLE_GROUP, "1.75rem") },
    { key: "option-key-radius", property: "border-radius", description: "Letter key badge corner radius.", consumers: at(TOGGLE_GROUP, "var(--radius-md, 0.375rem)") },
    { key: "option-key-border", property: "box-shadow", description: "Letter key badge's inset edge while not picked.", consumers: at(TOGGLE_GROUP, "var(--border-default, #e5e7eb)") },
    { key: "option-key-text", property: "color", description: "Letter key ink while not picked.", consumers: at(TOGGLE_GROUP, "var(--text-secondary, #4b5563)") },
    { key: "option-key-font-size", property: "font-size", description: "Letter key size.", consumers: at(TOGGLE_GROUP, "var(--font-size-xs, 0.75rem)") },
    { key: "option-mark-bg", property: "background-color", description: "Picked fill of the letter key, the check box and the round single-choice mark (the theme's key colour).", consumers: at(TOGGLE_GROUP, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "option-mark-text", property: "color", description: "Picked ink of the letter key and of the check glyph in the box and the round mark.", consumers: at(TOGGLE_GROUP, "var(--interactive-primary-text, #f9fafb)") },
    { key: "option-check-size", property: "width / height", description: "Size of the multiple-mode check box and of the single-mode round mark.", consumers: at(TOGGLE_GROUP, "1.25rem") },
    { key: "option-check-radius", property: "border-radius", description: "Check box corner radius.", consumers: at(TOGGLE_GROUP, "var(--radius-sm, 0.25rem)") },
    { key: "option-check-border", property: "box-shadow", description: "Check box's inset edge while not picked.", consumers: at(TOGGLE_GROUP, "var(--border-strong, #d1d5db)") },
  ],
};

// VI-720: the RadioGroup card's `indicator="dot"` ring and dot colours.
const radioCardFamily: ComponentTokenFamily = {
  family: "radio-card",
  prefix: "radio-card",
  description:
    "RadioGroup card — its surface, edge, radius, icon and mark, plus the ring and dot of `indicator=\"dot\"`.",
  tokens: [
    { key: "bg", property: "background-color", description: "Card surface.", consumers: [{ file: RADIO_GROUP, fallback: "var(--surface-card, #ffffff)" }] },
    { key: "border", property: "outline-color", description: "Resting card edge colour.", consumers: at(RADIO_GROUP, "var(--control-edge-color, var(--border-default, #e5e7eb))") },
    { key: "radius", property: "border-radius", description: "Card corner radius.", consumers: at(RADIO_GROUP, "var(--radius-lg, 0.5rem)") },
    { key: "hover-bg", property: "background-color", description: "Card surface on hover.", consumers: at(RADIO_GROUP, "var(--surface-interactive-hover, var(--surface-muted, #f3f4f6))") },
    { key: "selected-bg", property: "background-color", description: "Chosen card surface.", consumers: at(RADIO_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 10%, var(--radio-card-bg, var(--surface-card, #ffffff)))") },
    { key: "selected-border", property: "outline-color", description: "Chosen card edge colour.", consumers: at(RADIO_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 40%, transparent)") },
    { key: "icon-size", property: "width", description: "Leading icon box and font size.", consumers: at(RADIO_GROUP, "1.5rem") },
    { key: "mark-bg", property: "background-color", description: "Filled disc behind the check mark.", consumers: at(RADIO_GROUP, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "mark-text", property: "color", description: "Check mark colour.", consumers: at(RADIO_GROUP, "var(--interactive-primary-text, #f9fafb)") },
    { key: "ring", property: "outline-color", description: "The ring on a card that is not chosen.", consumers: at(RADIO_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 30%, transparent)") },
    { key: "ring-selected", property: "outline-color", description: "The ring on the chosen card. Unbound it follows the dot.", consumers: at(RADIO_GROUP, "var(--radio-card-dot, var(--interactive-primary-bg, var(--primary, #111827)))") },
    { key: "dot", property: "background-color", description: "The dot inside the chosen card.", consumers: at(RADIO_GROUP, "var(--interactive-primary-bg, var(--primary, #111827))") },
  ],
};

// VI-840: the stepped RadioGroup and ReachRings (Blacklight's Who Can See picker).
const radioStepFamily: ComponentTokenFamily = {
  family: "radio-step",
  prefix: "radio-step",
  description:
    "RadioGroup `variant=\"stepped\"` \u2014 the key colour, the well and its radius, the resting ink, the icon size, and the chosen tile's fill and hairline.",
  tokens: [
    { key: "key", property: "background-color", description: "The key colour: the chosen tile's fill tint, hairline and icon, and the focus ring.", consumers: at(RADIO_GROUP, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "well", property: "background-color", description: "The well the tiles sit in. Default is the page nudged 12% toward the ink; a dark app binds it darker than its plane (Blacklight: `rgb(0 0 0 / 0.65)`).", consumers: at(RADIO_GROUP, "color-mix(in srgb, var(--text-primary, #111827) 12%, var(--surface-page, #ffffff))") },
    { key: "well-radius", property: "border-radius", description: "Well corner radius. The tiles take it minus the well padding, so the corners stay concentric.", consumers: at(RADIO_GROUP, "var(--radius-xl, 0.75rem)") },
    { key: "ink", property: "color", description: "Icon and label ink on a tile that is not chosen.", consumers: at(RADIO_GROUP, "var(--text-tertiary, #9ca3af)") },
    { key: "icon-size", property: "font-size", description: "Tile icon size.", consumers: at(RADIO_GROUP, "1.25rem") },
    { key: "selected-bg", property: "background-color", description: "Chosen tile fill. Default is 12% key over `--surface-elev-2`.", consumers: at(RADIO_GROUP, "color-mix(in srgb, var(--_key) 12%, var(--surface-elev-2, #f3f4f6))") },
    { key: "selected-border", property: "box-shadow", description: "Chosen tile hairline. Default is 35% key.", consumers: at(RADIO_GROUP, "color-mix(in srgb, var(--_key) 35%, transparent)") },
  ],
};

const reachRingsFamily: ComponentTokenFamily = {
  family: "reach-rings",
  prefix: "reach-rings",
  description:
    "ReachRings \u2014 the key colour of lit rings and the core, the unlit ring stroke, and the core icon lit and unlit.",
  tokens: [
    { key: "key", property: "background-color", description: "The key colour: a lit ring's stroke, halo and wash, and the filled core.", consumers: at(REACH_RINGS, "var(--interactive-primary-bg, var(--primary, #111827))") },
    { key: "ring", property: "box-shadow", description: "An unlit ring's stroke.", consumers: at(REACH_RINGS, "color-mix(in srgb, var(--text-primary, #111827) 12%, transparent)") },
    { key: "glyph", property: "color", description: "The core icon while the core is unlit.", consumers: at(REACH_RINGS, "color-mix(in srgb, var(--text-primary, #111827) 50%, transparent)") },
    { key: "core-ink", property: "color", description: "The core icon on the lit core.", consumers: at(REACH_RINGS, "var(--interactive-primary-text, #f9fafb)") },
  ],
};

// VI-880: ProgressRing.
const progressRingFamily: ComponentTokenFamily = {
  family: "progress-ring",
  prefix: "progress-ring",
  description:
    "ProgressRing \u2014 its size and stroke, the arc's gradient, the track and its frost, the lustre, the words, and the timing of a jump and the done hand-off.",
  tokens: [
    { key: "size", property: "width", description: "Ring diameter.", consumers: at(PROGRESS_RING, "160px") },
    { key: "stroke", property: "stroke width", description: "The arc's stroke width.", consumers: at(PROGRESS_RING, "8px") },
    { key: "track-width", property: "stroke width", description: "The track's width. Default is the stroke.", consumers: at(PROGRESS_RING, "var(--_w)") },
    { key: "from", property: "background", description: "The arc's first gradient stop, at its start.", consumers: at(PROGRESS_RING, "var(--accent, #6b7280)") },
    { key: "via", property: "background", description: "The arc's middle stop. Default is an oklch mix of from and to.", consumers: at(PROGRESS_RING, "color-mix(in oklch, var(--_from), var(--_to))") },
    { key: "to", property: "background", description: "The arc's last stop, at its head (and the head cap).", consumers: at(PROGRESS_RING, "var(--primary, #111827)") },
    { key: "angle", property: "background", description: "A linear gradient's angle.", consumers: at(PROGRESS_RING, "135deg") },
    { key: "track", property: "background", description: "The track's fill.", consumers: at(PROGRESS_RING, "color-mix(in srgb, var(--text-primary, #111827) 12%, transparent)") },
    { key: "track-edge", property: "background", description: "A hairline at the track's inner and outer edge.", consumers: at(PROGRESS_RING, "transparent") },
    { key: "track-feather", property: "mask-image", description: "How soft the track's edges are.", consumers: at(PROGRESS_RING, "1px") },
    { key: "track-blur", property: "backdrop-filter", description: "Backdrop blur through the track: a frosted track over a photo.", consumers: at(PROGRESS_RING, "0px") },
    { key: "track-saturate", property: "backdrop-filter", description: "Saturation through the frosted track.", consumers: at(PROGRESS_RING, "1") },
    { key: "notch", property: "mask-image", description: "Half a step notch's width, as an angle.", consumers: at(PROGRESS_RING, "0.006turn") },
    { key: "blur", property: "filter", description: "Blur on the ring itself.", consumers: at(PROGRESS_RING, "0px") },
    { key: "sheen", property: "opacity", description: "The lustre, 0 to 1: the stroke shaded like a tube and lit from the top left.", consumers: at(PROGRESS_RING, "0") },
    { key: "cap-shadow", property: "box-shadow", description: "The head cap's tight shadow on the ring as it closes over its tail.", consumers: at(PROGRESS_RING, "color-mix(in srgb, var(--color-black, #000000) 50%, transparent)") },
    { key: "failed", property: "background", description: "The drained arc (and its head cap) in the failed state. Default is opaque: the ink at 40% over the page.", consumers: at(PROGRESS_RING, "color-mix(in srgb, var(--text-primary, #111827) 40%, var(--surface-page, #ffffff))") },
    { key: "frost", property: "opacity", description: "A frosted-glass disc behind the ring, 0 to 1. Off at 0.", consumers: at(PROGRESS_RING, "0") },
    { key: "frost-blur", property: "backdrop-filter", description: "The frost's blur.", consumers: at(PROGRESS_RING, "0px") },
    { key: "frost-saturate", property: "backdrop-filter", description: "Saturation through the frost.", consumers: at(PROGRESS_RING, "1") },
    { key: "frost-size", property: "inset", description: "The frost's diameter, in ring widths.", consumers: at(PROGRESS_RING, "1.6") },
    { key: "frost-feather", property: "mask-image", description: "How much of the frost's radius fades out, 0 to 1.", consumers: at(PROGRESS_RING, "0.6") },
    { key: "frost-tint", property: "background", description: "A tint over the frost.", consumers: at(PROGRESS_RING, "transparent") },
    { key: "value-scale", property: "font-size", description: "The percentage's size, as a share of the ring's diameter.", consumers: at(PROGRESS_RING, "0.25") },
    { key: "value-weight", property: "font-weight", description: "The percentage's weight.", consumers: at(PROGRESS_RING, "var(--font-weight-medium, 500)") },
    { key: "value-color", property: "color", description: "The percentage and the failed mark.", consumers: at(PROGRESS_RING, "var(--text-primary, #111827)") },
    { key: "unit-color", property: "color", description: "The % sign.", consumers: at(PROGRESS_RING, "var(--text-secondary, #4b5563)") },
    { key: "label-gap", property: "gap", description: "Space between the ring and its words.", consumers: at(PROGRESS_RING, "var(--spacing-4, 1rem)") },
    { key: "label-font-size", property: "font-size", description: "The label's size.", consumers: at(PROGRESS_RING, "var(--font-size-sm, 0.875rem)") },
    { key: "label-font-weight", property: "font-weight", description: "The label's weight.", consumers: at(PROGRESS_RING, "var(--font-weight-medium, 500)") },
    { key: "label-color", property: "color", description: "The label's ink.", consumers: at(PROGRESS_RING, "var(--text-secondary, #4b5563)") },
    { key: "note-font-size", property: "font-size", description: "The note's size.", consumers: at(PROGRESS_RING, "var(--font-size-xs, 0.75rem)") },
    { key: "note-color", property: "color", description: "The note's ink.", consumers: at(PROGRESS_RING, "var(--text-tertiary, #9ca3af)") },
    { key: "jump-duration", property: "transition-delay", description: "How long a jump eases (and the done hand-off waits for the arc to close).", consumers: at(PROGRESS_RING, "var(--motion-duration-300, 300ms)") },
    { key: "handoff-duration", property: "transition-duration", description: "The done hand-off's fade.", consumers: at(PROGRESS_RING, "var(--motion-duration-200, 200ms)") },
    { key: "handoff-scale", property: "scale", description: "How much the ring grows as it hands off.", consumers: at(PROGRESS_RING, "1.04") },
    { key: "delay", property: "animation-delay", description: "The fade-in's delay when the delay prop is set.", consumers: at(PROGRESS_RING, "600ms") },
    { key: "gradient", property: "background", description: "The arc's gradient: conic (stops along the arc), linear (across the ring at angle) or solid (the to colour). Read by a style query.", consumers: [], recommended: "conic" },
    { key: "cap", property: "mask-image", description: "The arc's ends: round or flat. Read by a style query.", consumers: [], recommended: "round" },
  ],
};

const adminUiFamily: ComponentTokenFamily = {
  family: "admin-ui",
  prefix: "admin-ui",
  description:
    "Structural roles the admin-ui pattern owns. `marquee-family` is the display face for KPI hero figures and marquee page titles — the role the admin-ui portability audit named as the one piece of ENTR brand coupling a new theme must rebind.",
  tokens: [
    {
      key: "marquee-family",
      property: "font-family",
      description: "Marquee / hero-figure display family.",
      consumers: at(PAGE_HEADER, "var(--font-display, var(--font-family-heading, inherit))"),
    },
  ],
};

/**
 * The full contract, in the D2 priority order the retro measured.
 *
 * Adding a family here is the ONLY registration step: the schema validator, the
 * CSS emitter, the docs page test and the fallback-parity test all read this
 * array.
 */
// VI-769: the layer chart (icicle) and its day span strip. Client blocks draw in Paper's
// project hues; a theme binds the studio's own investment hue, the unresolved (alert)
// fill and the ground that separates blocks.
const layerChartFamily: ComponentTokenFamily = {
  family: "layer-chart",
  prefix: "layer-chart",
  description:
    "LayerChart and SpanStrip — the investment hue (`hue=\"tide\"`), the unresolved fill and its ink, the opening motion, and the ground between blocks.",
  tokens: [
    { key: "investment-fill", property: "background (palest layer)", description: "The investment hue's pale fill: its deepest blocks and its band.", consumers: at(LAYER_CHART, "var(--surface-muted, #f3f4f6)") },
    { key: "investment-fill-strong", property: "background (top layer)", description: "The investment hue's strong fill: its top-level block.", consumers: at(LAYER_CHART, "var(--surface-interactive-active, #e5e7eb)") },
    { key: "investment-ink", property: "color", description: "Text on the investment hue's fills, and a call in its span strip.", consumers: at(LAYER_CHART, "var(--text-primary, #111827)") },
    { key: "investment-solid", property: "background (span cells)", description: "The investment hue's solid, mixed into its span cells.", consumers: at(LAYER_CHART, "var(--text-secondary, #4b5563)") },
    { key: "alert-fill", property: "background", description: "An unresolved block: the chart's only coral.", consumers: at(LAYER_CHART, "color-mix(in srgb, var(--color-error-500, #ef4444) 35%, var(--surface-page, #ffffff))") },
    { key: "alert-text", property: "color", description: "Text on an unresolved block.", consumers: at(LAYER_CHART, "var(--text-error, #b91c1c)") },
    { key: "duration", property: "transition-duration", description: "How long a block takes to open (none under reduced motion).", consumers: at(LAYER_CHART, "480ms") },
    { key: "easing", property: "transition-timing-function", description: "The opening ease.", consumers: at(LAYER_CHART, "cubic-bezier(0.2, 0.8, 0.2, 1)") },
    { key: "ground", property: "background (mixes)", description: "The ground blocks are mixed toward (covered, today, the palest layer) and the span lanes' track.", consumers: at(LAYER_CHART, "var(--surface-page, #ffffff)") },
  ],
};

// VI-804: Card's corner, its glass variant's layers and its editable state. The glass
// keys are the hooks honcho-planning's GlassCard consumers already set, so a surface
// with its own glass maps onto them one for one. Each falls back to what Card drew
// before; the glass layers fall back to the glass switch (VI-795), so glass shows
// only under data-glass="on".
const cardFamily: ComponentTokenFamily = {
  family: "card",
  prefix: "card",
  description:
    "Card \u2014 the corner radius, the glass variant's fill, blur, shadow and layers, and the editable state's hover fill and shadow and its pen's size and inset.",
  tokens: [
    { key: "radius", property: "border-radius", description: "Card corner radius.", consumers: at(CARD, "var(--radius-xl, 1rem)") },
    { key: "glass-bg", property: "background", description: "Glass layer fill. Unset, the glass switch's lift over its fill, or the card surface where glass is off.", consumers: at(CARD, "linear-gradient(var(--glass-on-lift, transparent) 0 0), var(--glass-on-fill, var(--surface-card, #ffffff))") },
    { key: "glass-filter", property: "backdrop-filter", description: "Filter on the photo behind the glass layer. Unset, the glass switch's blur; none where glass is off. A bound value applies with glass off too.", consumers: at(CARD, "var(--glass-on-blur, none)") },
    { key: "glass-shadow", property: "box-shadow", description: "Glass layer shadow. Unset, the glass switch's shadow, or Card's own where glass is off.", consumers: at(CARD, "var(--glass-on-shadow, var(--shadow-sm))") },
    { key: "glass-display", property: "display", description: "`none` drops the glass layer and its edge.", consumers: at(CARD, "block") },
    { key: "edge-display", property: "display", description: "`none` drops the edge layer only (a surface that draws its own edge).", consumers: at(CARD, "var(--card-glass-display, block)") },
    {
      key: "editable-hover-bg",
      property: "background",
      description: "Editable card fill on hover. Unset, the interactive hover surface; on glass, the fill moved 40% toward the card surface.",
      consumers: [
        { file: CARD, fallback: "var(--surface-interactive-hover, #f3f4f6)" },
        { file: CARD, fallback: "linear-gradient(var(--glass-on-lift, transparent) 0 0), color-mix(in srgb, var(--glass-on-fill, var(--surface-interactive-hover, #f3f4f6)), var(--surface-card, #ffffff) 40%)" },
      ],
    },
    { key: "editable-hover-shadow", property: "box-shadow", description: "Editable card shadow on hover.", consumers: at(CARD, "var(--shadow-lg)") },
    { key: "pen-size", property: "width / height", description: "Pen badge size.", consumers: at(CARD, "var(--spacing-8, 2rem)") },
    { key: "pen-inset", property: "top / right", description: "Pen distance from the top and right edges.", consumers: at(CARD, "var(--spacing-4, 1rem)") },
  ],
};

// VI-782: the summary card (Paper's Money home and Today money card). Where the sm size, the
// highlight variant or a hero/compact value sets its own padding, size or shadow, that rule wins.
// Type hooks are longhands: a `font` shorthand's fallback must name a family, and these inherit.
const statCardFamily: ComponentTokenFamily = {
  family: "stat-card",
  prefix: "stat-card",
  description:
    "StatCard — the card's edge, corners, elevation and inset, the rule above the footer, and the label, value and footer type.",
  tokens: [
    { key: "border", property: "border", description: "Card edge — `0` draws a borderless card.", consumers: at(STAT_CARD, "1px solid var(--border-default, #e5e7eb)") },
    { key: "radius", property: "border-radius", description: "Card corner rounding.", consumers: at(STAT_CARD, "var(--radius-lg, 0.75rem)") },
    { key: "shadow", property: "box-shadow", description: "Card elevation.", consumers: at(STAT_CARD, "var(--shadow-xs, 0 1px 2px 0 rgb(0 0 0 / 0.05))") },
    { key: "padding", property: "padding", description: "Card inset.", consumers: at(STAT_CARD, "var(--spacing-5, 1.25rem)") },
    { key: "footer-border", property: "border-top", description: "Rule above the footer — `0` drops it.", consumers: at(STAT_CARD, "1px solid var(--border-default, #e5e7eb)") },
    { key: "footer-font-size", property: "font-size", description: "Footer type size.", consumers: at(STAT_CARD, "var(--font-size-sm, 0.875rem)") },
    { key: "footer-font-weight", property: "font-weight", description: "Footer weight.", consumers: at(STAT_CARD, "inherit") },
    { key: "footer-line-height", property: "line-height", description: "Footer line height.", consumers: at(STAT_CARD, "var(--line-height-normal, 1.5)") },
    { key: "footer-color", property: "color", description: "Footer colour.", consumers: at(STAT_CARD, "var(--text-secondary, #6b7280)") },
    { key: "value-font-family", property: "font-family", description: "Value family.", consumers: at(STAT_CARD, "var(--font-family-heading, inherit)") },
    { key: "value-font-size", property: "font-size", description: "Value type size.", consumers: at(STAT_CARD, "var(--font-size-3xl, 1.875rem)") },
    { key: "value-font-weight", property: "font-weight", description: "Value weight.", consumers: at(STAT_CARD, "var(--font-weight-semibold, 600)") },
    { key: "value-line-height", property: "line-height", description: "Value line height.", consumers: at(STAT_CARD, "var(--line-height-tight, 1.1)") },
    { key: "value-letter-spacing", property: "letter-spacing", description: "Value tracking.", consumers: at(STAT_CARD, "var(--letter-spacing-tight, -0.02em)") },
    { key: "label-font-size", property: "font-size", description: "Label type size.", consumers: at(STAT_CARD, "var(--font-size-xs, 0.75rem)") },
    { key: "label-font-weight", property: "font-weight", description: "Label weight.", consumers: at(STAT_CARD, "var(--font-weight-semibold, 600)") },
    { key: "label-line-height", property: "line-height", description: "Label line height.", consumers: at(STAT_CARD, "var(--line-height-tight, 1.25)") },
    { key: "label-letter-spacing", property: "letter-spacing", description: "Label tracking.", consumers: at(STAT_CARD, "var(--letter-spacing-wide, 0.05em)") },
    { key: "label-color", property: "color", description: "Label colour.", consumers: at(STAT_CARD, "var(--text-tertiary, #6b7280)") },
  ],
};

// VI-800: KeyValueList's skin, so a theme can draw Honcho's Facts panel and the
// Backstage itinerary's key-value pairs: label and value type, the horizontal
// columns, row spacing and divider, and the `surface="panel"` fill, edge, corners
// and inset. Each key falls back to what KeyValueList drew before it. Under the
// glass switch (VI-795) the panel reads the glass layer's fill, lift and blur.
const keyValueListFamily: ComponentTokenFamily = {
  family: "key-value-list",
  prefix: "key-value-list",
  description:
    "KeyValueList \u2014 label and value type and ink, the horizontal columns, item gap and alignment, row spacing, padding and divider, and the `surface=\"panel\"` fill, edge colour, corners and inset. Under `data-glass=\"on\"` the panel reads the glass layer instead.",
  tokens: [
    { key: "label-font-size", property: "font-size", description: "Label type size.", consumers: at(KEY_VALUE_LIST, "var(--font-size-xs, 0.6875rem)") },
    { key: "label-font-weight", property: "font-weight", description: "Label weight.", consumers: at(KEY_VALUE_LIST, "var(--font-weight-medium, 500)") },
    { key: "label-line-height", property: "line-height", description: "Label line height.", consumers: at(KEY_VALUE_LIST, "1.4") },
    { key: "label-letter-spacing", property: "letter-spacing", description: "Label tracking, stacked and horizontal.", consumers: [{ file: KEY_VALUE_LIST, fallback: "0.12em" }, { file: KEY_VALUE_LIST, fallback: "0.06em" }] },
    { key: "label-text-transform", property: "text-transform", description: "Label case (`none` for sentence-case labels).", consumers: at(KEY_VALUE_LIST, "uppercase") },
    { key: "label-color", property: "color", description: "Label ink.", consumers: at(KEY_VALUE_LIST, "var(--text-tertiary, #6b7280)") },
    { key: "label-padding-top", property: "padding-top", description: "Nudge the label down against a larger value.", consumers: at(KEY_VALUE_LIST, "0") },
    { key: "value-font-size", property: "font-size", description: "Value type size, in every density.", consumers: [{ file: KEY_VALUE_LIST, fallback: "var(--font-size-lg, 1.125rem)" }, { file: KEY_VALUE_LIST, fallback: "var(--font-size-base, 1rem)" }, { file: KEY_VALUE_LIST, fallback: "var(--font-size-sm, 0.8125rem)" }] },
    { key: "value-font-weight", property: "font-weight", description: "Value weight.", consumers: at(KEY_VALUE_LIST, "inherit") },
    { key: "value-line-height", property: "line-height", description: "Value line height.", consumers: at(KEY_VALUE_LIST, "inherit") },
    { key: "value-color", property: "color", description: "Value ink.", consumers: at(KEY_VALUE_LIST, "var(--text-primary, #111827)") },
    { key: "value-text-wrap", property: "text-wrap", description: "Value line breaking, e.g. `pretty`.", consumers: at(KEY_VALUE_LIST, "inherit") },
    { key: "value-overflow-wrap", property: "overflow-wrap", description: "`anywhere` breaks a long name or email rather than widening the list.", consumers: at(KEY_VALUE_LIST, "inherit") },
    { key: "value-font-variant-numeric", property: "font-variant-numeric", description: "Value figures (`normal` for proportional).", consumers: at(KEY_VALUE_LIST, "tabular-nums") },
    { key: "columns", property: "grid-template-columns", description: "Horizontal label and value columns.", consumers: at(KEY_VALUE_LIST, "minmax(7rem, 0.4fr) 1fr") },
    { key: "item-gap", property: "gap", description: "Horizontal gap between label and value.", consumers: at(KEY_VALUE_LIST, "var(--spacing-4, 1rem)") },
    { key: "item-align", property: "align-items", description: "Horizontal label and value alignment.", consumers: at(KEY_VALUE_LIST, "baseline") },
    { key: "item-padding", property: "padding", description: "Inset of each row.", consumers: at(KEY_VALUE_LIST, "0") },
    { key: "row-gap", property: "row-gap", description: "Space between rows, in every density.", consumers: [{ file: KEY_VALUE_LIST, fallback: "var(--spacing-6, 1.5rem)" }, { file: KEY_VALUE_LIST, fallback: "var(--spacing-4, 1rem)" }, { file: KEY_VALUE_LIST, fallback: "var(--spacing-3, 0.75rem)" }] },
    { key: "divider", property: "border-top", description: "Rule between rows of a one-column list, e.g. `1px solid var(--border-default)`.", consumers: at(KEY_VALUE_LIST, "0") },
    { key: "panel-bg", property: "background", description: "`surface=\"panel\"` fill off glass.", consumers: at(KEY_VALUE_LIST, "var(--surface-card, #ffffff)") },
    { key: "panel-border-color", property: "border-color", description: "`surface=\"panel\"` edge colour off glass.", consumers: at(KEY_VALUE_LIST, "var(--border-default, #e5e7eb)") },
    { key: "panel-radius", property: "border-radius", description: "`surface=\"panel\"` corner radius.", consumers: at(KEY_VALUE_LIST, "var(--radius-lg, 0.5rem)") },
    { key: "panel-padding", property: "padding", description: "`surface=\"panel\"` inset.", consumers: at(KEY_VALUE_LIST, "var(--spacing-2, 0.5rem) var(--spacing-6, 1.5rem)") },
  ],
};

// VI-813: RichText's link underline. Link text inherits the host's ink; the underline is
// the theme's (the Honcho kit draws it at ink-40). Unbound, it is the host's ink at 40%.
const richTextFamily: ComponentTokenFamily = {
  family: "rich-text",
  prefix: "rich-text",
  description: "RichText link underline colour. Link text inherits the surrounding ink.",
  tokens: [
    {
      key: "link-underline",
      property: "text-decoration-color",
      description: "Link underline colour at rest; on hover it turns the link's own ink.",
      consumers: at(RICH_TEXT, "color-mix(in srgb, currentColor 40%, transparent)"),
    },
  ],
};

export const COMPONENT_TOKEN_FAMILIES: readonly ComponentTokenFamily[] = [
  tableFamily,
  dataTableFamily,
  chipFamily,
  statusDotFamily,
  badgeFamily,
  statusBadgeFamily,
  filterBarFamily,
  pageHeaderFamily,
  emptyStateFamily,
  bannerFamily,
  sidebarFamily,
  adminShellFamily,
  billingSliderFamily,
  resizableSplitFamily,
  dialogFamily,
  popoverFamily,
  glassFamily,
  scrollHintFamily,
  tabsFamily,
  skeletonFamily,
  spinnerFamily,
  stepperFamily,
  checkboxFamily,
  inputFamily,
  textareaFamily,
  selectFamily,
  tagInputFamily,
  controlFamily,
  hairlineFamily,
  fieldFamily,
  buttonFamily,
  textFamily,
  switchFamily,
  saveStatusFamily,
  proportionBarFamily,
  segmentedControlFamily,
  toggleGroupFamily,
  radioCardFamily,
  radioStepFamily,
  reachRingsFamily,
  progressRingFamily,
  tooltipFamily,
  actionRowFamily,
  inputAffixFamily,
  numberInputFamily,
  offlineBannerFamily,
  separatorFamily,
  alertFamily,
  layerChartFamily,
  statCardFamily,
  keyValueListFamily,
  cardFamily,
  richTextFamily,
  adminUiFamily,
];

/** Family lookup by `.visor.yaml` key. */
export const COMPONENT_TOKEN_FAMILY_BY_NAME: ReadonlyMap<string, ComponentTokenFamily> = new Map(
  COMPONENT_TOKEN_FAMILIES.map((f) => [f.family, f]),
);

/** Every emitted custom-property name in the contract, without the `--`. */
export function allComponentTokenNames(): string[] {
  const names: string[] = [];
  for (const family of COMPONENT_TOKEN_FAMILIES) {
    for (const token of family.tokens) {
      names.push(componentTokenName(family, token.key));
    }
  }
  return names;
}

// ─────────────────────────────────────────────────────────────────────────────
// Authoring shape + resolution
// ─────────────────────────────────────────────────────────────────────────────

/** A binding value: one string for both modes, or per-mode values. */
export type ComponentTokenBinding = string | { light?: string; dark?: string };

/** The `components:` block of a `.visor.yaml`. */
export type ComponentTokenBindings = Record<string, Record<string, ComponentTokenBinding>>;

/** Resolved per-mode custom properties, keyed by name without the `--`. */
export interface ResolvedComponentTokens {
  light: Record<string, string>;
  dark: Record<string, string>;
}

/**
 * Flatten a `components:` block into per-mode `--<name>: <value>` pairs.
 *
 * Unknown families / keys are skipped — `validateComponentBindings` is the place
 * that reports them, so this stays a pure projection.
 */
export function resolveComponentBindings(
  bindings: ComponentTokenBindings | undefined,
): ResolvedComponentTokens {
  const resolved: ResolvedComponentTokens = { light: {}, dark: {} };
  if (!bindings) return resolved;

  for (const [familyName, familyBindings] of Object.entries(bindings)) {
    const family = COMPONENT_TOKEN_FAMILY_BY_NAME.get(familyName);
    if (!family || !familyBindings || typeof familyBindings !== "object") continue;

    const knownKeys = new Set(family.tokens.map((t) => t.key));
    for (const [key, value] of Object.entries(familyBindings)) {
      if (!knownKeys.has(key)) continue;
      const name = componentTokenName(family, key);
      if (typeof value === "string") {
        resolved.light[name] = value;
        resolved.dark[name] = value;
      } else if (value && typeof value === "object") {
        if (typeof value.light === "string") resolved.light[name] = value.light;
        if (typeof value.dark === "string") resolved.dark[name] = value.dark;
      }
    }
  }

  return resolved;
}

/** True when any component token is bound. */
export function hasComponentBindings(bindings: ComponentTokenBindings | undefined): boolean {
  const resolved = resolveComponentBindings(bindings);
  return Object.keys(resolved.light).length > 0 || Object.keys(resolved.dark).length > 0;
}

/**
 * Validate a `components:` block against the contract.
 *
 * Returns human-readable error strings — unknown family, unknown key, or a value
 * that is neither a string nor a `{ light, dark }` pair. An unknown key is an
 * ERROR rather than a warning on purpose: a typo'd component token is silently
 * inert at runtime (the component keeps resolving its fallback), which is
 * exactly the failure mode this contract exists to end.
 */
export function validateComponentBindings(bindings: unknown): string[] {
  const errors: string[] = [];
  if (bindings === undefined) return errors;
  if (typeof bindings !== "object" || bindings === null || Array.isArray(bindings)) {
    errors.push("'components' must be an object");
    return errors;
  }

  const knownFamilies = COMPONENT_TOKEN_FAMILIES.map((f) => f.family).join(", ");

  for (const [familyName, familyBindings] of Object.entries(bindings as Record<string, unknown>)) {
    const family = COMPONENT_TOKEN_FAMILY_BY_NAME.get(familyName);
    if (!family) {
      errors.push(`Unknown key 'components.${familyName}'. Valid keys: ${knownFamilies}`);
      continue;
    }
    if (typeof familyBindings !== "object" || familyBindings === null || Array.isArray(familyBindings)) {
      errors.push(`'components.${familyName}' must be an object`);
      continue;
    }

    const knownKeys = family.tokens.map((t) => t.key);
    for (const [key, value] of Object.entries(familyBindings as Record<string, unknown>)) {
      if (!knownKeys.includes(key)) {
        errors.push(
          `Unknown key 'components.${familyName}.${key}'. Valid keys: ${knownKeys.join(", ")}`,
        );
        continue;
      }
      if (typeof value === "string") continue;
      if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        for (const [mode, modeValue] of Object.entries(value as Record<string, unknown>)) {
          if (mode !== "light" && mode !== "dark") {
            errors.push(
              `Unknown key 'components.${familyName}.${key}.${mode}'. Valid keys: light, dark`,
            );
          } else if (typeof modeValue !== "string") {
            errors.push(`'components.${familyName}.${key}.${mode}' must be a string`);
          }
        }
        continue;
      }
      errors.push(
        `'components.${familyName}.${key}' must be a string or an object with 'light' / 'dark' keys`,
      );
    }
  }

  return errors;
}
