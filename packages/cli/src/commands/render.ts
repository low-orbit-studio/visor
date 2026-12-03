import { existsSync, mkdirSync, readFileSync } from "fs"
import { dirname, isAbsolute, join, resolve } from "path"
import { logger } from "../utils/logger.js"

/**
 * `visor render` — single-component render-fidelity harness (BO-66).
 *
 * Renders ONE real Visor component to a PNG using the REAL emitted tokens
 * (`packages/tokens/dist/tokens.css`) + the REAL per-theme CSS
 * (`packages/docs/app/<slug>-theme.css`) + the REAL component `.tsx`
 * (esbuild-bundled), fully serverless — no `next dev`. Fast enough to run
 * per-component per-PR as a fidelity gate.
 *
 *   visor render <component> --theme <slug> --mode <light|dark> [--out <path>] [--fixture <name>] [--state <name>]
 *
 * Why serverless + single-component (not the docs e2e suite): `themes.spec.ts`
 * only covers the curated ComparatorSpecimen subset and diffs vs the previous
 * baseline (never an approved design); `generate-previews.ts` boots the full
 * Next docs server for 3 hardcoded components. This harness is CLI-native and
 * serverless so it runs fast, per-component.
 *
 * Playwright + esbuild are LAZY/OPTIONAL deps (loaded only when this command
 * runs) so `npx visor` consumers who never render pay no install-size cost.
 */

export interface RenderOptions {
  theme: string
  mode?: string
  out?: string
  fixture?: string
  state?: string
  width?: string
  height?: string
  keep?: boolean
  json?: boolean
}

// A component fixture: a JS-source props expression (may reference `React`)
// plus an optional explicit export name and interactive-state target selector.
interface Fixture {
  /** Named export to render. Defaults to the PascalCase of the component name. */
  export?: string
  /** JS source that evaluates to the component's props object. `React` is in scope. */
  props: string
  /** CSS selector (inside #root) to drive for interactive-state capture. */
  interactiveTarget?: string
  /**
   * Other components the fixture composes, by registry name. Each is bundled
   * from its real source and reachable in `props` as `__with["<name>"]`, so an
   * action row renders a real Button rather than a bare `<button>`.
   */
  with?: string[]
  /**
   * JS source that evaluates to the element to render, in place of the export
   * with `props`. For parts a hook drives (`ScrollHint` and `useKeepGoing`), so the
   * fixture can mount the hook and its scroll box. `__mod` and `React` are in scope.
   */
  element?: string
}

/**
 * VI-816: JS source that turns the glass switch on over a busy synthetic photograph
 * (turbulence, one light half and one dark half), for a component's `glass` fixture.
 * It runs as the fixture's props are read, so the component mounts under `data-glass="on"`.
 */
const GLASS_SCOPE = `(function () {
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.06' numOctaves='4' seed='7'/><feColorMatrix values='1.4 0 0 0 0.05 0 1.2 0 0 0.05 0 0 1.1 0 0.05 0 0 0 1 0'/></filter><rect width='480' height='300' fill='#d9c8a6'/><rect width='480' height='300' filter='url(#n)'/><rect x='0' y='0' width='240' height='300' fill='#f4efe4' opacity='0.55'/><rect x='240' y='0' width='240' height='300' fill='#0b0b14' opacity='0.6'/></svg>";
  var scope = document.getElementById("theme-scope");
  scope.setAttribute("data-glass", "on");
  scope.style.background = "url('data:image/svg+xml;utf8," + encodeURIComponent(svg).replace(/'/g, "%27") + "') center / cover";
})()`

/** A 1em Phosphor "X" glyph, inline so icon fixtures need no icon package. */
const ICON_X = `React.createElement("svg", { viewBox: "0 0 256 256", width: "1em", height: "1em", fill: "currentColor", "aria-hidden": true }, React.createElement("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }))`

/** A Phosphor-shaped icon component (takes `weight`, fills at "fill"), inline so bottom-nav needs no icon package. */
const navIcon = (shape: string) =>
  `function (p) { return React.createElement("svg", { viewBox: "0 0 256 256", width: p.size || 24, height: p.size || 24, className: p.className, fill: p.weight === "fill" ? "currentColor" : "none", stroke: "currentColor", strokeWidth: 16, strokeLinejoin: "round", "aria-hidden": true }, React.createElement("path", { d: ${JSON.stringify(shape)} })); }`
const NAV_SHAPES = ["M40 56h176v144H40z", "M128 32l96 176H32z", "M128 32a96 96 0 1 0 0 192a96 96 0 0 0 0-192z", "M48 64h160v128H48zM48 112h160", "M40 200V120M104 200V64M168 200V96M216 200V152", "M64 216V96l64-64l64 64v120z", "M128 40a40 40 0 1 0 0 80a40 40 0 0 0 0-80zM48 216c0-44 36-72 80-72s80 28 80 72z"]
const NAV_ICONS = NAV_SHAPES.map(navIcon)

/**
 * Default fixtures give each render real content, not an empty shell. Keyed
 * `<component> -> <fixture-name>`; "default" is used when `--fixture` is omitted.
 * Components without a registered fixture render with empty props and a warning.
 */
export const FIXTURES: Record<string, Record<string, Fixture>> = {
  // VI-680: hairline consumers. `__mod` is the component module, so a fixture can
  // reach the compound parts a single export does not expose.
  table: {
    default: {
      export: "Table",
      props: `(function () {
        var h = React.createElement;
        var row = function (cells, key) {
          return h(__mod.TableRow, { key: key }, cells.map(function (c, i) { return h(__mod.TableCell, { key: i }, c); }));
        };
        return {
          children: [
            h(__mod.TableHeader, { key: "h" }, h(__mod.TableRow, null, ["Name", "Role", "Status"].map(function (t) { return h(__mod.TableHead, { key: t }, t); }))),
            h(__mod.TableBody, { key: "b" }, [
              row(["Ada Lovelace", "Engineer", "Active"], 1),
              row(["Grace Hopper", "Admiral", "Active"], 2),
              row(["Alan Turing", "Researcher", "Away"], 3),
            ]),
          ],
        };
      })()`,
    },
  },
  dialog: {
    default: {
      export: "Dialog",
      props: `(function () {
        var h = React.createElement;
        return {
          open: true,
          // The trigger gives #root a node; the content itself portals to <body>.
          children: [h(__mod.DialogTrigger, { key: "tr", asChild: true }, h("button", { type: "button" }, "Open")), h(__mod.DialogContent, { key: "c" }, [
            h(__mod.DialogHeader, { key: "h" }, [
              h(__mod.DialogTitle, { key: "t" }, "Invite a teammate"),
              h(__mod.DialogDescription, { key: "d" }, "They will get an email with a link to join."),
            ]),
            h("p", { key: "b" }, "Dialog body copy sits between the header and the footer rule."),
            h(__mod.DialogFooter, { key: "f" }, h("button", { type: "button" }, "Send invite")),
          ])],
        };
      })()`,
    },
    // VI-667: bottom-sheet presentation, with the drag handle and a leading back action.
    sheet: {
      export: "Dialog",
      props: `(function () {
        var h = React.createElement;
        return {
          open: true,
          presentation: "sheet",
          children: [h(__mod.DialogTrigger, { key: "tr", asChild: true }, h("button", { type: "button" }, "Open")), h(__mod.DialogContent, { key: "c", showHandle: true }, [
            h(__mod.DialogHeader, { key: "h", back: h(__mod.DialogBack, null) }, [
              h(__mod.DialogTitle, { key: "t" }, "Set start time"),
              h(__mod.DialogDescription, { key: "d" }, "Doors open one hour earlier."),
            ]),
            h("input", { key: "i", "aria-label": "Start", defaultValue: "21:00", style: { width: "100%", boxSizing: "border-box", padding: "8px" } }),
            h(__mod.DialogFooter, { key: "f" }, h("button", { type: "button" }, "Save")),
          ])],
        };
      })()`,
    },
    // VI-667: dialog scoped to one pane (#root) under a scrim; the page outside it is untouched.
    scoped: {
      export: "Dialog",
      props: `(function () {
        var h = React.createElement;
        var pane = document.getElementById("root");
        pane.style.minHeight = "420px";
        pane.style.position = "relative";
        pane.style.background = "var(--surface-card, #f3f4f6)";
        return {
          open: true,
          container: pane,
          children: [
            h("p", { key: "p", style: { margin: 0, padding: "16px" } }, "Editor pane: stays visible behind the scrim."),
            h(__mod.DialogContent, { key: "c" }, [
              h(__mod.DialogHeader, { key: "h", back: h(__mod.DialogBack, null) }, [
                h(__mod.DialogTitle, { key: "t" }, "Sign back in"),
                h(__mod.DialogDescription, { key: "d" }, "Your session timed out."),
              ]),
              h(__mod.DialogFooter, { key: "f" }, h("button", { type: "button" }, "Continue")),
            ]),
          ],
        };
      })()`,
    },
  },
  popover: {
    selection: {
      export: "PopoverSelectionList",
      props: `(function () {
        var h = React.createElement;
        return {
          mode: "checkbox",
          "aria-label": "Filters",
          children: ["Design", "Engineering", "Operations"].map(function (t, i) {
            return h(__mod.PopoverSelectionItem, { key: t, selected: i === 0 }, t);
          }),
        };
      })()`,
    },
  },
  tabs: {
    // VI-848: a wrapped keyed row, active tab on the second line.
    keyed: {
      export: "Tabs",
      props: `(function () {
        var h = React.createElement;
        var icon = function () { return ${ICON_X}; };
        var names = ["DJ", "Producer", "Vocalist", "Dancer", "Selector"];
        return {
          defaultValue: "Dancer",
          style: { maxWidth: 320 },
          children: [
            h(__mod.TabsList, { key: "l", variant: "keyed" }, names.map(function (n) {
              return h(__mod.TabsTrigger, { key: n, value: n }, [icon(), n]);
            })),
          ],
        };
      })()`,
    },
    line: {
      export: "Tabs",
      props: `(function () {
        var h = React.createElement;
        return {
          defaultValue: "one",
          children: [
            h(__mod.TabsList, { key: "l", variant: "line" }, [
              h(__mod.TabsTrigger, { key: "1", value: "one" }, "Overview"),
              h(__mod.TabsTrigger, { key: "2", value: "two" }, "Activity"),
              h(__mod.TabsTrigger, { key: "3", value: "three" }, "Settings"),
            ]),
            h(__mod.TabsContent, { key: "c", value: "one" }, "Overview content"),
          ],
        };
      })()`,
    },
  },
  // VI-669: a block, resolved from blocks/. July 2026 with a stay crossing a week
  // edge, three overlapping spans plus a fourth ("+1"), a colour-token event, a
  // day mark, and the week detail slot open under the selected day.
  "month-calendar": {
    default: {
      export: "MonthCalendar",
      props: `(function () {
        var h = React.createElement;
        return {
          month: "2026-07-01",
          today: "2026-07-09",
          selectedDate: "2026-07-15",
          weekStartsOn: 1,
          onSelectDate: function () {},
          events: [
            { id: "berlin", start: "2026-07-02", end: "2026-07-05", title: "Berlin stay", series: 1 },
            { id: "lisbon", start: "2026-07-13", end: "2026-07-19", title: "Lisbon run", color: "--chart-3" },
            { id: "paris", start: "2026-07-20", end: "2026-07-22", title: "Paris", series: 4 },
            { id: "a", start: "2026-07-20", end: "2026-07-21", title: "Studio hold", series: 2 },
            { id: "b", start: "2026-07-20", end: "2026-07-24", title: "Press week", series: 5 },
            { id: "c", start: "2026-07-21", end: "2026-07-22", title: "Fourth lane", series: 3 },
            { id: "gig", date: "2026-07-09", title: "Soundcheck", status: "success", series: 2 },
          ],
          renderDayMark: function (day) { return day.date === "2026-07-17" ? "3" : null; },
          renderWeekDetail: function (week) {
            return h("div", null, h("strong", null, "Week of " + week.start), h("p", { style: { margin: 0 } }, "Day sheet content sits here."));
          },
        };
      })()`,
    },
    overlap: {
      export: "MonthCalendar",
      props: `{
        month: "2026-07-01",
        events: [
          { id: "a", start: "2026-07-07", end: "2026-07-11", title: "Stay A", series: 1 },
          { id: "b", start: "2026-07-08", end: "2026-07-12", title: "Stay B", series: 2 },
          { id: "c", start: "2026-07-09", end: "2026-07-10", title: "Stay C", series: 3 },
          { id: "d", start: "2026-07-09", end: "2026-07-10", title: "Stay D", series: 4 },
        ],
      }`,
    },
  },
  "stat-card": {
    default: {
      export: "StatCard",
      props: `{
        label: "Total Revenue",
        value: "$48,120",
        delta: { value: "+12.4%", direction: "up", label: "vs last month" },
        footer: "Updated moments ago",
      }`,
    },
  },
  "infographic-bar": {
    default: {
      export: "InfographicBar",
      props: `{
        stats: [
          { label: "Total Revenue", value: "$48,120", delta: { value: "+12.4%", direction: "up" } },
          { label: "Active Users", value: "892", delta: { value: "+3.1%", direction: "up" } },
          { label: "Churn Rate", value: "3.2%", delta: { value: "-0.4%", direction: "down" } },
        ],
      }`,
    },
    // VI-868: the approval inbox's filter band (PL-3452), second cell pressed.
    selectable: {
      export: "InfographicBar",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `{
        "aria-label": "Filter the inbox",
        defaultValue: "images",
        stats: [
          { id: "all", value: 7, label: "waiting" },
          { id: "images", value: 5, label: "images" },
          { id: "pick", value: 1, label: "pick one" },
          { id: "run", value: 1, label: "run" },
        ],
      }`,
    },
  },
  "doc-nav": {
    default: {
      export: "DocNav",
      interactiveTarget: '[data-slot="doc-nav-group-trigger"]',
      props: `{
        currentPath: "/docs/getting-started",
        docs: [
          { order: 0, label: "Overview", href: "/docs/overview" },
          { order: 1, label: "Getting Started", href: "/docs/getting-started" },
          { order: 2, label: "Installation", href: "/docs/installation" },
          { order: 1, label: "Dashboard", href: "/docs/veronica/dashboard", scope: ["Veronica"], group: "Veronica" },
          { order: 2, label: "Settings", href: "/docs/veronica/settings", scope: ["Veronica"], group: "Veronica" },
          { order: 1, label: "Overview", href: "/docs/solespark/overview", scope: ["SoleSpark"], group: "SoleSpark" },
          { order: 10, label: "Changelog", href: "/docs/changelog" },
        ],
      }`,
    },
  },
  "fidelity-mirror": {
    default: {
      export: "FidelityMirror",
      interactiveTarget: '[data-slot="fidelity-mirror-overlay"]',
      // Mirrors the approved spec's Example A — the web split DRIFT compare of a
      // doc-nav cluster (design-left / built-right), so the rendered diff is
      // meaningful for the render-vs-design self-check. Captures are lightweight
      // inline nodes (React is in scope in the fixture) — no external assets.
      props: `(function () {
        var cluster = function (drift) {
          return React.createElement(
            "div",
            {
              style: {
                display: "flex", flexDirection: "column", gap: "10px",
                fontFamily: "var(--font-sans)",
              },
            },
            React.createElement(
              "div",
              { style: { display: "flex", alignItems: "center", gap: "var(--spacing-2)" } },
              React.createElement("span", {
                style: {
                  width: "20px", height: "20px", borderRadius: "6px",
                  display: "grid", placeItems: "center",
                  background: "var(--primary)", color: "var(--color-white)",
                  fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 700,
                },
              }, "V"),
              React.createElement("span", {
                style: { fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" },
              }, "Visor")
            ),
            React.createElement(
              "div",
              {
                style: {
                  display: "inline-flex", flexDirection: "column", gap: "var(--spacing-2)",
                  padding: "var(--spacing-2)",
                  border: "1px solid var(--hairline)",
                  borderRadius: drift ? "22px" : "12px",
                  background: "var(--surface-card)",
                },
              },
              React.createElement("span", {
                style: {
                  fontFamily: "var(--font-mono)", fontSize: "9px", fontWeight: 700,
                  letterSpacing: drift ? "0" : "0.14em",
                  textTransform: drift ? "none" : "uppercase",
                  color: "var(--text-secondary)",
                },
              }, "Shared"),
              React.createElement(
                "div",
                { style: { display: "flex", gap: "var(--spacing-1)" } },
                ["Overview", "Tokens", "Themes"].map(function (label, i) {
                  return React.createElement("span", {
                    key: label,
                    style: {
                      padding: "5px 9px", borderRadius: "9999px",
                      border: "1px solid transparent",
                      background: drift
                        ? "var(--surface-subtle)"
                        : "color-mix(in srgb, var(--surface-card), var(--color-neutral-950) 22%)",
                      fontFamily: "var(--font-mono)", fontSize: "9px", fontWeight: 500,
                      letterSpacing: "0.05em", textTransform: "uppercase",
                      color: "var(--text-secondary)",
                    },
                  }, label)
                })
              )
            )
          )
        }
        return {
          title: "DocNav",
          subtitle: "Fidelity Mirror · VI-611",
          platform: "web",
          verdict: "drift",
          score: "3 deltas",
          design: { content: cluster(false), meta: "index.html" },
          built: { content: cluster(true), meta: "route · /doc-nav" },
          deltas: [
            { class: "radius", description: "Group cluster corners 22px -> 12px.", position: { top: "34px", left: "12px" } },
            { class: "color", description: "Resting pills read --surface-subtle.", position: { top: "52px", left: "96px" } },
            { class: "type", description: "Group labels are title-case.", position: { top: "34px", right: "12px" } },
          ],
        }
      })()`,
    },
  },
  button: {
    default: {
      export: "Button",
      interactiveTarget: "button",
      props: `{ children: "Get started" }`,
    },
    // Edged faces (VI-655): the three button faces that draw a resting edge.
    outline: {
      export: "Button",
      interactiveTarget: "button",
      props: `{ variant: "outline", children: "Outline" }`,
    },
    "dlg-ghost": {
      export: "Button",
      interactiveTarget: "button",
      props: `{ size: "dlg", variant: "ghost", children: "Cancel" }`,
    },
    gated: {
      export: "Button",
      interactiveTarget: "button",
      props: `{ gated: true, children: "Upgrade" }`,
    },
    // Type tokens (VI-656): one fixture per size, plus the dlg outline face.
    hero: { export: "Button", interactiveTarget: "button", props: `{ variant: "hero", children: "Send invoice" }` },
    sm: { export: "Button", interactiveTarget: "button", props: `{ size: "sm", children: "Small" }` },
    lg: { export: "Button", interactiveTarget: "button", props: `{ size: "lg", children: "Large" }` },
    // VI-824: the kit's outline squircle button is lg.
    "lg-outline": { export: "Button", interactiveTarget: "button", props: `{ size: "lg", variant: "outline", children: "Not Now" }` },
    dlg: { export: "Button", interactiveTarget: "button", props: `{ size: "dlg", children: "Save" }` },
    // VI-733: the compact destructive face, and an icon beside a label with JSX's " " between.
    "dlg-destructive": { export: "Button", interactiveTarget: "button", props: `{ size: "dlg", variant: "destructive", children: "Void" }` },
    "icon-label": { export: "Button", interactiveTarget: "button", props: `{ children: [${ICON_X}, " ", "Label"] }` },
    "dlg-outline": {
      export: "Button",
      interactiveTarget: "button",
      props: `{ size: "dlg", variant: "outline", children: "Preview" }`,
    },
    // Icon-only (VI-659): a bare ghost mark and its outline face.
    icon: {
      export: "Button",
      interactiveTarget: "button",
      props: `{ size: "icon", variant: "ghost", "aria-label": "Remove", children: ${ICON_X} }`,
    },
    "icon-outline": {
      export: "Button",
      interactiveTarget: "button",
      props: `{ size: "icon", variant: "outline", "aria-label": "Remove", children: ${ICON_X} }`,
    },
  },
  // Type tokens (VI-656). Field label and Text at every step, in both densities.
  field: {
    default: {
      export: "Field",
      props: `{ children: [React.createElement(__mod.FieldLabel, { key: "l" }, "Display name"), React.createElement(__mod.FieldDescription, { key: "d" }, "Shown on your profile.")] }`,
    },
    editorial: {
      export: "Field",
      props: `{ "data-density": "editorial", children: [React.createElement(__mod.FieldLabel, { key: "l" }, "Display name"), React.createElement(__mod.FieldDescription, { key: "d" }, "Shown on your profile.")] }`,
    },
    // VI-805: the control box with a bare control in it, the optional mark and the error line.
    control: {
      export: "Field",
      props: `{ children: [React.createElement(__mod.FieldLabel, { key: "l", optional: true }, "Display name"), React.createElement(__mod.FieldControl, { key: "c" }, React.createElement("input", { className: "control", placeholder: "Jane Doe", "aria-label": "Display name" })), React.createElement(__mod.FieldError, { key: "e", icon: ${ICON_X} }, "Tell us your name")] }`,
    },
    invalid: {
      export: "FieldControl",
      props: `{ children: React.createElement("input", { className: "control", "aria-invalid": "true", "aria-label": "Email" }) }`,
    },
    tall: {
      export: "FieldControl",
      props: `{ tall: true, children: React.createElement("textarea", { className: "control", "aria-label": "Notes" }) }`,
    },
    select: {
      export: "FieldControl",
      props: `{ children: React.createElement("button", { type: "button", role: "combobox", className: "control", "data-slot": "select-trigger", "data-placeholder": "", "aria-label": "Arrival" }, "Choose one") }`,
    },
  },
  text: {
    default: {
      export: "Text",
      props: `{ as: "div", children: ["xs", "sm", "md", "lg", "xl"].map(function (s) { return React.createElement(__mod.Text, { key: s, size: s }, "Text " + s) }) }`,
    },
    colors: {
      export: "Text",
      props: `{ as: "div", children: ["primary", "secondary", "tertiary", "warning"].map(function (c) { return React.createElement(__mod.Text, { key: c, size: "sm", color: c }, "Text " + c) }) }`,
    },
    // VI-715: a plain line, then the mono face and the success and amber inks.
    faces: {
      export: "Text",
      props: `{ as: "div", children: [
        React.createElement(__mod.Text, { key: "plain", "data-face": "plain" }, "Total"),
        React.createElement(__mod.Text, { key: "mono", "data-face": "mono", family: "mono", weight: "bold" }, "$400"),
        React.createElement(__mod.Text, { key: "success", "data-face": "success", color: "success" }, "Total $400 of $400"),
        React.createElement(__mod.Text, { key: "amber", "data-face": "amber", color: "amber" }, "Held"),
        React.createElement(__mod.Text, { key: "warning", "data-face": "warning", color: "warning" }, "Left to Assign")
      ] }`,
    },
    // VI-801: an eyebrow with a leading mark, so its gap has something to space.
    eyebrow: {
      export: "Text",
      props: `{ size: "eyebrow", children: [React.createElement("span", { key: "m", "aria-hidden": true, style: { width: 9, height: 9, borderRadius: 9999, background: "currentColor" } }), "Your Shifts"] }`,
    },
  },
  // VI-714: the end-of-flow panel with a check list and an action.
  "success-feedback": {
    panel: {
      export: "SuccessPanel",
      props: `{ style: { width: 420 }, heading: "You\u2019re all set", description: "Your bookings, their fees and your payments live on your dashboard.", items: [{ content: [React.createElement("b", { key: "b" }, "Your info"), " is saved."] }, { content: [React.createElement("b", { key: "b" }, "Your W-9"), " is signed and released to Animal Brooklyn."] }], action: React.createElement("button", { type: "button" }, "Go to Dashboard") }`,
    },
  },
  // VI-768: a row slider with the gap open, and the hero past the high with agent and proposed evidence.
  "billing-slider": {
    default: {
      export: "BillingSlider",
      props: `{ "aria-label": "Hours Website embeds bills", value: 8, savedValue: 8, min: 8, max: 16.75, hue: 339, marks: [{ value: 10, label: "High", hatchPast: true }], evidence: { value: 10.5 }, gap: true, minLabel: "Low", maxLabel: "Ceiling allows", formatValue: (h) => h + " h", onValueChange: () => {}, style: { width: 560 } }`,
    },
    hero: {
      export: "BillingSlider",
      props: `{ "aria-label": "Hours Website embeds bills", value: 12.5, savedValue: 8, min: 8, max: 16.75, hue: 339, size: "lg", marks: [{ value: 10, label: "High", hatchPast: true }], evidence: { value: 10.5, agent: 3, proposed: 1.25 }, minLabel: "Low", maxLabel: "Ceiling allows", formatValue: (h) => h + " h", onValueChange: () => {}, style: { width: 640 } }`,
    },
  },
  // VI-814: a 320px scroll box of twelve fields, the hint as its last child, f7 still to fill.
  // The hook's result is left on window.__keepGoing so a browser test can call go().
  "scroll-hint": {
    default: {
      export: "ScrollHint",
      props: `{}`,
      element: `React.createElement(function KeepGoingBox() {
        var box = React.useRef(null);
        var kg = __mod.useKeepGoing(box, ["f7"]);
        window.__keepGoing = kg;
        var fields = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) {
          return React.createElement("label", { key: n, "data-field": "f" + n, style: { display: "grid", gap: 4 } }, "Field " + n, React.createElement("input", { "aria-label": "Field " + n, style: { height: 40, padding: "0 12px", border: "1px solid var(--border-default)", borderRadius: 8, background: "var(--surface-card)", color: "var(--text-primary)", font: "inherit" } }));
        });
        return React.createElement("div", { ref: box, "data-slot": "scroll-box", style: { width: 320, height: 320, overflowY: "auto", display: "grid", gap: 16, padding: 16, boxSizing: "border-box", "--scroll-hint-gap": "16px", background: "var(--surface-page)", color: "var(--text-primary)", border: "1px solid var(--border-default)", borderRadius: 12 } }, fields, React.createElement(__mod.ScrollHint, { boxRef: box, keepGoing: kg }));
      })`,
    },
  },
  // VI-778: an editor and a preview pane, the editor at 280px.
  "resizable-split": {
    default: {
      export: "ResizableSplit",
      props: `{ style: { width: 640, height: 240 }, defaultSize: 280, minStart: 200, minEnd: 240, dividerLabel: "Resize editor and preview", children: [React.createElement("div", { key: "a", style: { padding: 16 } }, "Editor"), React.createElement("div", { key: "b", style: { padding: 16 } }, "Preview")] }`,
    },
  },
  // VI-880: partway with two step notches and the label, a lustred two-colour conic look nearly closed, and failed.
  // VI-881: 0, 7, 58 and 100, for the centred digits at one, two and three figures and the pill-ended segments.
  "progress-ring": {
    default: { export: "ProgressRing", props: `{ value: 42, label: "Loading Your Projects", showLabel: true, ticks: [0.25, 0.6] }` },
    lustre: { export: "ProgressRing", props: `{ value: 88, label: "Loading Your Projects", showLabel: true, colors: ["#7c3aed", "#db2777"], stroke: 9, trackWidth: 8, style: { "--progress-ring-sheen": 0.6 } }` },
    failed: { export: "ProgressRing", props: `{ value: 88, state: "failed", label: "Couldn't Load", showLabel: true, ticks: [0.25, 0.6] }` },
    v0: { export: "ProgressRing", props: `{ value: 0, label: "Loading Your Projects", showLabel: true, ticks: [0.25, 0.6] }` },
    v7: { export: "ProgressRing", props: `{ value: 7, label: "Loading Your Projects", showLabel: true, ticks: [0.25, 0.6] }` },
    v58: { export: "ProgressRing", props: `{ value: 58, label: "Loading Your Projects", showLabel: true, ticks: [0.25, 0.6] }` },
    v100: { export: "ProgressRing", props: `{ value: 100, label: "Loading Your Projects", showLabel: true, ticks: [0.25, 0.6] }` },
  },
  // VI-766: hours by bucket with a hatched and an alert part, money in thin with stripes, and empty.
  "proportion-bar": {
    default: {
      export: "ProportionBar",
      props: `{ style: { width: 520 }, legend: true, formatValue: function (v) { return v + " h"; }, parts: [{ label: "On a package", value: 92.25 }, { label: "Outside a package", value: 41.5 }, { label: "Covered", value: 18, fill: "var(--proportion-bar-fill-3)" }, { label: "Investment", value: 21.5, fill: "var(--proportion-bar-fill-4)" }, { label: "Not billable", value: 4, fill: "hatched" }, { label: "Unresolved", value: 9.25, fill: "alert" }] }`,
    },
    thin: {
      export: "ProportionBar",
      props: `{ size: "thin", style: { width: 360 }, legend: true, parts: [{ label: "Invoiced", value: 12455 }, { label: "Waiting", value: 9025, fill: "striped" }, { label: "Written off", value: 0, fill: "hatched" }] }`,
    },
    empty: { export: "ProportionBar", props: `{ style: { width: 360 }, parts: [] }` },
  },
  // VI-767: a row meter past its heads-up tick, and a contract meter with zones and mark text.
  // VI-840: four rings at reach 2 (three lit), the compact size at reach 0, and none lit.
  "reach-rings": {
    default: { export: "ReachRings", props: `(function () { var h = React.createElement; return { levels: 4, value: 2, icon: h("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor" }, [h("circle", { key: 1, cx: 12, cy: 8, r: 4 }), h("path", { key: 2, d: "M4 21a8 8 0 0 1 16 0Z" })]) }; })()` },
    compact: { export: "ReachRings", props: `(function () { var h = React.createElement; return { levels: 4, value: 0, size: "compact", icon: h("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor" }, [h("circle", { key: 1, cx: 12, cy: 8, r: 4 }), h("path", { key: 2, d: "M4 21a8 8 0 0 1 16 0Z" })]) }; })()` },
    full: { export: "ReachRings", props: `(function () { var h = React.createElement; return { levels: 4, value: 3, icon: h("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor" }, [h("circle", { key: 1, cx: 12, cy: 8, r: 4 }), h("path", { key: 2, d: "M4 21a8 8 0 0 1 16 0Z" })]) }; })()` },
  },
  meter: {
    default: {
      export: "Meter",
      props: `{ value: 162, max: 200, hue: 147, marks: [{ value: 160, threshold: true }], style: { width: 320 }, children: [React.createElement("strong", { key: "s" }, "81%"), " of 200 h \u00b7 heads-up due"] }`,
    },
    contract: {
      export: "Meter",
      props: `{ value: 118, max: 200, hue: 219, size: "contract", style: { width: 560 }, zones: [{ to: 190, variant: "hatched" }, { to: 166 }], marks: [{ value: 160, label: "160 h", caption: "heads-up", align: "end", threshold: true }, { value: 166, label: "166 h", caption: "the low", align: "start" }, { value: 200, label: "200 h", caption: "ceiling", align: "end", variant: "limit" }], children: [React.createElement("strong", { key: "s" }, "118 h"), " used of 200 h"] }`,
    },
  },
  // VI-813: a paragraph with bold, italic, a link and en dashes, then a list with a mailto link.
  "rich-text": {
    default: {
      export: "RichText",
      props: `{ dashes: true, text: "Doors open at *6 PM* \u2013 bring _your_ ticket and read the [guide](https://example.com).\\nGates close at 11 PM.\\n\\n- Parking opens Fri \u2013 Sun\\n- Questions? Write to [the crew](mailto:help@example.com)" }`,
    },
    elements: {
      export: "RichText",
      props: `{ elements: true, text: "Plain elements for a host that styles them: *bold*, _italic_ and a [link](https://example.com).\\n\\n- one\\n- two" }`,
    },
  },
  // VI-713: labelled steps, one in every state, at both sizes.
  "segmented-progress": {
    default: { export: "SegmentedProgress", props: `{ total: 6, value: 2, current: 2, "aria-label": "Step 3 of 6", style: { width: 360 } }` },
    steps: {
      export: "SegmentedProgress",
      props: `{ style: { width: 360 }, steps: [{ label: "Your Info", state: "done" }, { label: "Bank Details", state: "current" }, { label: "W-9", state: "pending" }, { label: "Paid", state: "failed" }] }`,
    },
    "steps-md": {
      export: "SegmentedProgress",
      props: `{ size: "md", style: { width: 360 }, steps: [{ label: "Your Info", state: "done" }, { label: "Bank Details", state: "current" }, { label: "W-9", state: "pending" }, { label: "Paid", state: "failed" }] }`,
    },
    // VI-809: sections sized 2:1:3, the finished one a button, the current one a quarter filled, labels revealed.
    sections: {
      export: "SegmentedProgress",
      props: `{ style: { width: 360 }, revealLabels: true, steps: [{ label: "About You", state: "done", weight: 2, onSelect: () => {} }, { label: "Tickets", state: "current", weight: 1, fill: 0.25 }, { label: "Travel", state: "pending", weight: 3 }] }`,
    },
  },
  // Form controls (VI-655). Each has a resting fixture plus the states that
  // redraw the edge (invalid, checked, selected), so `visor render` can prove
  // the edge tokens leave a default theme unchanged.
  input: {
    default: { export: "Input", interactiveTarget: "input", props: `{ placeholder: "Email address" }` },
    invalid: { export: "Input", interactiveTarget: "input", props: `{ defaultValue: "not-an-email", "aria-invalid": true }` },
    // VI-662: fixed text inside the well, beside the value.
    suffix: { export: "Input", interactiveTarget: "input", props: `{ "aria-label": "Address", defaultValue: "lowtide", suffix: ".epk.pro" }` },
    prefix: { export: "Input", interactiveTarget: "input", props: `{ "aria-label": "Amount", inputMode: "decimal", defaultValue: "1,250.00", prefix: "\u20ac" }` },
    // Descenders and accents: a native input must never clip them (text-box trim does).
    descenders: { export: "Input", interactiveTarget: "input", props: `{ "aria-label": "Amount", defaultValue: "Typography jpq \u00c9\u00c5\u00d1", prefix: "\u20ac", suffix: "jpy" }` },
    both: { export: "Input", interactiveTarget: "input", props: `{ "aria-label": "Rate", inputMode: "decimal", defaultValue: "85", prefix: "$", suffix: "/ hr" }` },
  },
  // VI-671: a rule, a word and a rule.
  separator: {
    default: { export: "Separator", props: `{ style: { width: 360 } }` },
    labelled: { export: "Separator", props: `{ label: "or", style: { width: 360 } }` },
  },
  "number-input": {
    default: { export: "NumberInput", interactiveTarget: "input", props: `{ "aria-label": "Quantity", defaultValue: 4, min: 0, max: 99 }` },
    prefix: { export: "NumberInput", interactiveTarget: "input", props: `{ "aria-label": "Fee", defaultValue: 150, prefix: "$" }` },
    descenders: { export: "NumberInput", interactiveTarget: "input", props: `{ "aria-label": "Fee", defaultValue: 1299, prefix: "\u20ac", suffix: "jpy" }` },
    suffix: { export: "NumberInput", interactiveTarget: "input", props: `{ "aria-label": "Hours", defaultValue: 2, suffix: "h" }` },
  },
  // VI-654: the calendar renders open on the month of `value` (November), not the
  // device's month; `align-end` shows the popover right-aligned to the trigger.
  "date-picker": {
    default: { export: "DatePicker", interactiveTarget: "button", props: `{ value: new Date(2026, 10, 14), defaultOpen: true }` },
    "align-end": { export: "DatePicker", interactiveTarget: "button", props: `{ value: new Date(2026, 10, 14), defaultOpen: true, align: "end", className: "w-full" }` },
  },
  // VI-670: invalid keeps the digits; trailing holds a working indicator or Resend.
  "otp-input": {
    default: { export: "OTPInput", interactiveTarget: "input", props: `{ value: "428" }` },
    invalid: { export: "OTPInput", interactiveTarget: "input", props: `{ value: "428519", invalid: true, errorMessage: "That code didn't work. Check it and try again." }` },
    trailing: { export: "OTPInput", interactiveTarget: "input", props: `{ value: "428519", trailing: React.createElement("button", { type: "button" }, "Resend") }` },
  },
  // VI-811: sized in place (the root is absolute, inset 0, and the harness gives it no
  // positioned frame). The solid kind draws at once; the photo fades in once it loads.
  "photo-backdrop": {
    default: {
      export: "PhotoBackdrop",
      props: `({
        style: { position: "relative", width: 640, height: 400 },
        backgrounds: { night: { kind: "solid", color: "#1e3a8a" } },
        current: "night",
      })`,
    },
    photo: {
      export: "PhotoBackdrop",
      props: `({
        style: { position: "relative", width: 640, height: 400 },
        backgrounds: {
          dusk: {
            kind: "photo",
            focal: [0.7, 0.3],
            src: "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f59e0b'/><stop offset='1' stop-color='#1e3a8a'/></linearGradient></defs><rect width='1200' height='800' fill='url(#g)'/><circle cx='880' cy='220' r='150' fill='#fde68a'/></svg>"),
          },
        },
        current: "dusk",
      })`,
    },
  },
  // VI-812: every state of the tile. Filled states use a gradient stand-in photo
  // (the public repo ships no photos); file mode draws a plain document glyph.
  "photo-drop": (() => {
    const photo = `"data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='440' height='440'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fbbf24'/><stop offset='1' stop-color='#7c2d12'/></linearGradient></defs><rect width='440' height='440' fill='url(#g)'/><circle cx='220' cy='170' r='80' fill='#fde68a'/><rect x='90' y='280' width='260' height='200' rx='120' fill='#fde68a'/></svg>")`
    const icon = `React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }, React.createElement("path", { d: "M6 3h8l4 4v14H6z M14 3v4h4" }))`
    const file = (rest: string) => `{ id: "doc", src: "insurance.pdf", file: { icon: ${icon}, accept: "application/pdf", onFile: function () {}, onClear: function () {} }${rest} }`
    const tile = (rest: string) => ({ export: "PhotoDrop", interactiveTarget: "input", props: `{ id: "photo", alt: "Your photo"${rest} }` })
    return {
      default: tile(`, src: ""`),
      filled: tile(`, src: ${photo}`),
      uploading: tile(`, src: ${photo}, progress: 0.4`),
      "uploading-indeterminate": tile(`, src: ${photo}, progress: "indeterminate"`),
      failed: tile(`, src: ${photo}, failed: true, onRetry: function () {}`),
      invalid: tile(`, src: "", invalid: true`),
      locked: tile(`, src: ${photo}, locked: true, lockedReason: "Check-in has started."`),
      readonly: tile(`, src: ${photo}, readOnly: true`),
      file: { export: "PhotoDrop", interactiveTarget: "input", props: `{ id: "doc", src: "", file: { icon: ${icon}, onFile: function () {}, onClear: function () {} } }` },
      "file-filled": { export: "PhotoDrop", interactiveTarget: "input", props: file("") },
      "file-uploading": { export: "PhotoDrop", interactiveTarget: "input", props: file(`, progress: 0.65`) },
      small: tile(`, src: ${photo}, size: 96`),
    }
  })(),
  // VI-793: ten gradient stand-in photos, one chosen, loaded, in a 600px frame
  // (Backstage's menu width) so the five-column grid renders at its real size.
  "photo-picker": {
    default: {
      export: "PhotoPicker",
      interactiveTarget: "button",
      props: `(function () {
        var stops = [["#f59e0b", "#7c2d12"], ["#38bdf8", "#1e3a8a"], ["#a3e635", "#14532d"], ["#f472b6", "#4c1d95"], ["#e5e7eb", "#4b5563"], ["#fb923c", "#450a0a"], ["#6ee7b7", "#064e3b"], ["#818cf8", "#0f172a"], ["#fde68a", "#92400e"], ["#5eead4", "#134e4a"]];
        return {
          "aria-label": "Pick Your Background",
          value: "p2",
          play: false,
          style: { width: 600 },
          photos: stops.map(function (s, i) {
            var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='360'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + s[0] + "'/><stop offset='1' stop-color='" + s[1] + "'/></linearGradient></defs><rect width='480' height='360' fill='url(#g)'/></svg>";
            return { key: "p" + i, thumb: "data:image/svg+xml;utf8," + encodeURIComponent(svg) };
          }),
        };
      })()`,
    },
    // VI-816: the same grid under the glass switch, over a photograph. The grid draws no
    // surface of its own, so only the rings show against the photo.
    glass: { export: "PhotoPicker", interactiveTarget: "button", props: `(${GLASS_SCOPE}, { "aria-label": "Pick Your Background", value: "p1", play: false, style: { width: 600 }, photos: [0, 1, 2, 3, 4].map(function (i) { return { key: "p" + i, thumb: "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='480' height='360'><rect width='480' height='360' fill='#" + ["7c2d12", "1e3a8a", "14532d", "4c1d95", "4b5563"][i] + "'/></svg>") }; }) })` },
  },
  // VI-672: `default` is the grid on its own ground; `on-image` draws it over a busy
  // synthetic photograph (turbulence, one light half and one dark half) so each
  // target's scrim ring is checked against both. The picker is its own frame here:
  // `position: relative` and a size stand in for the positioned photo frame.
  "position-picker": {
    default: { export: "PositionPicker", interactiveTarget: "[role=\"radio\"]", props: `{ "aria-label": "Focal point", defaultValue: { y: "center", x: "center" } }` },
    "on-image": {
      export: "PositionPicker",
      interactiveTarget: "[role=\"radio\"]",
      props: `(function () {
        var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.06' numOctaves='4' seed='7'/><feColorMatrix values='1.4 0 0 0 0.05 0 1.2 0 0 0.05 0 0 1.1 0 0.05 0 0 0 1 0'/></filter><rect width='480' height='300' fill='#d9c8a6'/><rect width='480' height='300' filter='url(#n)'/><rect x='0' y='0' width='240' height='300' fill='#f4efe4' opacity='0.55'/><rect x='240' y='0' width='240' height='300' fill='#0b0b14' opacity='0.6'/></svg>";
        return {
          variant: "on-image",
          "aria-label": "Focal point",
          defaultValue: { y: "top", x: "right" },
          style: { position: "relative", inset: "auto", width: 480, height: 300, backgroundImage: "url('data:image/svg+xml;utf8," + encodeURIComponent(svg).replace(/'/g, "%27") + "')", backgroundSize: "cover" },
        };
      })()`,
    },
    thumbnail: { export: "PositionPicker", interactiveTarget: "[role=\"radio\"]", props: `{ variant: "on-image", "aria-label": "Focal point", defaultValue: { y: "bottom", x: "left" }, style: { position: "relative", inset: "auto", width: 40, height: 28, background: "#667" } }` },
  },
  // VI-793: one fixture per tone, so both resting icons (sun on dark, moon on light) render.
  "theme-toggle": {
    default: { export: "ThemeToggle", interactiveTarget: "button", props: `{ value: "light" }` },
    dark: { export: "ThemeToggle", interactiveTarget: "button", props: `{ value: "dark" }` },
    // VI-816: under the glass switch over a photograph, the toggle takes the glass layer's control values.
    glass: { export: "ThemeToggle", interactiveTarget: "button", props: `(${GLASS_SCOPE}, { value: "dark" })` },
  },
  // VI-624: `default` is the closed field; the popover fixtures render open so the
  // two-column (24-hour) and three-column (12-hour) anatomy can be inspected.
  "time-picker": {
    default: { export: "TimePicker", interactiveTarget: "input", props: `{ "aria-label": "Doors open", hourCycle: 12, minuteStep: 15, defaultValue: "16:00" }` },
    "popover-24h": { export: "TimePicker", interactiveTarget: "input", props: `{ "aria-label": "Set start", hourCycle: 24, minuteStep: 15, defaultValue: "16:15", open: true }` },
    "popover-12h": { export: "TimePicker", interactiveTarget: "input", props: `{ "aria-label": "Doors open", hourCycle: 12, minuteStep: 15, defaultValue: "16:15", open: true }` },
    invalid: { export: "TimePicker", interactiveTarget: "input", props: `{ "aria-label": "Doors open", hourCycle: 12, defaultValue: "16:00", "aria-invalid": true }` },
  },
  textarea: {
    default: { export: "Textarea", interactiveTarget: "textarea", props: `{ placeholder: "Tell us more" }` },
    invalid: { export: "Textarea", interactiveTarget: "textarea", props: `{ defaultValue: "Too short", "aria-invalid": true }` },
  },
  select: {
    default: {
      export: "Select",
      interactiveTarget: "button",
      props: `{ children: React.createElement(__mod.SelectTrigger, null, React.createElement(__mod.SelectValue, { placeholder: "Pick a plan" })) }`,
    },
    invalid: {
      export: "Select",
      interactiveTarget: "button",
      props: `{ children: React.createElement(__mod.SelectTrigger, { "aria-invalid": true }, React.createElement(__mod.SelectValue, { placeholder: "Pick a plan" })) }`,
    },
    borderless: {
      export: "Select",
      interactiveTarget: "button",
      props: `{ children: React.createElement(__mod.SelectTrigger, { variant: "borderless" }, React.createElement(__mod.SelectValue, { placeholder: "Pick a plan" })) }`,
    },
    // VI-692: forced open so the portaled listbox is in the shot.
    open: {
      export: "Select",
      props: `{ open: true, defaultValue: "pro", children: [React.createElement(__mod.SelectTrigger, { key: "t" }, React.createElement(__mod.SelectValue, { placeholder: "Pick a plan" })), React.createElement(__mod.SelectContent, { key: "c" }, [React.createElement(__mod.SelectItem, { key: "a", value: "free" }, "Free"), React.createElement(__mod.SelectItem, { key: "b", value: "pro" }, "Pro"), React.createElement(__mod.SelectItem, { key: "d", value: "team" }, "Team")])] }`,
    },
  },
  // VI-692: forced open so the portaled tip is in the shot.
  tooltip: {
    default: { export: "TooltipProvider", props: `{ children: React.createElement(__mod.Tooltip, { open: true }, [React.createElement(__mod.TooltipTrigger, { key: "t", asChild: true }, React.createElement("button", { type: "button" }, "Hover me")), React.createElement(__mod.TooltipContent, { key: "c" }, "Tooltip on the theme")]) }` },
  },
  // VI-683: an icon rail under an app bar (position="contained"), collapsed to
  // icons. Render with `--width 1024 --state focus` to open the first item's
  // tooltip (the sidebar is mobile at or below 768px, and mobile never shows
  // it); the second item wears the unread dot.
  sidebar: {
    default: {
      export: "SidebarProvider",
      interactiveTarget: '[data-sidebar="menu-button"]',
      props: `(function () {
        var h = React.createElement;
        var glyph = function (d) {
          return h("svg", { viewBox: "0 0 256 256", width: 20, height: 20, fill: "currentColor", "aria-hidden": true }, h("path", { d: d }));
        };
        var items = [
          ["Edit EPK", "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63Z"],
          ["Inbox, 3 unread", "M32,136v56a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V136l-32-72a16,16,0,0,0-14.6-9.5H78.6A16,16,0,0,0,64,64Z", true],
          ["Calendar", "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Z"],
        ];
        return {
          defaultOpen: false,
          style: { flexDirection: "column", minHeight: 360, width: 420 },
          children: [
            h("div", { key: "bar", style: { height: 48, display: "flex", alignItems: "center", padding: "0 16px", background: "var(--surface-card)", color: "var(--text-primary)", fontSize: 14 } }, "App bar"),
            h("div", { key: "body", style: { display: "flex", flex: 1 } }, [
              h(__mod.Sidebar, { key: "rail", collapsible: "icon", position: "contained" },
                h(__mod.SidebarMenu, null, items.map(function (it) {
                  return h(__mod.SidebarMenuItem, { key: it[0] }, [
                    h(__mod.SidebarMenuButton, { key: "b", asChild: true, tooltip: it[0] }, h("a", { href: "#" }, glyph(it[1]))),
                    it[2] ? h(__mod.SidebarMenuBadge, { key: "d", "aria-hidden": true, style: { top: 4, right: 4, minWidth: 8, height: 8, padding: 0, borderRadius: "50%", background: "var(--text-primary)" } }) : null,
                  ]);
                }))
              ),
              h(__mod.SidebarInset, { key: "main" }, h("div", { style: { padding: 16, fontSize: 14 } }, "Page content")),
            ]),
          ],
        };
      })()`,
    },
  },
  checkbox: {
    default: { export: "Checkbox", interactiveTarget: "button", props: `{ "aria-label": "Accept" }` },
    checked: { export: "Checkbox", interactiveTarget: "button", props: `{ "aria-label": "Accept", defaultChecked: true }` },
    invalid: { export: "Checkbox", interactiveTarget: "button", props: `{ "aria-label": "Accept", "aria-invalid": true }` },
  },
  // VI-668: the card variant — icon, title, line; the third level is drawn disabled.
  "radio-group": {
    default: {
      export: "RadioGroup",
      interactiveTarget: "[role=\"radio\"]",
      props: `(function () {
        var h = React.createElement;
        return {
          "aria-label": "Size",
          defaultValue: "medium",
          style: { width: 320 },
          children: ["small", "medium", "large"].map(function (v) {
            return h(__mod.RadioGroupItem, { key: v, value: v, "aria-label": v });
          }),
        };
      })()`,
    },
    card: {
      export: "RadioGroup",
      interactiveTarget: "[role=\"radio\"]",
      props: `(function () {
        var h = React.createElement;
        var icon = function (shapes) {
          return h("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor" }, shapes);
        };
        var levels = [
          ["just-you", "Just You", "Only you can see this booking.", icon([h("circle", { key: 1, cx: 12, cy: 8, r: 4 }), h("path", { key: 2, d: "M4 21a8 8 0 0 1 16 0Z" })])],
          ["team", "Your Team", "Everyone on your team can see it.", icon([h("circle", { key: 1, cx: 8, cy: 9, r: 3.5 }), h("circle", { key: 2, cx: 16, cy: 9, r: 3.5 }), h("path", { key: 3, d: "M1 20a7 7 0 0 1 14 0ZM9 20a7 7 0 0 1 14 0Z" })])],
          ["public", "Public", "Verified bookers only for now.", icon([h("path", { key: 1, d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3a7 7 0 0 1 0 14 7 7 0 0 1 0-14Z", fillRule: "evenodd" })])],
        ];
        return {
          variant: "card",
          "aria-label": "Visibility",
          defaultValue: "team",
          style: { width: 360 },
          children: levels.map(function (l, i) {
            return h(__mod.RadioGroupItem, {
              key: l[0], value: l[0], icon: l[3], title: l[1], description: l[2],
              disabled: i === 2, "aria-describedby": i === 2 ? "radio-reason" : undefined,
            });
          }).concat([h("p", { key: "r", id: "radio-reason", style: { margin: 0, fontSize: 12 } }, "Public needs a verified booking.")]),
        };
      })()`,
    },
    // VI-840: four ordered levels as tiles, the third disabled.
    stepped: {
      export: "RadioGroup",
      interactiveTarget: "[role=\"radio\"]",
      props: `(function () {
        var h = React.createElement;
        var icon = function (d) { return h("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor" }, h("path", { d: d })); };
        var levels = [
          ["you", "Just You", "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM4 21a8 8 0 0 1 16 0Z"],
          ["team", "Your Team", "M8 6a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm8 0a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM1 20a7 7 0 0 1 14 0Zm8 0a7 7 0 0 1 14 0Z"],
          ["bookers", "Verified Bookers", "M12 2l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4Z"],
          ["public", "Public", "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3a7 7 0 0 1 0 14 7 7 0 0 1 0-14Z"],
        ];
        return {
          variant: "stepped",
          "aria-label": "Who can see",
          defaultValue: "team",
          style: { width: 400 },
          children: levels.map(function (l, i) {
            return h(__mod.RadioGroupItem, { key: l[0], value: l[0], icon: icon(l[2]), title: l[1], disabled: i === 2 });
          }),
        };
      })()`,
    },
  },
  switch: {
    default: { export: "Switch", interactiveTarget: "button", props: `{ "aria-label": "Notifications" }` },
    checked: { export: "Switch", interactiveTarget: "button", props: `{ "aria-label": "Notifications", defaultChecked: true }` },
    invalid: { export: "Switch", interactiveTarget: "button", props: `{ "aria-label": "Notifications", "aria-invalid": true }` },
    sm: { export: "Switch", interactiveTarget: "button", props: `{ "aria-label": "Notifications", size: "sm" }` },
    "sm-checked": {
      export: "Switch",
      interactiveTarget: "button",
      props: `{ "aria-label": "Notifications", size: "sm", defaultChecked: true }`,
    },
  },
  // VI-658: rest draws no edge; editing draws the shared control edge.
  // `heading` renders at the 21px display size the editor's titles use.
  "inline-edit": {
    default: {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ label: "Rider title", value: "Technical rider", defaultValue: "Rider", onCommit: function () {} }`,
    },
    "default-value": {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ label: "Rider title", value: "", defaultValue: "Rider", onCommit: function () {} }`,
    },
    editing: {
      export: "InlineEdit",
      interactiveTarget: "input",
      props: `{ label: "Rider title", value: "Technical rider", defaultValue: "Rider", onCommit: function () {}, defaultEditing: true }`,
    },
    heading: {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ as: "h2", style: { margin: 0, fontSize: "21px", lineHeight: 1.25, fontWeight: 600 }, label: "Section title", value: "Track record", defaultValue: "Untitled section", onCommit: function () {} }`,
    },
    "heading-editing": {
      export: "InlineEdit",
      interactiveTarget: "input",
      props: `{ as: "h2", style: { margin: 0, fontSize: "21px", lineHeight: 1.25, fontWeight: 600 }, label: "Section title", value: "Track record", defaultValue: "Untitled section", onCommit: function () {}, defaultEditing: true }`,
    },
    // VI-677: pencil={false}. The text is the button, so hover/focus drive it.
    "no-pencil": {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ label: "Rider title", value: "Technical rider", defaultValue: "Rider", onCommit: function () {}, pencil: false }`,
    },
    "no-pencil-default-value": {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ label: "Rider title", value: "", defaultValue: "Rider", onCommit: function () {}, pencil: false }`,
    },
    // Descenders and accents must survive the cap-band trim.
    "no-pencil-glyphs": {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ label: "Rider title", value: "Typography jpq \u00C9\u00C5\u00D1", defaultValue: "Rider", onCommit: function () {}, pencil: false }`,
    },
    "no-pencil-heading": {
      export: "InlineEdit",
      interactiveTarget: "button",
      props: `{ as: "h2", style: { margin: 0, fontSize: "21px", lineHeight: 1.25, fontWeight: 600 }, label: "Section title", value: "Track record", defaultValue: "Untitled section", onCommit: function () {}, pencil: false }`,
    },
  },
  // VI-657/VI-665: the autosave readout in each state, Unsaved as a dot too. It draws no edge in any of them.
  "save-status": {
    default: { export: "SaveStatus", props: `{ status: "saved" }` },
    saving: { export: "SaveStatus", props: `{ status: "saving" }` },
    syncing: { export: "SaveStatus", props: `{ status: "syncing" }` },
    unsaved: { export: "SaveStatus", props: `{ status: "unsaved" }` },
    "unsaved-dot": { export: "SaveStatus", props: `{ status: "unsaved", unsavedAs: "dot" }` },
    refused: { export: "SaveStatus", props: `{ status: "refused" }` },
    "refused-retry": { export: "SaveStatus", interactiveTarget: "button", props: `{ status: "refused", onRetry: function () {} }` },
    dot: { export: "SaveStatus", props: `{ status: "saved", dot: true }` },
    "dot-unsaved": { export: "SaveStatus", props: `{ status: "unsaved", dot: true }` },
  },
  // VI-673: the phone foot bar. `fixed: false` lays it in the render frame instead of pinning it.
  "bottom-nav": {
    default: {
      export: "BottomNav",
      interactiveTarget: "a",
      props: `{ "aria-label": "Workspace", fixed: false, items: [{ label: "Edit", icon: ${NAV_ICONS[0]}, href: "#edit", active: true }, { label: "Inbox", icon: ${NAV_ICONS[1]}, href: "#inbox", mark: 3 }, { label: "Calendar", icon: ${NAV_ICONS[2]}, href: "#calendar" }, { label: "Invoices", icon: ${NAV_ICONS[3]}, href: "#invoices" }, { label: "Analytics", icon: ${NAV_ICONS[4]}, href: "#analytics" }, { label: "Team", icon: ${NAV_ICONS[6]}, href: "#team", group: "admin" }, { label: "Settings", icon: ${NAV_ICONS[5]}, href: "#settings", group: "admin" }] }`,
    },
    labelled: {
      export: "BottomNav",
      props: `{ "aria-label": "Workspace", fixed: false, showLabels: true, items: [{ label: "Home", icon: ${NAV_ICONS[5]}, href: "#home", active: true }, { label: "Inbox", icon: ${NAV_ICONS[1]}, href: "#inbox", mark: true }, { label: "Settings", icon: ${NAV_ICONS[5]}, href: "#settings" }] }`,
    },
  },
  // VI-864: the option cards row. Wide frame so three cards sit side by side.
  "option-cards": {
    default: {
      export: "OptionCards",
      interactiveTarget: "[data-slot=option-cards-card]",
      props: `{ "aria-label": "Hosting", defaultValue: 0, style: { width: 900 }, options: [{ label: "Keep Vercel", detail: "Deploy the docs site the way it ships today.", pros: ["No setup", "Preview links on every PR"], cons: ["Per-seat cost"], recommended: true }, { label: "Self-Host", detail: "Run the docs on our own box.", pros: ["No monthly bill"], cons: ["We run upgrades", "No previews"] }, { label: "Static Export", detail: "Ship plain files to a bucket.", pros: ["Cheapest"], cons: ["No server routes"] }] }`,
    },
    stacked: {
      export: "OptionCards",
      props: `{ "aria-label": "Hosting", defaultValue: 1, style: { width: 420 }, options: [{ label: "Keep Vercel", detail: "As today.", pros: ["No setup"], cons: ["Per-seat cost"], recommended: true }, { label: "Self-Host", detail: "Our own box.", pros: ["No bill"], cons: ["We run upgrades"] }] }`,
    },
  },
  // VI-615: the single-select pill group. `fullwidth` fills the render frame.
  "segmented-control": {
    default: {
      export: "SegmentedControl",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `{ "aria-label": "Payment status", defaultValue: "paid", options: [{ value: "unpaid", label: "Unpaid" }, { value: "paid", label: "Paid" }, { value: "any", label: "Any" }] }`,
    },
    fullwidth: {
      export: "SegmentedControl",
      props: `{ "aria-label": "Artist scope", fullWidth: true, defaultValue: "active", options: [{ value: "active", label: "Active" }, { value: "archived", label: "Archived" }, { value: "dnb", label: "Do-not-book" }] }`,
    },
    "disabled-option": {
      export: "SegmentedControl",
      props: `{ "aria-label": "View", defaultValue: "day", options: [{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month", disabled: true }] }`,
    },
  },
  // VI-690: the single-select toggle group in both variants; `--state focus` drives the first item.
  "toggle-group": {
    default: {
      export: "ToggleGroup",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `(function () {
        var h = React.createElement;
        return { type: "single", "aria-label": "Text alignment", defaultValue: "center", children: [
          h(__mod.ToggleGroupItem, { key: "l", value: "left" }, "Left"),
          h(__mod.ToggleGroupItem, { key: "c", value: "center" }, "Center"),
          h(__mod.ToggleGroupItem, { key: "r", value: "right" }, "Right"),
        ] };
      })()`,
    },
    outline: {
      export: "ToggleGroup",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `(function () {
        var h = React.createElement;
        return { type: "single", variant: "outline", "aria-label": "View", defaultValue: "week", children: [
          h(__mod.ToggleGroupItem, { key: "d", value: "day" }, "Day"),
          h(__mod.ToggleGroupItem, { key: "w", value: "week" }, "Week"),
          h(__mod.ToggleGroupItem, { key: "m", value: "month" }, "Month"),
        ] };
      })()`,
    },
    // VI-709: the compact size the `toggle-group` xs keys drive.
    compact: {
      export: "ToggleGroup",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `(function () {
        var h = React.createElement;
        return { type: "single", variant: "outline", size: "xs", "aria-label": "Applies to", defaultValue: "gig", children: [
          h(__mod.ToggleGroupItem, { key: "g", value: "gig" }, "This Booking"),
          h(__mod.ToggleGroupItem, { key: "t", value: "trip" }, "Whole Trip"),
        ] };
      })()`,
    },
    // VI-787: the option variant's tap-to-pick rows, multiple so the check shows.
    option: {
      export: "ToggleGroup",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `(function () {
        var h = React.createElement;
        return { type: "multiple", variant: "option", "aria-label": "Dietary needs", defaultValue: ["vegan"], style: { width: "22rem" }, children: [
          h(__mod.ToggleGroupItem, { key: "v", value: "vegetarian" }, "Vegetarian"),
          h(__mod.ToggleGroupItem, { key: "g", value: "vegan" }, "Vegan"),
          h(__mod.ToggleGroupItem, { key: "f", value: "gluten-free" }, "Gluten Free"),
        ] };
      })()`,
    },
    // VI-806: one answer with descriptions and the round mark.
    "option-mark": {
      export: "ToggleGroup",
      interactiveTarget: "[data-slot=toggle-group-item]",
      props: `(function () {
        var h = React.createElement;
        return { type: "single", variant: "option", mark: true, "aria-label": "Ticket", defaultValue: "weekend", style: { width: "22rem" }, children: [
          h(__mod.ToggleGroupItem, { key: "w", value: "weekend", description: "Friday to Sunday, every stage" }, "Weekend Pass"),
          h(__mod.ToggleGroupItem, { key: "d", value: "day", description: "One day, pick it at the gate" }, "Day Ticket"),
        ] };
      })()`,
    },
  },
  "tag-input": {
    default: {
      export: "TagInput",
      interactiveTarget: "input",
      props: `{ defaultValue: ["design", "tokens"], placeholder: "Add a tag" }`,
    },
    slot: {
      export: "TagInput",
      interactiveTarget: "input",
      props: `{ defaultValue: ["design", "tokens"], placeholder: "Add a tag", entryAs: "slot" }`,
    },
    invalid: {
      export: "TagInput",
      interactiveTarget: "input",
      props: `{ defaultValue: ["design"], "aria-invalid": true }`,
    },
  },
  chip: {
    default: { export: "Chip", props: `{ label: "Default" }` },
    outlined: { export: "Chip", props: `{ variant: "outlined", label: "Outlined" }` },
    choice: { export: "ChoiceChip", interactiveTarget: "button", props: `{ label: "Choice" }` },
    selected: { export: "ChoiceChip", interactiveTarget: "button", props: `{ label: "Selected", selected: true }` },
  },
  "file-upload": {
    default: { export: "FileUpload", interactiveTarget: "[tabindex=\"0\"]", props: `{}` },
  },
  // VI-698: the edged Alert, then `appearance="soft"` in each tone. `soft` is
  // Blacklight's door refusal; `soft-actions` is Animal's merge-dialog block.
  alert: {
    default: {
      export: "Alert",
      props: `{ variant: "destructive", style: { width: 420 }, children: [React.createElement(__mod.AlertTitle, { key: "t" }, "Error"), React.createElement(__mod.AlertDescription, { key: "d" }, "Your session has expired. Please log in again.")] }`,
    },
    soft: {
      export: "Alert",
      props: `{ appearance: "soft", variant: "destructive", style: { width: 420 }, children: React.createElement(__mod.AlertDescription, null, React.createElement(__mod.AlertLead, null, "That email isn't on the list."), " Ask your host for an invite, or try another address.") }`,
    },
    "soft-warning": {
      export: "Alert",
      props: `{ appearance: "soft", variant: "warning", style: { width: 420 }, children: React.createElement(__mod.AlertDescription, null, React.createElement(__mod.AlertLead, null, "Unsaved changes."), " Leave now and they are lost.") }`,
    },
    "soft-success": {
      export: "Alert",
      props: `{ appearance: "soft", variant: "success", style: { width: 420 }, children: React.createElement(__mod.AlertDescription, null, "Check your inbox for a sign-in code.") }`,
    },
    "soft-note": {
      export: "Alert",
      props: `{ appearance: "soft", style: { width: 420 }, children: React.createElement(__mod.AlertDescription, null, "Only the venue owner can change payout details.") }`,
    },
    "soft-actions": {
      export: "Alert",
      with: ["button"],
      props: `{ appearance: "soft", variant: "destructive", style: { width: 420 }, children: [React.createElement(__mod.AlertDescription, { key: "d" }, React.createElement(__mod.AlertLead, null, "This can't be undone."), " The two profiles merge into one, and their bookings, payouts and notes move with it."), React.createElement(__mod.AlertActions, { key: "a" }, [React.createElement(__with["button"].Button, { key: "c", type: "button", variant: "ghost", size: "sm" }, "Cancel"), React.createElement(__with["button"].Button, { key: "m", type: "button", variant: "destructive", size: "sm" }, "Merge profiles")])] }`,
    },
    // The same block with its text in a paragraph, as MDX wraps multi-line
    // children: the paragraph's margins must not push the text off the icon.
    "soft-paragraph": {
      export: "Alert",
      props: `{ appearance: "soft", variant: "warning", style: { width: 420 }, children: React.createElement(__mod.AlertDescription, null, React.createElement("p", null, React.createElement(__mod.AlertLead, null, "Unsaved changes."), " Leave now and they are lost.")) }`,
    },
  },
  "empty-state": {
    default: {
      export: "EmptyState",
      props: `{ heading: "No projects yet", description: "Create a project to get started." }`,
    },
    error: {
      export: "EmptyState",
      props: `{ intent: "error", tone: "subtle", icon: ${ICON_X}, heading: "Could not load the inbox", description: "The request timed out. Check your connection and try again." }`,
    },
  },
  // VI-666: ActionRow. Every row is captioned (title = state, line = what it
  // reads); `edges-off` binds both switches on the list: the resting edge and
  // the hairline go, the selected state edge and focus stay. `--state hover|focus` drives the
  // first row.
  "action-row": {
    default: {
      export: "ActionRowList",
      props: `(function () {
        var h = React.createElement;
        var row = function (key, props) {
          return h(__mod.ActionRow, Object.assign({ key: key, leading: ${ICON_X}, trailing: h("span", null, "Value") }, props), props.title);
        };
        return { "aria-label": "States", style: { maxWidth: "420px" }, children: [
          row("rest", { title: "Rest", line: "no fill, 44px floor" }),
          row("selected", { title: "Selected", line: "lifted fill + inset edge", selected: true }),
          row("open", { title: "Open", line: "open fill, aria-expanded", open: true }),
          row("disabled", { title: "Disabled", line: "disabled opacity", disabled: true }),
          h(__mod.ActionRow, { key: "bare", trailing: h("span", null, "Review") }, "Title only, trailing value"),
          h(__mod.ActionRow, { key: "long", leading: ${ICON_X}, line: "A second line that is long enough that it has to wrap onto another line", trailing: h("span", null, "3 suggested") }, "A title long enough that it wraps to a second line at this width"),
          h(__mod.ActionRow, { key: "glyphs", leading: ${ICON_X}, line: "Descenders jpqgy and accents ÉÅÑ", trailing: h("span", null, "jpq ÉÅÑ") }, "Typography jpq ÉÅÑ"),
          h(__mod.ActionRow, { key: "link", asChild: true, leading: ${ICON_X}, trailing: h("span", null, "Open") }, h("a", { href: "#billing" }, "Row as a link (asChild)")),
        ] };
      })()`,
    },
    interactive: {
      export: "ActionRowList",
      props: `(function () {
        var h = React.createElement;
        return { "aria-label": "Interactive", style: { maxWidth: "420px" }, children: [
          h(__mod.ActionRow, { key: "a", leading: ${ICON_X}, line: "driven by --state", trailing: h("span", null, "Value") }, "First row"),
          h(__mod.ActionRow, { key: "b", leading: ${ICON_X}, line: "left at rest", trailing: h("span", null, "Value") }, "Second row"),
        ] };
      })()`,
    },
    "edges-off": {
      export: "ActionRowList",
      props: `(function () {
        var h = React.createElement;
        return { "aria-label": "Edges off", style: { maxWidth: "420px", "--control-edge-width": "0", "--hairline-width": "0" }, children: [
          h(__mod.ActionRow, { key: "a", leading: ${ICON_X}, line: "edge kept, resting edge off", trailing: h("span", null, "Value"), selected: true }, "Selected"),
          h(__mod.ActionRow, { key: "b", leading: ${ICON_X}, line: "hairline off", trailing: h("span", null, "Value") }, "Rest"),
        ] };
      })()`,
    },
  },
  badge: {
    default: {
      export: "Badge",
      props: `{ children: "New" }`,
    },
    // One fixture per non-default variant (VI-661 reads each variant's ground and ink).
    ...Object.fromEntries(
      [
        "secondary", "outline", "destructive", "success", "warning", "info", "neutral",
        "filled-destructive", "filled-success", "filled-warning", "filled-info", "filled-neutral",
      ].map((variant) => [variant, { export: "Badge", props: `{ variant: "${variant}", children: "New" }` }]),
    ),
  },
}

export const VALID_MODES = new Set(["light", "dark"])
export const VALID_STATES = new Set(["default", "hover", "focus", "active"])

/** Build the clear install-prompt error for absent optional deps. */
export function missingDepsError(missing: string[]): {
  code: string
  message: string
  hint: string
} {
  const installArgs = missing.join(" ")
  const needsBrowsers = missing.includes("playwright")
  return {
    code: "OPTIONAL_DEP_MISSING",
    message: `\`visor render\` needs ${missing.join(" and ")}, which ${
      missing.length > 1 ? "are" : "is"
    } not installed.`,
    hint: `Install with: npm install -D ${installArgs}${
      needsBrowsers ? " && npx playwright install chromium" : ""
    }`,
  }
}

export function pascalCase(kebab: string): string {
  return kebab
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}

/** Resolve the first existing path from a candidate list. */
function firstExisting(candidates: string[]): string | null {
  for (const c of candidates) {
    if (existsSync(c)) return c
  }
  return null
}

/** Locate the component `.tsx` for `<name>` relative to `cwd`. */
export function resolveComponentFile(cwd: string, name: string): string | null {
  return firstExisting([
    resolve(cwd, "components", "ui", name, `${name}.tsx`),
    resolve(cwd, "components", "devtools", name, `${name}.tsx`),
    resolve(cwd, "components", "ui", name, "index.tsx"),
    resolve(cwd, "blocks", name, `${name}.tsx`),
  ])
}

/** Locate the emitted per-theme CSS for `<slug>` relative to `cwd`. */
export function resolveThemeCssFile(cwd: string, slug: string): string | null {
  return firstExisting([
    resolve(cwd, "packages", "docs", "app", `${slug}-theme.css`),
    resolve(cwd, "app", `${slug}-theme.css`),
    resolve(cwd, `${slug}-theme.css`),
  ])
}

/** Locate the emitted base tokens CSS relative to `cwd`. */
export function resolveTokensCssFile(cwd: string): string | null {
  return firstExisting([
    resolve(cwd, "packages", "tokens", "dist", "tokens.css"),
    resolve(cwd, "node_modules", "@loworbitstudio", "visor-core", "dist", "tokens.css"),
  ])
}

/**
 * Locate visor-core's element reset (VI-616) relative to `cwd`. Same lookup as
 * tokens.css: the workspace build first, then the installed package.
 */
export function resolveResetCssFile(cwd: string): string | null {
  return firstExisting([
    resolve(cwd, "packages", "tokens", "dist", "reset.css"),
    resolve(cwd, "node_modules", "@loworbitstudio", "visor-core", "dist", "reset.css"),
  ])
}

/**
 * Lazily load an optional dependency. Returns the module or `null` if it is not
 * installed. Mirrors the optional-dependency handling used for browser tooling
 * that must not bloat the published CLI (see fonts-add's env-guard pattern).
 */
async function loadOptional(moduleName: "playwright" | "esbuild"): Promise<unknown | null> {
  try {
    return await import(moduleName)
  } catch {
    return null
  }
}

/**
 * Settle helpers ported from the playbook's `scripts/fidelity/settle.mjs`
 * (font + animation settling). Ported inline — the CLI is npm-distributed and
 * cannot depend on the playbook checkout. `page` is typed loosely because the
 * CLI's tsconfig omits the DOM lib; browser-side bodies are passed as strings.
 */
const ANIMATION_DISABLE_CSS =
  "*, *::before, *::after { " +
  "animation-duration: 0s !important; animation-delay: 0s !important; " +
  "transition-duration: 0s !important; transition-delay: 0s !important; " +
  "caret-color: transparent !important; }"

async function settle(page: any, fontsTimeout = 5000): Promise<void> {
  await page.waitForLoadState("networkidle").catch(() => {})
  await page.addStyleTag({ content: ANIMATION_DISABLE_CSS })
  await page.evaluate(
    `new Promise(function (r) {` +
      `  var t = setTimeout(r, ${fontsTimeout});` +
      `  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { clearTimeout(t); r(); }); }` +
      `  else { clearTimeout(t); r(); }` +
      `})`
  )
}

/**
 * Compose the standalone HTML document.
 *
 * Cascade order matters (VI-511 footgun): visor-core's element reset first
 * (VI-682 — native controls inherit the theme font, as in a real app), then base tokens, then the real
 * per-theme CSS (which self-declares the `@layer` order and scopes per-mode by
 * ancestor — `.dark .<slug>-theme` vs `html:not(.dark) .<slug>-theme`), then the
 * component's esbuild-emitted CSS, then harness layout. The theme class lives on
 * `<body>` (VI-692), as in a real app (nextjs adapter `scopePrefix:
 * body.<slug>-theme`), so Radix portals — which mount on `<body>` — inherit the
 * theme. `<html>` stays OUTSIDE the theme scope and exposes the RAW tokens.css
 * value of any custom property — the base probe reads it to prove the themed
 * surface resolved to its mapped value, not the primitive. `#theme-scope` keeps
 * layout and the page ground only.
 */
export function buildHtml(opts: {
  resetCss: string
  tokensCss: string
  themeCss: string
  componentCss: string
  bundleJs: string
  themeClass: string
  mode: string
}): string {
  const htmlClass = opts.mode === "dark" ? "dark" : ""
  return `<!doctype html>
<html lang="en" class="${htmlClass}" style="color-scheme: ${opts.mode}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style data-visor="reset">
${opts.resetCss}
</style>
<style data-visor="tokens">
${opts.tokensCss}
</style>
<style data-visor="theme">
${opts.themeCss}
</style>
<style data-visor="component">
${opts.componentCss}
</style>
<style data-visor="harness">
html, body { margin: 0; padding: 0; }
body {
  color: var(--text-primary, #111827);
  /* Same token the nextjs adapter's origination binds to body (VI-616). */
  font-family: var(--font-body, var(--font-sans, system-ui, -apple-system, sans-serif));
}
#theme-scope {
  box-sizing: border-box;
  min-height: 100vh;
  padding: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-page, #ffffff);
}
#root { width: 100%; max-width: 420px; }
</style>
</head>
<body class="${opts.themeClass}">
<div id="theme-scope">
<div id="root"></div>
</div>
<script>
${opts.bundleJs}
</script>
</body>
</html>`
}

/** Generate the esbuild entry that mounts the real component with its fixture. */
export function buildEntrySource(
  componentFile: string,
  fixture: Fixture,
  exportName: string,
  withFiles: Record<string, string> = {}
): string {
  const withNames = Object.keys(withFiles)
  const withImports = withNames
    .map((name, i) => `import * as __with_${i} from ${JSON.stringify(withFiles[name])};\n`)
    .join("")
  const withMap = withNames.map((name, i) => `${JSON.stringify(name)}: __with_${i}`).join(", ")
  return `import * as React from "react";
import { createRoot } from "react-dom/client";
import * as __mod from ${JSON.stringify(componentFile)};
${withImports}var __with = { ${withMap} };

function __resolveComponent(mod, preferred) {
  if (preferred && mod[preferred]) return mod[preferred];
  if (mod.default) return mod.default;
  var isComp = function (v) {
    return typeof v === "function" || (v && typeof v === "object" && "$$typeof" in v);
  };
  for (var k in mod) { if (isComp(mod[k])) return mod[k]; }
  throw new Error("visor render: no React component export found");
}

var __Component = __resolveComponent(__mod, ${JSON.stringify(exportName)});
var __props = ${fixture.props};
createRoot(document.getElementById("root")).render(
  ${fixture.element ?? "React.createElement(__Component, __props)"}
);`
}

export async function renderCommand(
  component: string,
  cwd: string,
  options: RenderOptions
): Promise<void> {
  const json = options.json ?? false
  const mode = (options.mode ?? "light").toLowerCase()
  const state = (options.state ?? "default").toLowerCase()

  const fail = (code: string, message: string, extra?: Record<string, unknown>): never => {
    if (json) {
      console.log(JSON.stringify({ success: false, error: { code, message }, ...extra }, null, 2))
    } else {
      logger.error(message)
      if (extra?.hint) logger.item(String(extra.hint))
    }
    process.exit(1)
  }

  if (!VALID_MODES.has(mode)) {
    fail("BAD_MODE", `Invalid --mode "${mode}". Use "light" or "dark".`)
  }
  if (!VALID_STATES.has(state)) {
    fail("BAD_STATE", `Invalid --state "${state}". Use one of: ${[...VALID_STATES].join(", ")}.`)
  }

  // ── Resolve inputs ─────────────────────────────────────────────────────────
  const componentFile = resolveComponentFile(cwd, component)
  if (!componentFile) {
    fail(
      "COMPONENT_NOT_FOUND",
      `Component "${component}" not found under components/ui/ or blocks/. Expected components/ui/${component}/${component}.tsx or blocks/${component}/${component}.tsx.`
    )
  }

  const themeCssFile = resolveThemeCssFile(cwd, options.theme)
  if (!themeCssFile) {
    fail(
      "THEME_NOT_FOUND",
      `Theme "${options.theme}" not found. Expected packages/docs/app/${options.theme}-theme.css.`,
      { hint: "Run `visor theme sync` to (re)generate theme CSS, or check the slug." }
    )
  }

  const tokensCssFile = resolveTokensCssFile(cwd)
  if (!tokensCssFile) {
    fail(
      "TOKENS_NOT_FOUND",
      "Emitted tokens.css not found. Expected packages/tokens/dist/tokens.css.",
      { hint: "Run `npm run build -w packages/tokens` first." }
    )
  }

  const resetCssFile = resolveResetCssFile(cwd)
  if (!resetCssFile) {
    fail(
      "RESET_NOT_FOUND",
      "visor-core reset.css not found. Expected packages/tokens/dist/reset.css.",
      { hint: "Run `npm run build -w packages/tokens` first." }
    )
  }

  const fixtureName = options.fixture ?? "default"
  const componentFixtures = FIXTURES[component]
  const fixture: Fixture =
    componentFixtures?.[fixtureName] ?? { props: "{}" }
  if (options.fixture && !componentFixtures?.[fixtureName]) {
    fail(
      "FIXTURE_NOT_FOUND",
      `Fixture "${fixtureName}" not registered for "${component}". Available: ${
        componentFixtures ? Object.keys(componentFixtures).join(", ") : "(none)"
      }.`
    )
  }
  if (!componentFixtures && !json) {
    logger.warn(
      `No fixture registered for "${component}" — rendering with empty props. Add one to FIXTURES in render.ts for representative content.`
    )
  }
  const exportName = fixture.export ?? pascalCase(component)
  const withFiles: Record<string, string> = {}
  for (const name of fixture.with ?? []) {
    const file = resolveComponentFile(cwd, name)
    if (!file) {
      fail(
        "COMPONENT_NOT_FOUND",
        `Fixture "${fixtureName}" composes "${name}", which was not found under components/ui/ or blocks/.`
      )
    }
    withFiles[name] = file as string
  }

  // ── Load optional deps ──────────────────────────────────────────────────────
  const esbuild = (await loadOptional("esbuild")) as any
  const playwright = (await loadOptional("playwright")) as any
  const missing: string[] = []
  if (!esbuild) missing.push("esbuild")
  if (!playwright) missing.push("playwright")
  if (missing.length > 0) {
    const dep = missingDepsError(missing)
    fail(dep.code, dep.message, { missing, hint: dep.hint })
  }

  // ── Bundle the real component ───────────────────────────────────────────────
  let componentCss = ""
  let bundleJs = ""
  try {
    const entrySource = buildEntrySource(componentFile as string, fixture, exportName, withFiles)
    const result = await esbuild.build({
      stdin: {
        contents: entrySource,
        resolveDir: cwd,
        loader: "tsx",
        sourcefile: "visor-render-entry.tsx",
      },
      bundle: true,
      format: "iife",
      platform: "browser",
      jsx: "automatic",
      write: false,
      outdir: "visor-render-out",
      define: { "process.env.NODE_ENV": '"production"' },
      banner: { js: "globalThis.process = globalThis.process || { env: {} };" },
      logLevel: "silent",
    })
    for (const file of result.outputFiles ?? []) {
      if (file.path.endsWith(".css")) componentCss += file.text
      else if (file.path.endsWith(".js")) bundleJs += file.text
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    fail("BUNDLE_FAILED", `Failed to bundle ${component}: ${message}`)
  }

  // ── Compose HTML ────────────────────────────────────────────────────────────
  const themeClass = `${options.theme}-theme`
  const html = buildHtml({
    resetCss: readFileSync(resetCssFile as string, "utf-8"),
    tokensCss: readFileSync(tokensCssFile as string, "utf-8"),
    themeCss: readFileSync(themeCssFile as string, "utf-8"),
    componentCss,
    bundleJs,
    themeClass,
    mode,
  })

  // ── Render + probe + capture ────────────────────────────────────────────────
  const width = Number(options.width ?? 720)
  const height = Number(options.height ?? 640)

  const outPath = resolveOutPath(cwd, options.out, component, options.theme, mode, state)
  mkdirSync(dirname(outPath), { recursive: true })

  const browser = await playwright.chromium.launch()
  let probe: {
    themedSurfaceCard: string
    baseSurfaceCard: string
    themedBg: string
    mapped: boolean
  }
  try {
    const context = await browser.newContext({
      viewport: { width, height },
      colorScheme: mode,
      deviceScaleFactor: 2,
    })
    const page = await context.newPage()
    await page.setContent(html, { waitUntil: "load" })
    // Wait for React to commit the component into #root.
    await page
      .waitForFunction(
        "document.getElementById('root') && document.getElementById('root').childElementCount > 0",
        undefined,
        { timeout: 10000 }
      )
      .catch(() => {})
    await settle(page)

    // Computed-style probe: prove the themed surface resolved to its MAPPED value
    // (read from <body>, which carries the theme class) and NOT the raw primitive
    // (read from <html>, which is outside the theme scope). This backs the @layer/mode-scoping assertion.
    probe = (await page.evaluate(
      `(function () {
        var scope = document.getElementById("theme-scope");
        var body = document.body;
        var html = document.documentElement;
        var read = function (el, prop) {
          return getComputedStyle(el).getPropertyValue(prop).trim();
        };
        var themed = read(body, "--surface-card");
        var base = read(html, "--surface-card");
        return {
          themedSurfaceCard: themed,
          baseSurfaceCard: base,
          themedBg: getComputedStyle(scope).backgroundColor,
          mapped: themed !== "" && themed !== base,
        };
      })()`
    )) as typeof probe

    // Drive one interactive state before capture (hover/focus/active).
    if (state !== "default") {
      const target =
        fixture.interactiveTarget ??
        "#root button, #root a, #root input, #root [tabindex]"
      const el = await page.$(target)
      if (el) {
        if (state === "hover") await el.hover()
        else if (state === "focus") await el.focus()
        else if (state === "active") {
          await el.hover()
          await page.mouse.down()
        }
        await page.waitForTimeout(80)
      } else if (!json) {
        logger.warn(`No interactive target ("${target}") found for state "${state}".`)
      }
    }

    await page.screenshot({ path: outPath, fullPage: true })
    if (state === "active") await page.mouse.up().catch(() => {})
  } finally {
    await browser.close()
  }

  // ── Report ──────────────────────────────────────────────────────────────────
  const fileSize = existsSync(outPath) ? statBytes(outPath) : 0
  if (json) {
    console.log(
      JSON.stringify(
        {
          success: true,
          component,
          theme: options.theme,
          mode,
          state,
          fixture: fixtureName,
          out: outPath,
          bytes: fileSize,
          probe,
        },
        null,
        2
      )
    )
    return
  }

  logger.success(`Rendered ${component} · ${options.theme} · ${mode}${state !== "default" ? ` · ${state}` : ""}`)
  logger.item(`→ ${outPath} (${formatBytes(fileSize)})`)
  logger.blank()
  if (probe!.mapped) {
    logger.success(
      `Themed --surface-card resolved to ${probe!.themedSurfaceCard} (base primitive: ${probe!.baseSurfaceCard}) — theme mapping applied.`
    )
  } else {
    logger.warn(
      `Themed --surface-card (${probe!.themedSurfaceCard}) equals the base primitive (${probe!.baseSurfaceCard}). ` +
        `The theme override did not apply — check @layer/mode scoping (VI-511).`
    )
  }
}

export function resolveOutPath(
  cwd: string,
  out: string | undefined,
  component: string,
  theme: string,
  mode: string,
  state: string
): string {
  if (out) {
    return isAbsolute(out) ? out : resolve(cwd, out)
  }
  const suffix = state === "default" ? "" : `__${state}`
  return resolve(cwd, ".visor", "renders", `${component}__${theme}__${mode}${suffix}.png`)
}

function statBytes(path: string): number {
  try {
    return readFileSync(path).length
  } catch {
    return 0
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}
