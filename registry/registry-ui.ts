import type { Registry } from "./schema"

export const ui: Registry = [
  {
    name: "code-block",
    type: "registry:ui",
    description:
      "A lightweight code display component with optional line numbers, copy-to-clipboard, and language badge.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/code-block/code-block.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/code-block/code-block.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "heading",
    type: "registry:ui",
    description:
      "A semantic heading component (h1-h6) with independent size and weight variants using CVA.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/heading/heading.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/heading/heading.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "stepper",
    type: "registry:ui",
    description:
      "A multi-step progress indicator with horizontal and vertical orientations, auto-derived step status, and accessible ARIA roles.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/stepper/stepper.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/stepper/stepper.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "text",
    type: "registry:ui",
    description:
      "A body text component with size, weight, family (body or mono), color (including success and amber inks), and line-height variants using CVA.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/text/text.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/text/text.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "time-picker",
    type: "registry:ui",
    description:
      "A time picker with a typeable field and a popover of hour and minute columns, in a 12- or 24-hour cycle with a configurable minute step.",
    dependencies: [
      "@radix-ui/react-popover",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/time-picker/time-picker.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/time-picker/time-picker.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "timeline",
    type: "registry:ui",
    description:
      "A vertical timeline component with status-based styling, optional icons, timestamps, and connector lines.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/timeline/timeline.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/timeline/timeline.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "button",
    type: "registry:ui",
    description:
      "A button component with multiple variants and sizes using CVA. Includes a gated permission state, a pending state that holds the control's geometry while its action is in flight, a glass variant and an arrow-swap slot.",
    dependencies: [
      "@phosphor-icons/react",
      "@radix-ui/react-slot",
      "class-variance-authority",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "spinner", "tooltip"],
    files: [
      {
        path: "components/ui/button/button.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/button/button.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "inline-edit",
    type: "registry:ui",
    category: "form",
    description:
      "Inline-editable text — the text, then a pencil. A click or Enter turns it into an input in place, at the same size; Enter, blur or Tab commits, Escape restores, and clearing it brings back a muted default.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/inline-edit/inline-edit.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/inline-edit/inline-edit.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "input",
    type: "registry:ui",
    description: "A text input component with focus and validation states.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "password-managers-context"],
    files: [
      {
        path: "components/ui/input/input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/input/input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "label",
    type: "registry:ui",
    description: "An accessible label component built on Radix UI Label.",
    dependencies: ["@radix-ui/react-label", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/label/label.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/label/label.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "textarea",
    type: "registry:ui",
    description: "A textarea component with auto-resize and validation states.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "password-managers-context"],
    files: [
      {
        path: "components/ui/textarea/textarea.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/textarea/textarea.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "checkbox",
    type: "registry:ui",
    description: "An accessible checkbox component built on Radix UI Checkbox.",
    dependencies: [
      "@radix-ui/react-checkbox",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/checkbox/checkbox.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/checkbox/checkbox.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "select",
    type: "registry:ui",
    description:
      "An accessible select component built on Radix UI Select with all sub-components.",
    dependencies: [
      "@radix-ui/react-select",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/select/select.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/select/select.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "switch",
    type: "registry:ui",
    description:
      "An accessible toggle switch component built on Radix UI Switch.",
    dependencies: [
      "class-variance-authority",
      "@radix-ui/react-switch",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/switch/switch.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/switch/switch.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "field",
    type: "registry:ui",
    description:
      "A form field wrapper composing label, description, and error components.",
    dependencies: [
      "class-variance-authority",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "label"],
    files: [
      {
        path: "components/ui/field/field.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/field/field.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "chart",
    type: "registry:ui",
    description:
      "A Recharts wrapper providing ChartContainer, ChartTooltip, and ChartLegend with theming via @loworbitstudio/visor-core CSS custom properties.",
    dependencies: ["recharts", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/chart/chart.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/chart/chart.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "card",
    type: "registry:ui",
    description:
      "A compound card component with header, title, description, content, and footer sub-components.",
    dependencies: ["@loworbitstudio/visor-core", "@phosphor-icons/react"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/card/card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/card/card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "badge",
    type: "registry:ui",
    description:
      "A badge component with multiple variants (default, secondary, outline, destructive) using CVA.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/badge/badge.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/badge/badge.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sparkline",
    type: "registry:ui",
    description:
      "A decorative inline SVG mini-trend chart for stat-card trend slots and dense data contexts. Renders a single polyline from a numeric series with zero dependencies; defaults to 96×22, accent-primary stroke.",
    dependencies: ["@loworbitstudio/visor-core"],
    files: [
      {
        path: "components/ui/sparkline/sparkline.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/sparkline/sparkline.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "chip",
    type: "registry:ui",
    description:
      "A chip family — Chip (display), ChoiceChip (radio-style single-select), and FilterChip (toggle-style multi-select) — modeled on Flutter Material's Chip API.",
    dependencies: [
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/chip/chip.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/chip/chip.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "avatar",
    type: "registry:ui",
    description:
      "An avatar component with image and fallback support, built on Radix UI Avatar. Includes the AvatarStack compound primitive for overlapping avatar groups with a +N overflow indicator.",
    dependencies: ["@radix-ui/react-avatar", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/avatar/avatar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/avatar/avatar.module.css",
        type: "registry:ui",
      },
      {
        path: "components/ui/avatar/avatar-stack.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "bottom-nav",
    type: "registry:ui",
    description:
      "A bottom navigation bar of icon destinations for phone widths: filled active destination, an optional unread mark, a hairline group break, safe-area padding, and its height published as --bottom-nav-height.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/bottom-nav/bottom-nav.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/bottom-nav/bottom-nav.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "separator",
    type: "registry:ui",
    description:
      "A separator component supporting horizontal and vertical orientations, built on Radix UI Separator.",
    dependencies: ["@radix-ui/react-separator", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/separator/separator.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/separator/separator.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "skeleton",
    type: "registry:ui",
    description:
      "A skeleton loading placeholder component with a pulse animation.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/skeleton/skeleton.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/skeleton/skeleton.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "spinner",
    type: "registry:ui",
    description:
      "Loading spinner — an inline rotating ring, or a dotted thinking-orb (nine animations) for waits over larger surfaces. Three sizes (xs/sm/md), two tones (default/primary), accessible label contract with optional visible words (showLabel), a delay so quick loads never flash it, and full reduced-motion support.",
    dependencies: [
      "class-variance-authority",
      "thinking-orbs",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/spinner/spinner.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/spinner/spinner-orb.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/spinner/spinner.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "slow-network-bar",
    type: "registry:ui",
    category: "feedback",
    description:
      "A 4px indeterminate progress bar that appears after a configurable threshold (default 3 s) to signal slow or stalled network requests. Includes useSlowRequest hook for automatic threshold management. Indeterminate animation only — no fake percentages.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/slow-network-bar/slow-network-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/slow-network-bar/slow-network-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tooltip",
    type: "registry:ui",
    description:
      "A tooltip component with provider, trigger, and content sub-components, built on Radix UI Tooltip.",
    dependencies: ["@radix-ui/react-tooltip", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/tooltip/tooltip.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/tooltip/tooltip.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "alert",
    type: "registry:ui",
    description:
      "An alert component with title, description, lead, and right-aligned actions sub-components, supporting default, destructive, success, and warning variants, and a soft appearance with a tone icon for inline refusals under a control.",
    dependencies: ["class-variance-authority", "@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/alert/alert.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/alert/alert.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "challenge-card",
    type: "registry:ui",
    category: "feedback",
    description:
      "Adversarial challenge message card — an AI pushes back on the user's input and the human holds the gate. Distinct from Alert: ChallengeCard is for messages requiring an explicit human decision, not passive notices.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/challenge-card/challenge-card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/challenge-card/challenge-card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "coherence-check",
    type: "registry:ui",
    category: "feedback",
    description:
      "Check group with pass/warn/fail rows for displaying coherence audit results — group header, state icon circle, title, description with inline code support, and ghost Fix action button.",
    dependencies: ["class-variance-authority", "@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/coherence-check/coherence-check.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/coherence-check/coherence-check.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "layer-chart",
    type: "registry:ui",
    description:
      "A zoomable icicle that opens a tree layer by layer, with one hue per top-level node, kinds (covered, not billable, unresolved, today), thin blocks folded into a +n block, an optional band, and a day span strip.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/layer-chart/layer-chart.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/layer-chart/layer-chart-layout.ts",
        type: "registry:ui",
      },
      {
        path: "components/ui/layer-chart/span-strip.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/layer-chart/layer-chart.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "meter",
    type: "registry:ui",
    description:
      "A thin meter for use against a limit: the track in a hue's tint, the fill in its ink, ticks for a heads-up threshold and a ceiling, a label slot, zones, and striped use past the limit.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/meter/meter.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/meter/meter.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "progress",
    type: "registry:ui",
    description:
      "A progress bar component built on Radix UI Progress.",
    dependencies: ["@radix-ui/react-progress", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/progress/progress.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/progress/progress.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "progress-ring",
    type: "registry:ui",
    description:
      "A large ring that shows how far a load really is: a gradient along the arc, round or flat caps, a frostable track with a notch at each step, a lustre, eased jumps that never move backward, a done hand-off and a failed state. With useProgressRingPace, which paces it by a load's real steps.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/progress-ring/progress-ring.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/progress-ring/progress-ring.module.css",
        type: "registry:ui",
      },
      {
        path: "components/ui/progress-ring/progress-ring-pace.ts",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "proportion-bar",
    type: "registry:ui",
    description:
      "One measured total split into named parts, widths proportional to value, with hatched, striped and alert fills, a 30px and an 8px (thin) size, and an optional legend of swatch, label and value.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/proportion-bar/proportion-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/proportion-bar/proportion-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "reach-rings",
    type: "registry:ui",
    description:
      "Concentric rings, the innermost a filled core holding an icon, lit from the centre out to show how far something reaches. Decorative (aria-hidden), in a 148px and a 112px (compact) size.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/reach-rings/reach-rings.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/reach-rings/reach-rings.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "segmented-progress",
    type: "registry:ui",
    description:
      "Discrete per-step progress meter — N equal pill segments in a row, each individually expressing done, current, or pending state. With `steps`, a label under each segment, a failed state, a fill-once animation and a visually hidden summary. Designed for multi-step flows where individual step completion matters.",
    dependencies: [
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/segmented-progress/segmented-progress.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/segmented-progress/segmented-progress.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "dialog",
    type: "registry:ui",
    description:
      "A modal dialog component with overlay, content, header, title, and description sub-components.",
    dependencies: ["@radix-ui/react-dialog", "@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/dialog/dialog.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/dialog/dialog.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sheet",
    type: "registry:ui",
    description:
      "A slide-over panel component built on Dialog with support for top, right, bottom, and left sides.",
    dependencies: [
      "@radix-ui/react-dialog",
      "@phosphor-icons/react",
      "class-variance-authority",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/sheet/sheet.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/sheet/sheet.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "dropdown-menu",
    type: "registry:ui",
    description:
      "A dropdown menu component with items, checkbox items, radio items, sub-menus, labels, and separators.",
    dependencies: [
      "@radix-ui/react-dropdown-menu",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/dropdown-menu/dropdown-menu.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/dropdown-menu/dropdown-menu.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tabs",
    type: "registry:ui",
    description:
      "A tabs component with list, trigger, and content sub-components. Supports default and line variants.",
    dependencies: [
      "@radix-ui/react-tabs",
      "class-variance-authority",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/tabs/tabs.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/tabs/tabs.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "breadcrumb",
    type: "registry:ui",
    description:
      "A breadcrumb navigation component with list, item, link, page, separator, and ellipsis sub-components.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/breadcrumb/breadcrumb.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/breadcrumb/breadcrumb.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "save-status",
    type: "registry:ui",
    category: "feedback",
    description:
      "Autosave readout — Saved / Saving / Unsaved / Couldn't save in a fixed-width slot that never reflows its row, with a retry mark after a failed save. aria-live polite; draws no edge. Pairs with the use-autosave hook.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/save-status/save-status.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/save-status/save-status.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "scroll-area",
    type: "registry:ui",
    description:
      "A scroll area component with custom scrollbars using Radix UI ScrollArea.",
    dependencies: ["@radix-ui/react-scroll-area", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/scroll-area/scroll-area.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/scroll-area/scroll-area.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sidebar",
    type: "registry:ui",
    description:
      "A feature-rich collapsible sidebar component with provider, menu, groups, and sub-menus.",
    dependencies: [
      "@radix-ui/react-slot",
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "tooltip"],
    files: [
      {
        path: "components/ui/sidebar/sidebar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/sidebar/sidebar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "context-menu",
    type: "registry:ui",
    description:
      "A context menu component triggered by right-click, with items, checkbox items, radio items, sub-menus, labels, and separators.",
    dependencies: [
      "@radix-ui/react-context-menu",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/context-menu/context-menu.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/context-menu/context-menu.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hover-card",
    type: "registry:ui",
    description:
      "A hover card component that displays rich content on hover, built on Radix UI HoverCard.",
    dependencies: ["@radix-ui/react-hover-card", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/hover-card/hover-card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/hover-card/hover-card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "popover",
    type: "registry:ui",
    description:
      "A popover component for floating content panels, built on Radix UI Popover.",
    dependencies: ["@radix-ui/react-popover", "@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/popover/popover.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/popover/popover.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "bento-grid",
    type: "registry:ui",
    description:
      "An asymmetric tile grid primitive with full/half span variants, per-tile aspect ratios, and contain/cover media fit modes. Designed for portfolio, case-study, and showcase layouts.",
    category: "data-display",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/bento-grid/bento-grid.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/bento-grid/bento-grid.module.css",
        type: "registry:ui",
      },
      {
        path: "components/ui/bento-grid/bento-grid.module.css.d.ts",
        type: "registry:ui",
      },
      {
        path: "components/ui/bento-grid/bento-grid.visor.yaml",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "banner",
    type: "registry:ui",
    description:
      "A full-width banner/callout component with intent variants (info, warning, error, success) and optional sticky positioning.",
    dependencies: [
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/banner/banner.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/banner/banner.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "toast",
    type: "registry:ui",
    description:
      "A toast notification system using Sonner with visor-core token theming.",
    dependencies: ["sonner", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/toast/toast.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/toast/toast.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "toast-card",
    type: "registry:ui",
    description:
      "A static, server-renderable notification card for editorial display of toast anatomy. Use in state galleries — not for imperative portal notifications.",
    dependencies: [
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/toast-card/toast-card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/toast-card/toast-card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "table",
    type: "registry:ui",
    description:
      "A presentational table component with semantic HTML sub-components: TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, and TableCaption.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/table/table.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/table/table.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "accordion",
    type: "registry:ui",
    description:
      "An accessible accordion component with single and multiple expansion modes, built on Radix UI Accordion.",
    dependencies: [
      "@radix-ui/react-accordion",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/accordion/accordion.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/accordion/accordion.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "action-row",
    type: "registry:ui",
    category: "data-display",
    description:
      "One tappable list row: a button (or a link through asChild) with a leading icon, a title, an optional second line and a trailing value, badge or caret. Selected, open and disabled states each read a token; ActionRowList stacks rows with a hairline between them. The trailing slot is non-interactive.",
    dependencies: ["@radix-ui/react-slot", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/action-row/action-row.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/action-row/action-row.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "collapsible",
    type: "registry:ui",
    description:
      "A simple collapsible component for single expandable sections, built on Radix UI Collapsible.",
    dependencies: [
      "@radix-ui/react-collapsible",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/collapsible/collapsible.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/collapsible/collapsible.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "radio-group",
    type: "registry:ui",
    description:
      "An accessible radio group component built on Radix UI RadioGroup. Follows the same pattern as Checkbox.",
    dependencies: [
      "@radix-ui/react-radio-group",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/radio-group/radio-group.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/radio-group/radio-group.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "billing-slider",
    type: "registry:ui",
    description:
      "A range slider for how many hours a package bills: a floor, marks as notches, stripes past the high, worked, agent and proposed evidence along the foot, a money-at-stake gap and a pill thumb with a value bubble.",
    dependencies: [
      "@radix-ui/react-slider",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/billing-slider/billing-slider.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/billing-slider/billing-slider.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "slider",
    type: "registry:ui",
    description:
      "An accessible slider component built on Radix UI Slider. Supports single value and range (two thumbs).",
    dependencies: [
      "@radix-ui/react-slider",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/slider/slider.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/slider/slider.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "slider-control",
    type: "registry:ui",
    description:
      "A labeled slider with inline value display, composing Slider with a label and formatted output.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "slider"],
    files: [
      {
        path: "components/ui/slider-control/slider-control.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/slider-control/slider-control.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "toggle-group",
    type: "registry:ui",
    description:
      "A toggle group component built on Radix UI ToggleGroup. Supports single-select and multi-select modes with CVA variants.",
    dependencies: [
      "@radix-ui/react-toggle-group",
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/toggle-group/toggle-group.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/toggle-group/toggle-group.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "segmented-control",
    type: "registry:ui",
    description:
      "A single-select pill group with a sliding active indicator, an options API and an equal-width fullWidth layout. A thin wrapper over toggle-group that never goes empty.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["toggle-group", "utils"],
    files: [
      {
        path: "components/ui/segmented-control/segmented-control.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/segmented-control/segmented-control.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "option-cards",
    type: "registry:ui",
    category: "form",
    description:
      "A radiogroup of 2–4 lettered option cards, each with a label, a one-line detail and its pros and cons, a Recommended mark on at most one, and a selection ring that slides to the picked card. Arrows and A/B/C keys pick.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/option-cards/option-cards.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/option-cards/option-cards.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "combobox",
    type: "registry:ui",
    description:
      "A combobox/autocomplete component built on Radix UI Popover with filterable dropdown, keyboard navigation, and full a11y support.",
    dependencies: [
      "@radix-ui/react-popover",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/combobox/combobox.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/combobox/combobox.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "decision-dock",
    type: "registry:ui",
    category: "feedback",
    description:
      "A floating answer bar, sticky at the bottom of the view: the item's context and its answer buttons, each with its key (approve, pick or run). Needs Work opens a note in place that sends with Cmd+Enter; an answer turns the bar into a sent state with a drawn check, the verdict and a progress bar to the next item. Reads the glass layer over a photo.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "button", "kbd", "composer"],
    files: [
      {
        path: "components/ui/decision-dock/decision-dock.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/decision-dock/decision-dock.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "composer",
    type: "registry:ui",
    category: "form",
    description:
      "AI-chat composer — a rounded card container with an auto-growing text field, a tools row for icon buttons and status chips, and a circular primary send button. Compound API: Composer, ComposerField, ComposerToolbar, ComposerToolButton, ComposerSpacer, ComposerSend.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/composer/composer.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/composer/composer.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "pagination",
    type: "registry:ui",
    description:
      "A composable pagination component with previous/next navigation, page links, and ellipsis.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/pagination/pagination.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/pagination/pagination.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "navbar",
    type: "registry:ui",
    description:
      "A top navigation bar with brand, content areas, links, and style variants (default, transparent, bordered).",
    dependencies: [
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/navbar/navbar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/navbar/navbar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "menubar",
    type: "registry:ui",
    description:
      "A horizontal menu bar with menus, items, checkbox items, radio items, sub-menus, and keyboard navigation.",
    dependencies: [
      "@radix-ui/react-menubar",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/menubar/menubar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/menubar/menubar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "command",
    type: "registry:ui",
    description:
      "A command palette/search component with filtering, keyboard navigation, and optional dialog mode.",
    dependencies: [
      "cmdk",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "dialog"],
    files: [
      {
        path: "components/ui/command/command.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/command/command.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "calendar",
    type: "registry:ui",
    description:
      "A calendar component wrapping react-day-picker with Visor token styling and Phosphor icon navigation.",
    dependencies: [
      "react-day-picker",
      "date-fns",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/calendar/calendar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/calendar/calendar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "carousel",
    type: "registry:ui",
    description:
      "A composable carousel component with horizontal and vertical orientations, built on Embla Carousel.",
    dependencies: [
      "embla-carousel-react",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/carousel/carousel.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/carousel/carousel.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "date-picker",
    type: "registry:ui",
    description:
      "A date picker component combining Calendar with a Radix Popover trigger showing the formatted date.",
    dependencies: [
      "@radix-ui/react-popover",
      "date-fns",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["calendar", "utils"],
    files: [
      {
        path: "components/ui/date-picker/date-picker.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/date-picker/date-picker.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "date-range-picker",
    type: "registry:ui",
    description:
      "A date range picker combining a dual-month Calendar with a Radix Popover trigger, showing the formatted start–end label.",
    dependencies: [
      "@radix-ui/react-popover",
      "date-fns",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["calendar", "utils"],
    files: [
      {
        path: "components/ui/date-range-picker/date-range-picker.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/date-range-picker/date-range-picker.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "fullscreen-overlay",
    type: "registry:ui",
    description:
      "A full-viewport overlay for expanding content to fill the screen, built on Radix Dialog.",
    dependencies: [
      "@radix-ui/react-dialog",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/fullscreen-overlay/fullscreen-overlay.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/fullscreen-overlay/fullscreen-overlay.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "session-timeout",
    type: "registry:ui",
    description:
      "Non-dismissible full-screen overlay for auth session expiry. Renders at portal root, blurs app content, and presents a centered card with a Sign in CTA. ESC key and backdrop click are inert. Async onSignIn handler shows spinner in redirecting state.",
    dependencies: [
      "@radix-ui/react-dialog",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/session-timeout/session-timeout.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/session-timeout/session-timeout.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "file-upload",
    type: "registry:ui",
    description:
      "A drag-and-drop file upload zone with file validation, keyboard activation, and customizable content.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/file-upload/file-upload.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/file-upload/file-upload.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "image",
    type: "registry:ui",
    description:
      "An image component with loading skeleton, error fallback, aspect ratio presets, and lazy loading.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/image/image.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/image/image.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "lightbox",
    type: "registry:ui",
    description:
      "A full-screen image viewer with gallery navigation, keyboard and touch support, built on Radix Dialog.",
    dependencies: [
      "@radix-ui/react-dialog",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/lightbox/lightbox.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/lightbox/lightbox.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "marquee",
    type: "registry:ui",
    description:
      "A multi-band counter-flow infinite-scroll primitive for continuous animated content strips. Pure CSS animation with pause-on-hover and prefers-reduced-motion support.",
    category: "data-display",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/marquee/marquee.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/marquee/marquee.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "fieldset",
    type: "registry:ui",
    description:
      "A semantic fieldset wrapper with styled legend for grouping related form fields.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/fieldset/fieldset.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/fieldset/fieldset.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "form",
    type: "registry:ui",
    description:
      "A form wrapper integrating Conform + Zod for schema-validated server action forms with FormField convenience wrapper.",
    dependencies: [
      "@conform-to/react",
      "@conform-to/zod",
      "zod",
      "class-variance-authority",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: [
      "utils",
      "field",
      "input",
      "button",
      "password-managers-context",
    ],
    files: [
      {
        path: "components/ui/form/form.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/form/form-field.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/form/form.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "form-error",
    type: "registry:ui",
    category: "form",
    description:
      "Form-level submission error banner — appears inside a form card when submission is blocked by field validation failures. Pairs with Field, FieldError, and Input[aria-invalid] to deliver the complete Borealis form validation pattern.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/form-error/form-error.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/form-error/form-error.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "search-input",
    type: "registry:ui",
    description:
      "A search input with magnifying glass icon and optional clear button.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "input"],
    files: [
      {
        path: "components/ui/search-input/search-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/search-input/search-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "password-input",
    type: "registry:ui",
    description:
      "A password input with show/hide toggle and optional strength meter.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "input"],
    files: [
      {
        path: "components/ui/password-input/password-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/password-input/password-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "matrix-table",
    type: "registry:ui",
    category: "admin",
    description:
      "A fixed assignment grid for members×roles patterns. Sticky-left identity column with hover-tracking background, centered 22px boolean cells (filled-success check when active / muted empty when not), and multi-line centered column headers (label over count) that opt out of uppercase treatment. No list machinery.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/matrix-table/matrix-table.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/matrix-table/matrix-table.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "name-roster",
    type: "registry:ui",
    description:
      "A column-flow alphabetical list of named items with a dot-prefix indicator and a highlighted-row variant for featured or owned entries.",
    dependencies: [
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    category: "data-display",
    files: [
      {
        path: "components/ui/name-roster/name-roster.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/name-roster/name-roster.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "rich-text",
    type: "registry:ui",
    description:
      "Safe, tiny markup for text that comes from a database: *bold*, _italic_, [links](https://…), blank-line paragraphs and \"- \" lists. Only http, https and mailto links render; raw HTML shows as plain text. Exports RichText and dashes.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: [],
    files: [
      {
        path: "components/ui/rich-text/rich-text.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/rich-text/dashes.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/rich-text/rich-text.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "offline-banner",
    type: "registry:ui",
    description:
      "App-shell banner for network connectivity loss. Sticky below the nav bar with offline, reconnecting, and restored states. Includes a useNetworkStatus hook that listens to browser online/offline events.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: [],
    category: "feedback",
    files: [
      {
        path: "components/ui/offline-banner/offline-banner.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/offline-banner/offline-banner.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "number-input",
    type: "registry:ui",
    description:
      "A number input with increment/decrement buttons and min/max/step support.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/number-input/number-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/number-input/number-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "phone-input",
    type: "registry:ui",
    description:
      "An international phone number input with country code selection, format-as-you-type, and E.164 validation.",
    dependencies: [
      "@loworbitstudio/visor-core",
      "intl-tel-input",
      "@intl-tel-input/react",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/phone-input/phone-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/phone-input/phone-input.css",
        type: "registry:ui",
      },
      {
        path: "components/ui/phone-input/phone-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "otp-input",
    type: "registry:ui",
    description:
      "A multi-digit OTP/verification code input with auto-advance and paste support.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/otp-input/otp-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/otp-input/otp-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "photo-backdrop",
    type: "registry:ui",
    category: "media",
    description:
      "The photo behind a surface: each new background crossfades in once it has loaded, the next ones preload at low priority, a focal point keeps the subject in frame and a solid colour shows until the first photo loads. Its presence turns the glass layer on; with no photo it renders nothing.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/photo-backdrop/photo-backdrop.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/photo-backdrop/photo-backdrop.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "photo-drop",
    type: "registry:ui",
    category: "form",
    description:
      "A squircle drop tile for one photo or file: a marching-ants edge, an upload ring along the edge, failed with Try Again, locked and read-only. The real file input covers it, so click, drop and keyboard go through the browser's picker.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/photo-drop/photo-drop.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/photo-drop/photo-drop.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "photo-picker",
    type: "registry:ui",
    category: "form",
    description:
      "A grid of photo thumbnails, one chosen. A staggered draw wave plays each time it opens, and thumbnails wait to load until it has been opened. The consumer supplies the popover or panel.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/photo-picker/photo-picker.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/photo-picker/photo-picker.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "position-picker",
    type: "registry:ui",
    category: "form",
    description:
      "A 3x3 anchor grid: nine targets, one chosen, the value a { y, x } pair. Draws on its own ground or over a photograph.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/position-picker/position-picker.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/position-picker/position-picker.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tin-input",
    type: "registry:ui",
    category: "form",
    description:
      "A write-only, masked 9-digit TIN/EIN input with a last-four echo that never re-displays the value. Digits never enter the DOM; password-manager prompts are suppressed.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "input", "button", "field"],
    files: [
      {
        path: "components/ui/tin-input/tin-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/tin-input/tin-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tag-input",
    type: "registry:ui",
    description:
      "A multi-value tag input with removable chips, keyboard support, and max tag limit.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/tag-input/tag-input.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/tag-input/tag-input.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "accessibility-specimen",
    type: "registry:ui",
    description:
      "WCAG contrast pair display with color preview, ratio value, and AA/AAA pass/fail badges.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text", "badge"],
    files: [
      {
        path: "components/ui/accessibility-specimen/accessibility-specimen.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/accessibility-specimen/accessibility-specimen.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-bar",
    type: "registry:ui",
    description:
      "A full-width color bar displaying a live CSS token value with hex and token label. Used in design specimens to highlight a theme's brand color.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "color-utils"],
    files: [
      {
        path: "components/ui/color-bar/color-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/color-bar/color-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-swatch",
    type: "registry:ui",
    description:
      "Individual color swatch with hex value display, plus grid variants for color scales and semantic color tokens.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text", "color-utils"],
    files: [
      {
        path: "components/ui/color-swatch/color-swatch.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/color-swatch/color-swatch.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "editable-block",
    type: "registry:ui",
    category: "general",
    description:
      "Canvas brand block — a card tile with an uppercase label header, value body, hover-revealed edit icon, and editing state with inline input, save button, and AI action slot. Used for free-edit canvas boards where each attribute is independently editable.",
    dependencies: ["@phosphor-icons/react", "class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/editable-block/editable-block.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/editable-block/editable-block.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "elevation-card",
    type: "registry:ui",
    description:
      "Shadow level display card showing a single elevation token with its name and token reference.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/elevation-card/elevation-card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/elevation-card/elevation-card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "icon-grid",
    type: "registry:ui",
    description:
      "Icon set display with names, usage descriptions, and a size scale row.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/icon-grid/icon-grid.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/icon-grid/icon-grid.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "motion-specimen",
    type: "registry:ui",
    description:
      "Duration and easing preview components with interactive play-animation controls.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text", "button"],
    files: [
      {
        path: "components/ui/motion-specimen/motion-specimen.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/motion-specimen/motion-specimen.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "opacity-bar",
    type: "registry:ui",
    description:
      "Opacity level visualization showing bars at varying opacity values with token names.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/opacity-bar/opacity-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/opacity-bar/opacity-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "radius-scale",
    type: "registry:ui",
    description:
      "Border radius examples with labels and pixel values, displayed in a responsive grid.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/radius-scale/radius-scale.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/radius-scale/radius-scale.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "spacing-scale",
    type: "registry:ui",
    description:
      "Visual spacing scale displaying token names, proportional bars, and pixel/rem values.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/spacing-scale/spacing-scale.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/spacing-scale/spacing-scale.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "specimen-card",
    type: "registry:ui",
    category: "specimen",
    description:
      "Labeled frame that pairs a context token + 'feel' descriptor with arbitrary live component children — proves how a brand voice/tone renders on real components. Covers both the tone-by-context grid card and the Speaking block with optional voice-key footer.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/specimen-card/specimen-card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/specimen-card/specimen-card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "surface-row",
    type: "registry:ui",
    description:
      "Surface background variant display showing a surface token with its name and token reference.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/surface-row/surface-row.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/surface-row/surface-row.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "surface-scale-stack",
    type: "registry:ui",
    description:
      "Multi-tier stacked surface aggregator block. Composes ordered SurfaceRow specimens into a rounded vertical stack with an optional use-note column.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "surface-row"],
    files: [
      {
        path: "components/ui/surface-scale-stack/surface-scale-stack.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/surface-scale-stack/surface-scale-stack.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "font-showcase",
    type: "registry:ui",
    description:
      "A card displaying a font family with its name, role, hero glyph, and weight specimens.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/font-showcase/font-showcase.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/font-showcase/font-showcase.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "type-scale-stack",
    type: "registry:ui",
    description:
      "Discrete N-tier type-scale aggregator that wraps an ordered list of TypeSpecimen rows in a rounded, screen-tier, borderless vertical stack.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "type-specimen"],
    files: [
      {
        path: "components/ui/type-scale-stack/type-scale-stack.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/type-scale-stack/type-scale-stack.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "type-specimen",
    type: "registry:ui",
    description:
      "A single typography row displaying sample text at a given font-size token with weight and size metadata.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "text"],
    files: [
      {
        path: "components/ui/type-specimen/type-specimen.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/type-specimen/type-specimen.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "activity-feed",
    type: "registry:ui",
    category: "admin",
    description:
      "An admin activity feed compound — vertical ordered list of timestamped events for dashboards, audit logs, and notification views. ActivityFeed + ActivityFeedItem with leading, title, description, actor, timestamp, and trailing slots. Default, compact, and timeline variants propagated via React Context.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/activity-feed/activity-feed.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/activity-feed/activity-feed.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "bulk-action-bar",
    type: "registry:ui",
    category: "admin",
    description:
      "An admin bulk action bar compound — sticky or inline toolbar that appears when rows are selected. Shows a live-announced selection count, an actions slot for consumer-provided buttons, and an optional dismiss affordance. Auto-focuses the first action on mount, Escape fires onClear, and the entrance animation respects prefers-reduced-motion.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "button"],
    files: [
      {
        path: "components/ui/bulk-action-bar/bulk-action-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/bulk-action-bar/bulk-action-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "chrome-button",
    type: "registry:ui",
    category: "admin",
    description:
      "A 28px-tall button primitive for topbar and chrome contexts with an optional leading icon and trailing Kbd shortcut hint. Two variants (default, primary). Composes Button-like behavior at chrome density — not a fork of Button.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "kbd"],
    files: [
      {
        path: "components/ui/chrome-button/chrome-button.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/chrome-button/chrome-button.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "confirm-dialog",
    type: "registry:ui",
    category: "admin",
    description:
      "An admin confirmation dialog compound wrapping Dialog with severity-driven icon/color/button variant (info/warning/danger), optional confirm-text gate for high-stakes actions, async-aware confirm handler with pending state, and safer focus defaults for danger-level confirmations.",
    dependencies: [
      "@radix-ui/react-dialog",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "dialog", "button"],
    files: [
      {
        path: "components/ui/confirm-dialog/confirm-dialog.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/confirm-dialog/confirm-dialog.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "data-table",
    type: "registry:ui",
    category: "admin",
    description:
      "A generic Tanstack-powered data table compound that composes Visor's table primitive. Handles client-side sorting, pagination, row selection, global filter, sticky header, loading skeleton rows, and a pluggable empty state.",
    dependencies: [
      // Pinned: data-table is written for the v8 API; unpinned resolves to v9 (VI-751).
      "@tanstack/react-table@^8.21.3",
      "@phosphor-icons/react",
      "class-variance-authority",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: [
      "utils",
      "table",
      "button",
      "checkbox",
      "select",
      "skeleton",
      "empty-state",
    ],
    files: [
      {
        path: "components/ui/data-table/data-table.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/data-table/data-table.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "empty-state",
    type: "registry:ui",
    category: "admin",
    description:
      "An admin placeholder compound for empty lists, tables, search results, and dashboard regions. Icon, heading, description, primary and secondary action slots. Size variants (sm/md/lg) and tone variants (default dashed border / subtle).",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/empty-state/empty-state.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/empty-state/empty-state.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "error-placard",
    type: "registry:ui",
    category: "feedback",
    description:
      "Inline failed-load placard with a destructive-tinted icon chip, title, body, and optional right-aligned recovery actions. Distinct from Alert (passive semantic callout) and Banner (full-width page bar).",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/error-placard/error-placard.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/error-placard/error-placard.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "success-feedback",
    type: "registry:ui",
    category: "feedback",
    description:
      "App-wide success/transition feedback pattern. useSuccessToast() fires an auto-dismissing Sonner toast with Borealis-spec defaults (4s, optional undo action). SuccessLiveRegion provides an explicit aria-live polite node for screen readers. SuccessPanel is the end-of-flow screen: a success seal, heading, description, check list and action.",
    dependencies: ["sonner", "@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "toast"],
    files: [
      {
        path: "components/ui/success-feedback/success-feedback.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/success-feedback/success-feedback.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "filter-bar",
    type: "registry:ui",
    category: "admin",
    description:
      "An admin filter bar compound — composes search-input, a filter controls slot, removable active-filter chips, a results count, and a clear-all affordance. Row 1 holds search, filters, and meta; row 2 holds chips. Container queries stack the bar vertically on narrow regions.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "search-input", "badge", "button"],
    files: [
      {
        path: "components/ui/filter-bar/filter-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/filter-bar/filter-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "kbd",
    type: "registry:ui",
    category: "admin",
    description:
      "A tiny primitive for rendering keyboard shortcuts using the semantic <kbd> element. Supports a single key via children or a multi-key sequence via the keys prop with a customizable separator. Size (sm/md/lg) and variant (default/outline).",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/kbd/kbd.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/kbd/kbd.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "page-header",
    type: "registry:ui",
    category: "navigation",
    description:
      "An admin page header compound with eyebrow, title, description, breadcrumb slot, and actions slot. Uses container queries for responsive collapse.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/page-header/page-header.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/page-header/page-header.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "quick-actions",
    type: "registry:ui",
    category: "navigation",
    description:
      "A vertical list of action rows pairing a left-aligned label with a right-aligned Kbd shortcut. Display-only by default; opt-in interactive mode via onActivate makes rows activatable buttons with click, Enter, and Space activation.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "kbd"],
    files: [
      {
        path: "components/ui/quick-actions/quick-actions.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/quick-actions/quick-actions.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "section-header",
    type: "registry:ui",
    category: "navigation",
    description:
      "A compact section-divider primitive with an uppercase title and optional right-aligned meta label. Sized for in-page content sectioning, distinct from the page-level PageHeader.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/section-header/section-header.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/section-header/section-header.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "section-intro",
    type: "registry:ui",
    category: "general",
    description:
      "Marketing section opener with a mono uppercase eyebrow, display-font heading, and optional lede paragraph. Eyebrow color tracks a live-rewritten CSS custom property for runtime brand-accent binding.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/section-intro/section-intro.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/section-intro/section-intro.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "section-nav",
    type: "registry:ui",
    category: "navigation",
    description:
      "A link/anchor-based section sub-navigation strip — leading Phosphor icon + label + optional trailing count pill per item, with a static 2px primary underline on the active item. Items navigate via href (asChild + next/link). Distinct from Tabs: no button triggers, no content panels, no animated indicator.",
    dependencies: [
      "@radix-ui/react-slot",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/section-nav/section-nav.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/section-nav/section-nav.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "doc-nav",
    type: "registry:ui",
    category: "navigation",
    description:
      "A manifest-driven, grouped/collapsible, multi-product-aware documentation navigation. Renders peer collapsible groups from a manifest slice — a pinned Shared set, accordion product groups (one open at a time), and an Appendix bucket for ad-hoc docs — resolving the active pill from currentPath. The group row wraps and is never an overflow-x scroll strip. Replaces the vanilla-JS doc nav.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/doc-nav/doc-nav.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/doc-nav/doc-nav.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "doc-frame",
    type: "registry:ui",
    category: "navigation",
    description:
      "The themed doc-page shell that wraps DocNav — a sticky header with a flexible brand/logo slot, the DocNav slot, and a content wrapper for the doc. Reads a single docs manifest, derives the active product, and passes the slice + active-state down to DocNav. Themed entirely by Visor tokens. Replaces the vanilla-JS doc shell (nav.js + docs.css) on the React/route track.",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "doc-nav"],
    files: [
      {
        path: "components/ui/doc-frame/doc-frame.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/doc-frame/doc-frame.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "before-after-compare",
    type: "registry:ui",
    category: "data-display",
    description:
      "A before/after capture pair in four modes: Side by Side, Swipe (a keyboard slider divider), Flip (an instant blink on Space) and Diff (a pixel diff in the browser with changed regions boxed and a stat line). A shared crosshair and a synced 2.5x loupe follow the pointer on both images, a click drops a numbered mark at the same spot on both, and a phone capture draws at its CSS width in a concentric bezel.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "capture-diff", "button", "segmented-control"],
    files: [
      {
        path: "components/ui/before-after-compare/before-after-compare.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/before-after-compare/before-after-compare.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "fidelity-mirror",
    type: "registry:ui",
    category: "data-display",
    description:
      "The design-left / built-right comparison surface — renders a pure-HTML design source beside its Visor-TSX render (or a native/Flutter device-framed screenshot, or an external artifact) in recessed capture wells, with a verdict diff indicator, numbered delta callouts, a classed delta legend, and a drag-to-reveal overlay mode. Composes inside DocFrame's content and goes full-bleed on widescreen so each pane is ~50vw. The fidelity DISPLAY (the screenshot-diff GATE is a separate verification concern).",
    dependencies: [
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils", "capture-diff"],
    files: [
      {
        path: "components/ui/fidelity-mirror/fidelity-mirror.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/fidelity-mirror/fidelity-mirror.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "key-value-list",
    type: "registry:ui",
    category: "data-display",
    description:
      "Definition-list display primitive for one record's attributes — label/value pairs in a responsive grid. Values accept any node (Badge, AvatarStack, StatHero, ScoreIndicator, text); stacked or horizontal orientation, 1–4 columns, three densities.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/key-value-list/key-value-list.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/key-value-list/key-value-list.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "score-indicator",
    type: "registry:ui",
    category: "admin",
    description:
      "Compact circular ring visualization for percentage / ratio metrics — health score, uptime, engagement. Auto-toned color mapping from the value/max ratio, three sizes, optional trailing or below denominator label, and an icon overlay for destructive / warning tones.",
    dependencies: [
      "class-variance-authority",
      "@phosphor-icons/react",
      "@loworbitstudio/visor-core",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/score-indicator/score-indicator.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/score-indicator/score-indicator.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "infographic-bar",
    type: "registry:ui",
    category: "admin",
    description:
      "Composable continuous stat-card band — lays out N stat-cards as a single infographic strip with outer-rounded/inner-square corners and hairline dividers, no full per-card borders. Theme-portable across bordered and borderless palettes.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "stat-card", "toggle-group"],
    files: [
      {
        path: "components/ui/infographic-bar/infographic-bar.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/infographic-bar/infographic-bar.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "stat-card",
    type: "registry:ui",
    category: "admin",
    description:
      "A compact dashboard metric card with label, value, delta, trend, and footer slots. Supports default, highlight, and compact variants with accessible delta announcements.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/stat-card/stat-card.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/stat-card/stat-card.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "stat-hero",
    type: "registry:ui",
    category: "admin",
    description:
      "Hero-scale animated metric banner with a 35/65 grid layout, large headline value, and an animated trendline (CSS stroke-dasharray). Respects prefers-reduced-motion and updates trendline color live via theme class swap.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/stat-hero/stat-hero.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/stat-hero/stat-hero.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "status-badge",
    type: "registry:ui",
    category: "admin",
    description:
      "A semantic wrapper over Badge that maps status names — service health (healthy, degraded, down), job lifecycle (running, pending, queued, idle, complete, failed), admin-ui events (live, warn, scheduled, sold, draft), and CRM pipeline stages (prospect, pitched, contracted, active, paused, completed, archived) — to visual variants with an optional colored indicator dot and pulse animation.",
    dependencies: ["class-variance-authority", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils", "badge"],
    files: [
      {
        path: "components/ui/status-badge/status-badge.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/status-badge/status-badge.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "status-dot",
    type: "registry:ui",
    category: "data-display",
    description:
      "A 6×6px tone-tinted indicator dot. Five tones (mint, warn, muted, danger, info) resolve from Visor semantic tokens. Composes inside badges, table rows, activity feed items, and inline status text. Decorative by default; supplying aria-label flips it into a labeled image.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/status-dot/status-dot.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/status-dot/status-dot.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "station-spectrum",
    type: "registry:ui",
    category: "visual-elements",
    description:
      "Animated N-station progress diagram with a hairline rail that draws on scroll-entry and dots that illuminate sequentially via CSS transition delays. Designed for 'process / phases / pipeline' marketing diagrams.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/station-spectrum/station-spectrum.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/station-spectrum/station-spectrum.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "theme-switcher",
    type: "registry:ui",
    category: "general",
    description:
      "A fixed-position pill switcher for theme and dark/light mode. Persists selections to localStorage; exposes an extras slot for hosting devtools chrome (e.g., SourceInspectorToggle). Generalized from the admin-v7-r1 reference; apps pass their own ThemeOption[] list.",
    dependencies: ["@loworbitstudio/visor-core"],
    files: [
      {
        path: "components/ui/theme-switcher/theme-switcher.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/theme-switcher/theme-switcher.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "animated-title",
    type: "registry:ui",
    description:
      "A title drawn word by word in CSS: each word rises, unblurs or settles its weight in turn, and screen readers read the whole title once.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/animated-title/animated-title.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/animated-title/animated-title.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "theme-toggle",
    type: "registry:ui",
    category: "general",
    description:
      "A round light/dark button. The icon going away turns and shrinks out as the other springs in. Controlled; keys off its own data-tone, so it works on any page.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/theme-toggle/theme-toggle.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/theme-toggle/theme-toggle.module.css",
        type: "registry:ui",
      },
    ],
  },
  // -------------------------------------------------------------------------
  // VI-427 layout primitives — Box, Stack, Inline, Grid, Container
  // -------------------------------------------------------------------------
  {
    name: "box",
    type: "registry:ui",
    category: "layout",
    description:
      "Universal layout wrapper for padding, margin, background, border, and border-radius via Visor design tokens. Token-typed props enforce design-system values; off-system literals are TypeScript errors.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/box/box.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/box/box.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "stack",
    type: "registry:ui",
    category: "layout",
    description:
      "Vertical flex container with token-driven gap, alignment, and `as` polymorphism. Supports responsive gap via the `{ base, sm, md, lg, xl }` map.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/stack/stack.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/stack/stack.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "inline",
    type: "registry:ui",
    category: "layout",
    description:
      "Horizontal flex container with token-driven gap, alignment, optional wrap, and `as` polymorphism. Horizontal counterpart to Stack.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/inline/inline.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/inline/inline.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "grid",
    type: "registry:ui",
    category: "layout",
    description:
      "CSS Grid wrapper with token-driven gap, responsive column count, and explicit `grid-template-columns` escape hatch.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/grid/grid.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/grid/grid.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "resizable-split",
    type: "registry:ui",
    category: "layout",
    description:
      "Two panes side by side with a draggable, keyboard-accessible divider: a minimum width per pane, a controlled or default size, and a divider drawn from theme tokens that keeps the pointer over an iframe.",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/resizable-split/resizable-split.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/resizable-split/resizable-split.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "scroll-hint",
    type: "registry:ui",
    category: "form",
    description:
      "A \"More Below\" pill pinned to a scroll box's bottom edge while there is more to scroll, and a useKeepGoing hook that scrolls to the next unanswered field and focuses it. A solid chip, or glass over a photo.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/scroll-hint/scroll-hint.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/scroll-hint/scroll-hint.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "container",
    type: "registry:ui",
    category: "layout",
    description:
      "Max-width centered wrapper for page content with token-driven horizontal padding. Sizes map to Visor responsive breakpoints (sm 640, md 768, lg 1024, xl 1280, full no limit).",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/container/container.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/container/container.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-picker",
    type: "registry:ui",
    category: "form",
    description:
      "An OKLCH-based color picker with a 2D lightness/chroma plane, hue slider, hex input, and optional preset chips. Renders inline or in a Radix Popover. Reuses the validated OKLCH engine from `@loworbitstudio/visor-theme-engine`.",
    dependencies: [
      "@radix-ui/react-popover",
      "@loworbitstudio/visor-theme-engine",
    ],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/color-picker/color-picker.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/color-picker/color-picker.module.css",
        type: "registry:ui",
      },
      {
        path: "components/ui/color-picker/oklch.ts",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "structured-prompt",
    type: "registry:ui",
    category: "form",
    description:
      "Inline mad-lib fill-in-the-blank card for structured elicitation flows. Compound: StructuredPrompt > StructuredPromptHeader (icon + uppercase eyebrow) | StructuredPromptBody (tall-line-height prose) | StructuredPromptSlot (filled or empty inline chip; button when interactive, span when display-only) | StructuredPromptHint (footer tertiary text).",
    dependencies: ["@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/structured-prompt/structured-prompt.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/structured-prompt/structured-prompt.module.css",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "conflict-banner",
    type: "registry:ui",
    category: "feedback",
    description:
      "Inline conflict detection and optimistic-rollback UI for concurrent edit scenarios. Surfaces a 409/ETag conflict inline within the affected record with Keep my version / Load latest actions and an optional collapsible diff view. Pairs with the useOptimisticMutation hook for a full pending → conflict → resolving → resolved state machine.",
    dependencies: ["@phosphor-icons/react", "@loworbitstudio/visor-core"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "components/ui/conflict-banner/conflict-banner.tsx",
        type: "registry:ui",
      },
      {
        path: "components/ui/conflict-banner/conflict-banner.module.css",
        type: "registry:ui",
      },
    ],
  },
]
