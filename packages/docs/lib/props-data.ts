export interface PropDef {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
}

export const propsData: Record<string, PropDef[]> = {
  alert: [
    {
      name: 'variant',
      type: "'default' | 'destructive' | 'success' | 'warning' | 'info'",
      default: "'default'",
      description: 'Semantic tone. Under appearance="soft", info draws as default.',
    },
    {
      name: 'appearance',
      type: "'default' | 'soft'",
      default: "'default'",
      description:
        'soft draws a tinted fill with no edge or shadow, a tone icon and the body in secondary ink. Inside data-glass="on" it draws on glass with a full outline, every tone in the glass ink.',
    },
    {
      name: 'icon',
      type: 'React.ReactElement<IconProps>',
      description:
        "soft only. Replaces the tone's default icon; drawn at --alert-icon-size (24px for the default note) and hidden from assistive tech.",
    },
    {
      name: 'role',
      type: 'string',
      default: "'alert'",
      description:
        'Defaults to alert. Under appearance="soft", defaults to alert for destructive and status for the rest.',
    },
  ],
  button: [
    {
      name: 'variant',
      type: "'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'",
      default: "'default'",
      description: 'Visual style variant of the button.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Size of the button, affecting height and padding.',
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description:
        'Merge props onto the immediate child element instead of rendering a <button>.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the button and applies reduced-opacity styling.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
    {
      name: 'gated',
      type: 'boolean',
      default: 'false',
      description:
        'Renders the button in a permission-gated state: visually dimmed (opacity 0.4), cursor not-allowed, and click handlers suppressed. Uses aria-disabled instead of native disabled so the button remains keyboard-focusable (required for the tooltip to be accessible).',
    },
    {
      name: 'gatedReason',
      type: 'string',
      description:
        "Explanation surfaced in an anchored tooltip when the button is gated. Only rendered when gated is also true. Requires a TooltipProvider ancestor. Example: \"You can't delete this — you're not an owner\".",
    },
    {
      name: 'onClick',
      type: 'React.MouseEventHandler<HTMLButtonElement>',
      description: 'Click event handler.',
    },
    {
      name: '...props',
      type: 'React.ButtonHTMLAttributes<HTMLButtonElement>',
      description: 'All standard HTML button attributes are forwarded.',
    },
  ],

  popover: [
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state of the popover.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback when the open state changes.',
    },
    {
      name: 'defaultOpen',
      type: 'boolean',
      default: 'false',
      description: 'Default open state for uncontrolled usage.',
    },
    {
      name: 'side',
      type: "'top' | 'right' | 'bottom' | 'left'",
      default: "'bottom'",
      description: 'Side of the trigger the popover appears on (on PopoverContent).',
    },
    {
      name: 'align',
      type: "'start' | 'center' | 'end'",
      default: "'center'",
      description: 'Alignment of the popover content relative to the trigger (on PopoverContent).',
    },
    {
      name: 'sideOffset',
      type: 'number',
      default: '4',
      description: 'Distance in pixels between the trigger and the popover (on PopoverContent).',
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description: 'On PopoverTrigger — merges props onto the immediate child element instead of rendering a <button>.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto PopoverContent.',
    },
  ],

  'context-menu': [
    {
      name: 'variant',
      type: "'default' | 'destructive'",
      default: "'default'",
      description: 'Visual style of ContextMenuItem — use "destructive" for dangerous actions.',
    },
    {
      name: 'inset',
      type: 'boolean',
      default: 'false',
      description: 'Adds left padding to ContextMenuItem, ContextMenuLabel, or ContextMenuSubTrigger to align with items that have icons.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the menu item, making it non-interactive and visually muted.',
    },
    {
      name: 'checked',
      type: 'boolean | "indeterminate"',
      description: 'Controlled checked state for ContextMenuCheckboxItem.',
    },
    {
      name: 'onCheckedChange',
      type: '(checked: boolean) => void',
      description: 'Callback when the checked state of a ContextMenuCheckboxItem changes.',
    },
    {
      name: 'value',
      type: 'string',
      description: 'Value for ContextMenuRadioItem. The selected value is managed by ContextMenuRadioGroup.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Callback on ContextMenuRadioGroup when the selected radio value changes.',
    },
    {
      name: 'onSelect',
      type: '(event: Event) => void',
      description: 'Callback when a ContextMenuItem is selected. Call event.preventDefault() to keep the menu open.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'fullscreen-overlay': [
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state of the overlay.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback when the open state changes.',
    },
    {
      name: 'fullbleed',
      type: 'boolean',
      default: 'false',
      description: 'Removes all inner padding on FullscreenOverlayContent, allowing content to fill the entire viewport edge-to-edge.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'Content to render inside FullscreenOverlayContent.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto FullscreenOverlayContent.',
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description: 'On FullscreenOverlayTrigger — merges props onto the immediate child element instead of rendering a <button>.',
    },
  ],

  'hover-card': [
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state of the hover card.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback when the open state changes.',
    },
    {
      name: 'openDelay',
      type: 'number',
      default: '700',
      description: 'Milliseconds to wait before opening on hover.',
    },
    {
      name: 'closeDelay',
      type: 'number',
      default: '300',
      description: 'Milliseconds to wait before closing after hover ends.',
    },
    {
      name: 'side',
      type: "'top' | 'right' | 'bottom' | 'left'",
      default: "'bottom'",
      description: 'Side of the trigger the card appears on (on HoverCardContent).',
    },
    {
      name: 'align',
      type: "'start' | 'center' | 'end'",
      default: "'center'",
      description: 'Alignment of the card relative to the trigger (on HoverCardContent).',
    },
    {
      name: 'sideOffset',
      type: 'number',
      default: '4',
      description: 'Distance in pixels between the trigger and the card (on HoverCardContent).',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto HoverCardContent.',
    },
  ],

  toast: [
    {
      name: 'position',
      type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
      default: "'bottom-right'",
      description: 'Where toasts appear on screen.',
    },
    {
      name: 'duration',
      type: 'number',
      default: '4000',
      description: 'Default duration in milliseconds before a toast auto-dismisses.',
    },
    {
      name: 'richColors',
      type: 'boolean',
      default: 'false',
      description: 'Enables colored backgrounds for different toast types.',
    },
  ],

  banner: [
    {
      name: 'intent',
      type: "'info' | 'warning' | 'error' | 'success' | 'neutral'",
      default: "'info'",
      description: 'Semantic intent that controls the banner color scheme.',
    },
    {
      name: 'position',
      type: "'inline' | 'sticky'",
      default: "'inline'",
      description: 'Whether the banner flows inline or sticks to the viewport.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'offline-banner': [
    {
      name: 'networkState',
      type: "'online' | 'offline' | 'reconnecting' | 'restored'",
      required: true,
      description:
        "Current network state. 'online' renders nothing; 'offline' shows the banner with a Retry button; 'reconnecting' shows a spinner; 'restored' shows a brief success confirmation before auto-dismissing.",
    },
    {
      name: 'onRetry',
      type: '() => void',
      description:
        "Called when the user presses the Retry button (offline state only). Typically wired to the `retry` function from `useNetworkStatus()`.",
    },
    {
      name: 'offlineLabel',
      type: 'string',
      default: '"You\'re offline" ("Offline" for the pill)',
      description: 'Text shown in the offline state.',
    },
    {
      name: 'reconnectingLabel',
      type: 'string',
      default: '"Reconnecting…"',
      description: 'Text shown in the reconnecting state.',
    },
    {
      name: 'restoredLabel',
      type: 'string',
      default: '"Back online"',
      description: 'Text shown in the restored state.',
    },
    {
      name: 'retryLabel',
      type: 'string',
      default: '"Retry"',
      description: 'Label for the retry button.',
    },
    {
      name: 'variant',
      type: "'banner' | 'pill'",
      default: "'banner'",
      description:
        'Draws the full-width sticky bar, or a compact inline pill for a top bar. The pill is solid by default and reads the glass layer inside `data-glass="on"`.',
    },
    {
      name: 'detail',
      type: 'React.ReactNode',
      description:
        'Shown after the label as `· {detail}`, lighter, for example "saved 9PM". With a detail the root drops its `aria-label`, so the status reads the whole text.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the banner element.',
    },
  ],

  'radio-group': [
    {
      name: 'value',
      type: 'string',
      description: 'Controlled value of the selected radio item.',
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: 'Default selected value for uncontrolled usage.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Callback when the selected value changes.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all radio items in the group.',
    },
    {
      name: 'variant',
      type: "'default' | 'card' | 'stepped'",
      default: "'default'",
      description: 'default draws a dot beside a label; card draws each item as a card with icon, title and description; stepped draws one row of equal tiles in a well, each an icon over a label.',
    },
    {
      name: 'size',
      type: "'default' | 'compact'",
      default: "'default'",
      description: 'Stepped variant only. compact sets the tile labels at 10px instead of 11px.',
    },
  ],

  'reach-rings': [
    { name: 'levels', type: 'number', required: true, description: 'How many rings, the filled core included.' },
    { name: 'value', type: 'number', required: true, description: 'How far the reach goes: 0 (the core alone) to levels - 1 (every ring). value + 1 rings are lit, from the centre out; -1 lights none.' },
    { name: 'icon', type: 'ReactNode', description: 'The glyph in the core, passed in by the consumer.' },
    { name: 'size', type: "'default' | 'compact'", default: "'default'", description: 'default is 148px across; compact is 112px.' },
  ],

  'billing-slider': [
    { name: 'value', type: 'number', required: true, description: 'What it bills. Controlled.' },
    { name: 'onValueChange', type: '(value: number) => void', required: true, description: 'Called while dragging and on every key step.' },
    { name: 'onValueCommit', type: '(value: number) => void', description: 'Enter, or releasing the thumb after a drag. Arrow keys never commit.' },
    { name: 'savedValue', type: 'number', description: 'The last saved value. Escape returns the thumb here.' },
    { name: 'min', type: 'number', required: true, description: 'The floor. Nothing below it.' },
    { name: 'max', type: 'number', required: true, description: "The track's end, computed by the caller (as far as the ceiling allows)." },
    { name: 'step', type: 'number', default: '0.25', description: 'The arrow step. Shift + arrows step four times it (an hour).' },
    {
      name: 'marks',
      type: '{ value: number; label?: ReactNode; hatchPast?: boolean }[]',
      default: '[]',
      description: 'Notches across the track. A mark is not a stop. `label` writes text before its value in the labels row; past the mark with `hatchPast` the filled range stripes.',
    },
    {
      name: 'evidence',
      type: '{ value: number; agent?: number; proposed?: number }',
      description: 'Worked hours: a solid strip along the foot and a tick at its end. `agent` extends it dotted and moves the tick (leave it off when agent time does not count); `proposed` extends it pale with a dashed tick. A tick past `max` becomes an arrow at the end.',
    },
    { name: 'gap', type: 'boolean', default: 'false', description: 'Stripe the gap between the thumb and the evidence tick, in `--billing-slider-gap-color` (Emerald on Paper, money at stake).' },
    { name: 'hue', type: 'number', description: 'A Paper project-hue angle (75 to 339). Reads `--paper-hue-<angle>-fill-strong` (the fill) and `-ink` (the thumb ring, evidence, ticks and stripes).' },
    { name: 'size', type: '"md" | "lg"', default: '"md"', description: '`md` is the 40px row track; `lg` is the 56px hero track.' },
    { name: 'status', type: '"saving" | "failed"', description: '`saving` pulses the thumb. On `failed`, put `value` back to `savedValue`.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Turns off the pointer and the keys and dims the thumb ring.' },
    { name: 'formatValue', type: '(value: number) => string', default: 'String', description: 'Formats a value for the bubble and the labels row.' },
    { name: 'valueText', type: '(value: number) => string', description: '`aria-valuetext`: the formatted value and its amount. Defaults to `formatValue`.' },
    { name: 'minLabel', type: 'ReactNode', description: 'Text before the floor\'s value ("Low").' },
    { name: 'maxLabel', type: 'ReactNode', description: 'Text before the end\'s value ("Ceiling allows").' },
  ],

  slider: [
    {
      name: 'value',
      type: 'number[]',
      description: 'Controlled value(s). Use an array for range sliders.',
    },
    {
      name: 'defaultValue',
      type: 'number[]',
      description: 'Default value(s) for uncontrolled usage.',
    },
    {
      name: 'min',
      type: 'number',
      default: '0',
      description: 'Minimum value.',
    },
    {
      name: 'max',
      type: 'number',
      default: '100',
      description: 'Maximum value.',
    },
    {
      name: 'step',
      type: 'number',
      default: '1',
      description: 'Step increment between values.',
    },
    {
      name: 'onValueChange',
      type: '(value: number[]) => void',
      description: 'Callback when the value changes.',
    },
  ],

  'bottom-nav': [
    {
      name: 'items',
      type: '{ label: string; icon: BottomNavIcon; href?: string; onSelect?: (e) => void; active?: boolean; mark?: boolean | number; markLabel?: string; group?: string; key?: string }[]',
      required: true,
      description: 'The destinations, in order. `href` renders a link, otherwise a button. `active` sets aria-current="page" and fills the icon. `mark` draws an unread dot (a number goes into the accessible name, never onto the dot). `group` draws a hairline before the first destination of a new group.',
    },
    {
      name: 'showLabels',
      type: 'boolean',
      default: 'false',
      description: 'Show each label under its icon. Otherwise the label is visually hidden and still names the destination.',
    },
    {
      name: 'fixed',
      type: 'boolean',
      default: 'true',
      description: 'Pin to the foot of the viewport and publish --bottom-nav-height on the document root. `false` lays the bar out in flow.',
    },
  ],

  'scroll-hint': [
    { name: 'boxRef', type: 'RefObject<HTMLElement | null>', required: true, description: 'The scroll box the hint sits in. Render the hint as its last child.' },
    { name: 'keepGoing', type: 'KeepGoing', required: true, description: 'What useKeepGoing returns for the same box. `more` shows the pill; a click calls `go()`, or pages the box down by 0.8 of its height.' },
    { name: 'label', type: 'ReactNode', default: '"More Below"', description: "The pill's words." },
  ],

  'option-cards': [
    {
      name: 'options',
      type: '{ label: ReactNode; detail?: ReactNode; pros?: ReactNode[]; cons?: ReactNode[]; recommended?: boolean; footnote?: ReactNode }[]',
      required: true,
      description: 'Two to four options, lettered A to D in order. Only the first option with recommended is marked.',
    },
    {
      name: 'value',
      type: 'number | null',
      description: "Controlled selection, the picked option's index.",
    },
    {
      name: 'defaultValue',
      type: 'number | null',
      default: 'null',
      description: 'Uncontrolled initial selection.',
    },
    {
      name: 'onValueChange',
      type: '(index: number) => void',
      description: "Fires with the picked option's index.",
    },
  ],
  'segmented-control': [
    {
      name: 'options',
      type: '{ value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }[]',
      required: true,
      description: 'The segments, in order. Each takes an optional icon and a disabled flag.',
    },
    {
      name: 'value',
      type: 'string',
      description: 'Controlled value. One option is always on.',
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: 'Uncontrolled initial value. Falls back to the first enabled option.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Fires with the new value. Never fires with an empty string: clicking the active segment keeps it.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Segment height and type size, passed through to ToggleGroup.',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      default: 'false',
      description: 'Equal-width segments spanning the container (the list-filter treatment).',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables every segment.',
    },
  ],

  'toggle-group': [
    {
      name: 'type',
      type: "'single' | 'multiple'",
      required: true,
      description: 'Whether one or multiple items can be active at once.',
    },
    {
      name: 'variant',
      type: "'default' | 'outline' | 'option'",
      default: "'default'",
      description: 'Visual style variant of the toggle group. option draws full-width tap-to-pick rows with a lettered key and, in a multiple group, a check box.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Size of the toggle items. The option variant ignores it.',
    },
    {
      name: 'columns',
      type: '1 | 2',
      default: '1',
      description: 'Option variant only: 2 lays the rows out in a two-column grid.',
    },
    {
      name: 'shortcuts',
      type: 'boolean',
      default: 'false',
      description: 'Pressing A, B, C… while focus is in the group picks the item at that position.',
    },
    {
      name: 'value',
      type: 'string | string[]',
      description: 'Controlled active value(s).',
    },
    {
      name: 'onValueChange',
      type: '(value: string | string[]) => void',
      description: 'Callback when the active value changes.',
    },
  ],

  combobox: [
    {
      name: 'inputValue',
      type: 'string',
      description: 'Controlled value of the search input.',
    },
    {
      name: 'onInputChange',
      type: '(value: string) => void',
      description: 'Callback when the input value changes.',
    },
    {
      name: 'value',
      type: 'string',
      description: 'Controlled selected value.',
    },
    {
      name: 'onSelect',
      type: '(value: string) => void',
      description: 'Callback when an item is selected.',
    },
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state of the dropdown.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback when the open state changes.',
    },
  ],

  table: [
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names for the table element.',
    },
    {
      name: 'scope',
      type: "'col' | 'row'",
      default: "'col'",
      description: 'Scope attribute for TableHead cells.',
    },
  ],

  accordion: [
    {
      name: 'type',
      type: "'single' | 'multiple'",
      required: true,
      description: 'Whether one or multiple items can be expanded at once.',
    },
    {
      name: 'collapsible',
      type: 'boolean',
      default: 'false',
      description: 'When type is "single", allows closing the open item.',
    },
    {
      name: 'value',
      type: 'string | string[]',
      description: 'Controlled expanded item value(s).',
    },
    {
      name: 'defaultValue',
      type: 'string | string[]',
      description: 'Default expanded item value(s) for uncontrolled usage.',
    },
  ],

  collapsible: [
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback when the open state changes.',
    },
    {
      name: 'defaultOpen',
      type: 'boolean',
      default: 'false',
      description: 'Default open state for uncontrolled usage.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Prevents opening or closing.',
    },
  ],

  navbar: [
    {
      name: 'variant',
      type: "'default' | 'transparent' | 'bordered'",
      default: "'default'",
      description: 'Visual style variant of the navbar.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
    {
      name: '...props (NavbarContent)',
      type: 'align?: "start" | "center" | "end"',
      default: "'start'",
      description: 'Alignment of NavbarContent children. Pass as prop on NavbarContent.',
    },
    {
      name: '...props (NavbarLink)',
      type: 'isActive?: boolean',
      default: 'false',
      description: 'Marks a NavbarLink as the current page. Sets aria-current="page".',
    },
  ],

  'fidelity-mirror': [
    {
      name: 'title',
      type: 'string',
      required: true,
      description: "The compared surface's name — the header title (e.g. a component or screen name).",
    },
    {
      name: 'design',
      type: 'FidelitySource',
      required: true,
      description:
        'The DESIGN source (left pane) — the pure-HTML design. Renders `content` when present, else an <img> (image) or a live-route/external <iframe> from `src`. Carries an optional pane label + mono meta.',
    },
    {
      name: 'built',
      type: 'FidelitySource',
      required: true,
      description:
        'The BUILT source (right pane) — the Visor-TSX render, or a device-framed screenshot for native/flutter. Same shape as design; the built pane also draws the numbered delta callouts.',
    },
    {
      name: 'verdict',
      type: "'match' | 'drift' | 'fail'",
      required: true,
      description:
        'The diff verdict — tints the status pill (the diff indicator). match → success, drift → warning, fail → destructive.',
    },
    {
      name: 'platform',
      type: "'web' | 'native' | 'flutter' | 'external'",
      default: "'web'",
      description:
        'Platform of the built surface. Drives the built-side renderer and the header chip (web live route, native/flutter device bezel, external artifact).',
    },
    {
      name: 'mode',
      type: "'split' | 'overlay'",
      default: "'split'",
      description:
        'Initial compare presentation — split (design-left / built-right) or overlay (drag-to-reveal slider). The header toggle switches in place.',
    },
    {
      name: 'score',
      type: 'string',
      description: 'Optional score/summary string on the status pill (e.g. "99.4%", "3 deltas").',
    },
    {
      name: 'deltas',
      type: 'FidelityDelta[]',
      description:
        'Enumerated drifts — each renders a numbered callout on the built side (when it carries a position) and a classed legend row (radius | color | spacing | type | align). Omit → no callouts or legend.',
    },
    {
      name: 'bleed',
      type: 'boolean',
      default: 'true',
      description:
        'Widescreen full-bleed layout — the compare spans the viewport so each pane is ~50vw. Under 768px the panes stack design-over-built.',
    },
    {
      name: 'overlayPosition',
      type: 'number',
      default: '55',
      description: 'Initial overlay reveal position (0–100), the percent of the design source shown from the left before the seam.',
    },
    {
      name: 'onModeChange',
      type: "(mode: 'split' | 'overlay') => void",
      description: 'Notified when the compare mode toggles via the header segmented control.',
    },
    {
      name: 'onDiff',
      type: '(result: DiffResult) => void',
      description: "Receives the pixel diff of design vs built from the shared capture-pair engine (lib/capture-diff.ts, also BeforeAfterCompare's Diff mode). Runs only when both sides render as images; the captures must be same-origin or served with CORS. Draws nothing, so a caller can derive verdict and score from it.",
    },
  ],
  'decision-dock': [
    {
      name: 'kind',
      type: "'approve' | 'pick' | 'run'",
      default: "'approve'",
      description: 'The answer buttons: Needs Work with Approve (A), Send X (Enter) or I Ran It (R).',
    },
    {
      name: 'label',
      type: 'ReactNode',
      description: "The item's short name, drawn bold before the question (a ticket ID, for example).",
    },
    {
      name: 'question',
      type: 'ReactNode',
      description: 'The question being answered.',
    },
    {
      name: 'choice',
      type: 'string | null',
      default: 'null',
      description: "pick only: the chosen option's short name. Unset, Send is disabled and shows no key.",
    },
    {
      name: 'onAnswer',
      type: '(verdict: string, note?: string) => void',
      description: 'Called once with the verdict line and, for Needs Work, the note.',
    },
    {
      name: 'sentText',
      type: 'ReactNode',
      default: "'Your answer is in.'",
      description: "The sent state's line after the verdict.",
    },
    {
      name: 'onAdvance',
      type: '() => void',
      description: "Called when the sent state's progress bar fills: move to the next item.",
    },
  ],

  'doc-frame': [
    {
      name: 'manifest',
      type: 'DocsManifest',
      required: true,
      description:
        'The parsed manifest (docs[], optional products[], optional brand text, optional dispositions) — the single input everything derives from.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      required: true,
      description: 'The doc content, rendered in the content wrapper below the nav.',
    },
    {
      name: 'logo',
      type: 'React.ReactNode',
      description:
        "The brand slot. Any node — an <img> of an SVG, an inline <svg>, or a full component. Resolution order: explicit logo → the active theme's brand logo SVG (mode-aware via --brand-logo) → the manifest brand text.",
    },
    {
      name: 'activeProduct',
      type: 'string',
      description:
        'Which product group is expanded (the accordion). Defaults to the route\'s product, else the first product in the roster. Absent roster → single-product mode.',
    },
    {
      name: 'currentPath',
      type: 'string',
      description:
        'The active route for active-state. Next consumers pass usePathname(); a static page passes location.pathname. Defaults to window.location.pathname in the browser, or "/" during SSR.',
    },
    {
      name: 'theme',
      type: 'string',
      description:
        'A Visor theme class name applied to the shell root, scoping all doc-shell CSS variables. Defaults to the app\'s ambient theme.',
    },
  ],
  'doc-nav': [
    {
      name: 'docs',
      type: 'DocEntry[]',
      required: true,
      description:
        'The manifest slice for the active view (Shared + product-scoped), pre-filtered by DocFrame. Each DocEntry carries order, label, href, and optional kind/scope/group/tier/external.',
    },
    {
      name: 'currentPath',
      type: 'string',
      required: true,
      description:
        'The active route (or static location.pathname). Resolves the active pill (aria-current="page") and auto-expands its group.',
    },
    {
      name: 'activeProduct',
      type: 'string',
      description:
        'Which product group is open (the accordion). Absent → single-product mode with no accordion.',
    },
    {
      name: 'onProductToggle',
      type: '(id: string) => void',
      description:
        'Accordion callback — the parent expands a product group and collapses the sibling by swapping activeProduct. Absent → plain, independently expandable links (static-doc mode).',
    },
    {
      name: 'pinnedGroups',
      type: 'string[]',
      default: '["shared"]',
      description: 'Group ids that stay open regardless of the accordion.',
    },
    {
      name: 'defaultCollapsed',
      type: 'boolean',
      default: 'true',
      description:
        'Whether non-active, non-pinned groups start collapsed — the anti-wall rule.',
    },
  ],
  'section-nav': [
    {
      name: 'label',
      type: 'React.ReactNode',
      required: true,
      description: "The item's visible label text.",
    },
    {
      name: 'href',
      type: 'string',
      description:
        'Destination URL, applied directly when not using asChild.',
    },
    {
      name: 'icon',
      type: 'Icon',
      description: 'Leading Phosphor icon component (e.g. UsersIcon).',
    },
    {
      name: 'count',
      type: 'number',
      description:
        'Optional trailing count pill value. 0 is rendered; undefined hides the pill.',
    },
    {
      name: 'isActive',
      type: 'boolean',
      default: 'false',
      description:
        'Marks the item as the current section — text-primary, 2px primary underline, primary-tinted count pill, and aria-current="page".',
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description:
        "Merge the item's chrome onto the immediate child element instead of rendering an <a>. Use with next/link.",
    },
  ],

  pagination: [
    {
      name: 'isActive',
      type: 'boolean',
      default: 'false',
      description: 'Marks a PaginationLink as the current page. Sets aria-current="page".',
    },
    {
      name: 'size',
      type: "'default' | 'sm' | 'lg'",
      default: "'default'",
      description: 'Size of PaginationLink buttons.',
    },
    {
      name: 'href',
      type: 'string',
      required: true,
      description: 'URL for the pagination anchor link.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  command: [
    {
      name: 'value',
      type: 'string',
      description: 'Controlled selected value.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Callback when the selected value changes.',
    },
    {
      name: 'filter',
      type: '(value: string, search: string) => number',
      description: 'Custom filter function. Return 1 for a match, 0 for no match.',
    },
    {
      name: 'shouldFilter',
      type: 'boolean',
      default: 'true',
      description: 'Whether cmdk should filter items internally. Set to false for async/server-side filtering.',
    },
    {
      name: 'loop',
      type: 'boolean',
      default: 'false',
      description: 'When true, keyboard navigation wraps from the last item back to the first.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'code-block': [
    {
      name: 'code',
      type: 'string',
      required: true,
      description: 'The raw code string to display.',
    },
    {
      name: 'language',
      type: 'string',
      description: 'Language label displayed as a badge in the header.',
    },
    {
      name: 'showLineNumbers',
      type: 'boolean',
      default: 'false',
      description: 'Show line numbers alongside the code.',
    },
    {
      name: 'showCopyButton',
      type: 'boolean',
      default: 'true',
      description: 'Show a copy-to-clipboard button in the header.',
    },
    {
      name: 'title',
      type: 'string',
      description: 'Optional title (e.g., filename) displayed in the header.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'Pre-highlighted content to render instead of raw code lines.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'animated-title': [
    {
      name: 'text',
      type: 'string',
      description: 'The title. Split into words on single spaces.',
    },
    {
      name: 'as',
      type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'",
      default: "'h2'",
      description: 'The element to render.',
    },
    {
      name: 'animation',
      type: "'rise' | 'blur' | 'weight'",
      default: "'blur'",
      description: 'How each word arrives: up out of a mask, up into focus, or from light to settled weight.',
    },
    {
      name: 'format',
      type: '(word: string) => ReactNode',
      description: 'Draws each word, for example swapping hyphens for dashes.',
    },
    {
      name: 'play',
      type: 'boolean',
      default: 'true',
      description: "false holds every word on its first frame. Replay by changing the component's key.",
    },
    {
      name: 'delay',
      type: 'number',
      default: '0',
      description: 'Milliseconds before the first word starts. Sets --animated-title-delay.',
    },
  ],

  heading: [
    {
      name: 'level',
      type: '1 | 2 | 3 | 4 | 5 | 6',
      default: '2',
      description: 'Semantic heading level, controls which HTML element is rendered (h1–h6).',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
      description: 'Visual size override. Auto-mapped from level if not set.',
    },
    {
      name: 'weight',
      type: "'normal' | 'medium' | 'semibold' | 'bold'",
      default: "'semibold'",
      description: 'Font weight of the heading.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'specimen-card': [
    {
      name: 'context',
      type: 'string',
      required: true,
      description: 'Context token label (e.g. "error", "empty", "loading"). Rendered uppercase in the label row.',
    },
    {
      name: 'feel',
      type: 'string',
      description: 'Italic feel descriptor pairing the context (e.g. "warm, accountable").',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'challenge-card': [
    {
      name: 'icon',
      type: 'ReactNode | null',
      description: 'ChallengeCardHeader: override the default Flag icon (null suppresses it). ChallengeCardAction: optional leading icon — primary defaults to a Check icon.',
    },
    {
      name: 'variant',
      type: "'primary' | 'ghost'",
      default: "'primary'",
      description: 'ChallengeCardAction style — "primary" is the filled warning-toned action, "ghost" is transparent with a border.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto any sub-component.',
    },
  ],

  composer: [
    {
      name: 'value',
      type: 'string',
      description: 'Controlled value of the composer field.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Called when the field value changes (controlled mode).',
    },
    {
      name: 'onSubmit',
      type: '(value: string) => void',
      description: 'Called when the field is submitted — Enter key or the send button. Shift+Enter inserts a newline instead.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all interactive children (field, tool buttons, send).',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "'Message…'",
      description: 'ComposerField: placeholder text.',
    },
    {
      name: 'icon',
      type: 'ReactNode',
      required: true,
      description: 'ComposerToolButton: Phosphor icon element rendered inside the button.',
    },
    {
      name: 'aria-label',
      type: 'string',
      required: true,
      description: 'ComposerToolButton: accessible label (required — the button is icon-only).',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto any sub-component.',
    },
  ],

  'structured-prompt': [
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root card.',
    },
  ],

  'structured-prompt-header': [
    {
      name: 'icon',
      type: 'ReactNode',
      description: 'Phosphor icon rendered before the eyebrow label.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'structured-prompt-slot': [
    {
      name: 'filled',
      type: 'boolean',
      default: 'false',
      description: 'Renders the filled (accent-tinted) chip treatment; otherwise the empty (dashed, muted) treatment.',
    },
    {
      name: 'onClick',
      type: '() => void',
      description: 'When provided, the slot renders as a <button> with a focus ring; without it, an inline <span>.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'layer-chart': [
    { name: 'data', type: 'LayerNode', required: true, description: 'The tree. Each node has an `id` (unique across the tree) and a `name`, and optionally `ref`, `layer` (names its row in the gutter), `value`, `hue`, `kind`, `today`, `sub` (the sub line) and `children`. `hue` and `kind` pass down to the children.' },
    { name: 'measure', type: '(node: LayerNode) => number | undefined', default: '(node) => node.value', description: 'Reads a node\'s value in the current measure. Undefined on a parent sums its children; zero leaves the chart. Pass another accessor to re-measure the same shapes.' },
    { name: 'focusId', type: 'string', description: 'The open block (controlled).' },
    { name: 'defaultFocusId', type: 'string', description: 'The block open at first (uncontrolled). Defaults to the root.' },
    { name: 'onFocusChange', type: "(id: string, node: LayerNode, reason: 'open' | 'up' | 'more') => void", description: 'Called when a block opens: a click or `Enter` (`open`), `Esc` or a click on the focus row (`up`), or a "+n" block, which opens its parent (`more`).' },
    { name: 'format', type: '(value: number, info: { node: LayerNode; short: boolean }) => string', default: 'two decimals at most', description: 'Formats a value. `short` is the number alone, drawn on thin blocks.' },
    { name: 'renderBlock', type: "(node: LayerNode, info: { role: 'kids' | 'gkids'; width: number }) => ReactNode", description: 'Content at the foot of a block over 120px wide one layer down (and two layers down at desk width): an estimate Meter in a package block.' },
    { name: 'renderCard', type: '(node: LayerNode, info: { value: number; share?: number; more?: LayerNode[] }) => ReactNode', description: 'The hover card\'s content. Defaults to the name, the layer, the value and the share of the parent.' },
    { name: 'band', type: '{ value: (node) => number | undefined; label?: string; format?: (v: number) => string; note?: (layer: string) => ReactNode }', description: 'An optional paler band under every row where `value` returns a number (agent time), labelled `"{label} {format(v)}"` on wide blocks. `note` writes one line under the first row below the focus without the band.' },
    { name: 'aria-label', type: 'string', default: '"Layers"', description: 'Names the group of rows.' },
  ],

  'span-strip': [
    { name: 'spans', type: "{ kind: 'attended' | 'call' | 'agent'; start: number; end: number }[]", required: true, description: 'The day\'s spans, in minutes after midnight. Each is cut into cells of `cell` minutes.' },
    { name: 'lanes', type: "{ label: string; kinds: SpanKind[] }[]", default: '"You" (attended, call) and "Agent" (agent)', description: 'One lane per row. A lane of agent time alone is drawn thinner. The Agent lane is left out by default when there are no agent spans.' },
    { name: 'hue', type: "number | 'tide'", description: 'The project\'s hue: a Paper project-hue angle, or `"tide"`.' },
    { name: 'cell', type: 'number', default: '5', description: 'Minutes per cell.' },
    { name: 'tickEvery', type: 'number', default: '120', description: 'Minutes between axis labels.' },
    { name: 'kindLabels', type: 'Partial<Record<SpanKind, string>>', description: 'The legend\'s word for each kind (Attended, Call, Agent).' },
    { name: 'formatHours', type: '(hours: number) => string', default: '"{n} h"', description: 'Formats a total for the legend and the lanes\' names.' },
  ],

  'progress-ring': [
    { name: 'value', type: 'number', required: true, description: 'How far, 0 to 100. The ring never draws less than it already has; start a new load with a new key. A rise of more than 2 points eases over the jump duration; smaller rises draw at once.' },
    { name: 'label', type: 'string', required: true, description: 'What is loading, in the person\'s words. The progressbar\'s name; shown under the ring with showLabel and announced through a role="status".' },
    { name: 'showLabel', type: 'boolean', default: 'false', description: 'Show the label under the ring.' },
    { name: 'note', type: 'ReactNode', description: 'A second line under the label (a slow or stalled load), announced with it.' },
    { name: 'showValue', type: 'boolean', default: 'true', description: 'The percentage in the middle.' },
    { name: 'state', type: "'loading' | 'done' | 'failed'", default: "'loading'", description: 'done closes the arc, then grows a touch and fades. failed drains the arc, holds it where it stopped and shows a warning mark.' },
    { name: 'ticks', type: 'number[]', description: 'Where each step ends, 0 to 1: a notch cut through the track at each.' },
    { name: 'delay', type: 'number', description: 'Fade in only after this many ms, so a quick load never flashes the ring.' },
    { name: 'jumpDuration', type: 'number', description: 'A jump\'s ease, in ms. Overrides --progress-ring-jump-duration (--motion-duration-300).' },
    { name: 'easing', type: '(k: number) => number', default: 'inOutQuad', description: 'The jump\'s easing, 0 to 1 in and out.' },
    { name: 'size', type: 'number', description: 'Diameter in px. Overrides --progress-ring-size (160px).' },
    { name: 'stroke', type: 'number', description: 'Arc stroke in px. Overrides --progress-ring-stroke (8px).' },
    { name: 'trackWidth', type: 'number', description: 'Track width in px. Overrides --progress-ring-track-width (the stroke).' },
    { name: 'colors', type: 'string[]', description: 'Gradient stops, start to head; one colour is solid. Overrides --progress-ring-from / -via / -to.' },
    { name: 'trackColor', type: 'string', description: 'Overrides --progress-ring-track.' },
    { name: 'gradient', type: "'conic' | 'linear' | 'solid'", default: "'conic'", description: 'conic stretches the stops along the arc, so the head always carries the last colour; linear lays them across the ring at angle.' },
    { name: 'angle', type: 'number', description: 'A linear gradient\'s angle, in degrees.' },
    { name: 'cap', type: "'round' | 'flat'", default: "'round'", description: 'The arc\'s ends.' },
    { name: 'blur', type: 'number', description: 'Blur on the ring itself, in px.' },
    { name: 'trackBlur', type: 'number', description: 'Backdrop blur through the track, in px (a frosted track over a photo).' },
  ],

  'proportion-bar': [
    {
      name: 'parts',
      type: "{ label: string; value: number; fill?: string | 'hatched' | 'striped' | 'alert' }[]",
      required: true,
      description: 'The parts, left to right. A part of zero or less is left out of the bar and kept in the legend. Without `fill` a part takes --proportion-bar-fill-1 to -4 by position; any other string is its CSS background.',
    },
    {
      name: 'size',
      type: "'default' | 'thin'",
      default: "'default'",
      description: 'Bar height: 30px for a main balance, 8px inside a card.',
    },
    {
      name: 'legend',
      type: 'boolean',
      default: 'false',
      description: 'Draw the legend row under the bar: swatch, label, value. The alert part reads in --proportion-bar-alert-text.',
    },
    {
      name: 'formatValue',
      type: '(value: number) => string',
      default: 'String',
      description: 'Formats every value in the legend, the summary and the part tooltips.',
    },
    {
      name: 'summary',
      type: 'string',
      description: 'The accessible text of the bar (a role="img"). Defaults to "186.5 h: On a package 92.25 h, …".',
    },
  ],

  meter: [
    { name: 'value', type: 'number', required: true, description: 'What has been used.' },
    { name: 'max', type: 'number', required: true, description: "The limit: a contract's ceiling, a month's included hours." },
    {
      name: 'marks',
      type: "{ value: number; label?: ReactNode; caption?: ReactNode; align?: 'start' | 'center' | 'end'; variant?: 'tick' | 'limit'; threshold?: boolean; hideWhenNarrow?: boolean }[]",
      default: '[]',
      description: 'Ticks on the track. `threshold` is the heads-up point: once `value` reaches it the label figure turns weight 800. `label` and `caption` draw text under the tick; `hideWhenNarrow` hides that text under 30rem (the tick stays). `variant="limit"` draws a 3px ceiling.',
    },
    {
      name: 'zones',
      type: "{ from?: number; to: number; variant?: 'solid' | 'hatched' }[]",
      default: '[]',
      description: "Bands behind the fill in the hue's strong fill, solid or hatched (up to the low, then hatched to the high).",
    },
    {
      name: 'hue',
      type: 'number',
      description: 'A Paper project-hue angle (75 to 339). Reads `--paper-hue-<angle>-fill`, `-fill-strong` and `-ink`. For any other colour set `--meter-hue-fill`, `--meter-hue-fill-strong` and `--meter-hue-ink` yourself.',
    },
    { name: 'size', type: '"compact" | "contract"', default: '"compact"', description: '`compact` is the 10px row meter; `contract` is the 30px meter with a thinner used bar.' },
    {
      name: 'overflow',
      type: '"alert" | "ink"',
      default: '"alert"',
      description: 'How use past `max` draws: `alert` stripes it coral (unresolved hours), `ink` stripes it in ink (billable overage) and runs the fill through it.',
    },
    { name: 'scale', type: 'number', description: "The value at the track's right edge. Defaults to `max`, or 6% past `value` when it overflows. Pass one scale to line several meters up." },
    { name: 'children', type: 'ReactNode', description: 'The one-line label under the meter. Wrap the figure in `<strong>`; it names the meter for assistive tech.' },
  ],

  'segmented-progress': [
    {
      name: 'total',
      type: 'number',
      required: true,
      description: 'Total number of segments to render.',
    },
    {
      name: 'value',
      type: 'number',
      required: true,
      description: 'Count of completed segments — indices 0..value-1 render in the done state. With steps, the default for a step that sets no state.',
    },
    {
      name: 'steps',
      type: "{ label: ReactNode; state?: 'done' | 'current' | 'pending' | 'failed'; weight?: number; onSelect?: () => void; fill?: number }[]",
      description: 'One entry per step: a segment with its label under it. The bar is then aria-hidden and summary is read in its place; total and aria-label are not used. weight (default 1) is the step\'s share of the width; onSelect makes the step a button, for jumping back to a finished step; fill (0 to 1, default 0.55) is how far a current step is filled.',
    },
    {
      name: 'revealLabels',
      type: 'boolean',
      default: 'false',
      description: 'With steps, hides each pending label and fades it in when its step fills. Labels filled on first render show without animating.',
    },
    {
      name: 'summary',
      type: 'ReactNode',
      description: 'With steps, the visually hidden line a screen reader hears. Defaults to "Step 2 of 3: Bank Details", naming the failed, current or next step.',
    },
    {
      name: 'current',
      type: 'number',
      description: 'Optional 0-based index of the in-progress segment, rendered with the primary-to-muted gradient. Typically equals value.',
    },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: "'sm'",
      description: 'Segment height — 6px (sm) or 8px (md).',
    },
    {
      name: 'aria-label',
      type: 'string',
      required: true,
      description: 'Accessible name for the progress bar. Not used with steps.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  stepper: [
    {
      name: 'activeStep',
      type: 'number',
      default: '0',
      description: 'Zero-based index of the currently active step. All steps before this index are considered complete.',
    },
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Layout direction of the stepper. "vertical" stacks steps top-to-bottom.',
    },
    {
      name: 'variant',
      type: "'default' | 'prominent' | 'rail'",
      default: "'default'",
      description: 'Visual treatment. "default" is the standard step indicator for multi-step forms. "prominent" adds a primary-soft active-row tint, a concentric halo, a filled pulse dot in the active bullet, and a primary-tinted complete rail — use it vertically as a primary derivation spine or navigation surface. "rail" is a side list of form sections: each trigger is a row-wide button with a dot mark and its label (the children), the current mark stretches to a pill, and over a photo (data-glass="on") the ink is the glass ink in light, and the glass scrim ink (white) with its shadow in dark.',
    },
    {
      name: 'step',
      type: 'number',
      required: true,
      description: 'Zero-based step index passed to StepperItem and StepperTrigger. Used to auto-derive status.',
    },
    {
      name: 'status',
      type: "'complete' | 'active' | 'upcoming' | 'locked'",
      description: 'Explicit status override for StepperItem or StepperTrigger. Auto-derived from activeStep if omitted; "locked" is never auto-derived and must be set explicitly.',
    },
    {
      name: 'complete',
      type: 'boolean',
      default: 'false',
      description: 'Whether the StepperSeparator line renders in its completed style.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'rich-text': [
    {
      name: 'text',
      type: 'string',
      required: true,
      description: 'The markup: `*bold*`, `_italic_`, `[label](https://…)`, a blank line between paragraphs, a single newline for a line break, and `- ` at the start of a line for a list item. Everything else, HTML included, is plain text.',
    },
    {
      name: 'elements',
      type: 'boolean',
      default: 'false',
      description: 'Render bare `p`, `ul`, `li`, `a`, `b` and `i` with no classes, for a host that styles them. Off, paragraphs and lists are block spans (`role="list"`/`"listitem"`) and bold and italic are `strong` and `em`.',
    },
    {
      name: 'dashes',
      type: 'boolean',
      default: 'false',
      description: "Draw every en dash at en-dash width (Satoshi's runs as long as an em dash). Also exported as the `dashes(text)` function.",
    },
  ],

  text: [
    {
      name: 'as',
      type: "'p' | 'span' | 'div' | 'label'",
      default: "'p'",
      description: 'HTML element to render.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'eyebrow'",
      default: "'md'",
      description:
        'Font size of the text. `eyebrow` is an all-caps label laid out as a row for a leading dot or icon; it takes its weight and colour from the `--text-eyebrow-*` hooks unless `weight` or `color` is passed.',
    },
    {
      name: 'weight',
      type: "'normal' | 'medium' | 'semibold' | 'bold'",
      default: "'normal'",
      description: 'Font weight of the text.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'tertiary' | 'inherit'",
      default: "'primary'",
      description: 'Text color mapped to semantic color tokens.',
    },
    {
      name: 'leading',
      type: "'tight' | 'snug' | 'normal' | 'relaxed' | 'loose'",
      default: "'normal'",
      description: 'Line height of the text.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  timeline: [
    {
      name: 'status',
      type: "'complete' | 'active' | 'upcoming'",
      default: "'upcoming'",
      description: 'Status of a TimelineItem, controls dot and connector styling.',
    },
    {
      name: 'dateTime',
      type: 'string',
      description: 'Machine-readable date for TimelineTimestamp (HTML time element).',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  menubar: [
    {
      name: 'variant',
      type: "'default' | 'destructive'",
      default: "'default'",
      description: 'Visual style of MenubarItem. Use "destructive" for dangerous actions like delete.',
    },
    {
      name: 'inset',
      type: 'boolean',
      default: 'false',
      description: 'Adds left padding to align items that have no icon with items that do.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the menu item, preventing selection and applying reduced-opacity styling.',
    },
    {
      name: 'onSelect',
      type: '(event: Event) => void',
      description: 'Callback when the item is selected. Called on click or Enter key.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  carousel: [
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Scroll direction of the carousel.',
    },
    {
      name: 'opts',
      type: 'EmblaOptionsType',
      description: 'Embla Carousel options for fine-grained control.',
    },
    {
      name: 'plugins',
      type: 'EmblaPluginType[]',
      description: 'Embla Carousel plugins (e.g., autoplay, auto-scroll).',
    },
    {
      name: 'setApi',
      type: '(api: CarouselApi) => void',
      description: 'Callback to receive the Embla API instance.',
    },
  ],

  image: [
    {
      name: 'aspectRatio',
      type: "'square' | 'video' | 'portrait' | 'auto'",
      default: "'auto'",
      description: 'Preset aspect ratio for the image container.',
    },
    {
      name: 'fallback',
      type: 'ReactNode',
      description: 'Content shown when the image fails to load.',
    },
    {
      name: 'objectFit',
      type: "'cover' | 'contain' | 'fill' | 'none'",
      default: "'cover'",
      description: 'How the image fits within its container.',
    },
    {
      name: 'loading',
      type: "'eager' | 'lazy'",
      default: "'lazy'",
      description: 'Native browser loading strategy.',
    },
  ],

  card: [
    {
      name: 'size',
      type: "'default' | 'sm'",
      default: "'default'",
      description: 'Controls internal padding and gap spacing.',
    },
    {
      name: 'variant',
      type: "'default' | 'glass'",
      default: "'default'",
      description: 'glass draws a glass fill and a blended edge on sibling layers under data-glass="on", and the card surface and a border elsewhere.',
    },
    {
      name: 'editable',
      type: 'boolean',
      default: 'false',
      description: 'The whole card is a button, with a pen in the corner and a lift on hover. Set data-flash to play the save flash.',
    },
    {
      name: 'as',
      type: "'div' | 'section' | 'main' | 'button'",
      default: "'div' ('button' when editable)",
      description: 'The element to render.',
    },
  ],

  calendar: [
    {
      name: 'mode',
      type: "'single' | 'multiple' | 'range'",
      description: 'Selection mode for the calendar.',
    },
    {
      name: 'selected',
      type: 'Date | Date[] | DateRange',
      description: 'Currently selected date(s).',
    },
    {
      name: 'onSelect',
      type: '(date: Date | undefined) => void',
      description: 'Callback when a date is selected.',
    },
    {
      name: 'disabled',
      type: 'Matcher | Matcher[]',
      description: 'Dates to disable (date objects, ranges, or matchers).',
    },
  ],

  'time-picker': [
    { name: 'value', type: 'string', description: 'Selected time as 24-hour "HH:MM".' },
    { name: 'defaultValue', type: 'string', description: 'Initial "HH:MM" when uncontrolled.' },
    { name: 'onChange', type: '(value: string | undefined) => void', description: 'Called with 24-hour "HH:MM", or undefined when the field is cleared.' },
    { name: 'hourCycle', type: '12 | 24', default: 'from locale', description: '12 shows "4:30 PM" and adds an AM/PM column; 24 shows "16:30".' },
    { name: 'locale', type: 'string', default: 'document language', description: 'BCP 47 locale that decides the default hour cycle.' },
    { name: 'minuteStep', type: 'number', default: '1', description: 'Minutes between popover choices. Typed times snap to the nearest step.' },
    { name: 'placeholder', type: 'string', description: 'Text shown when no time is selected.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field and the clock button.' },
    { name: 'open', type: 'boolean', description: 'Controlled popover state.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when the popover opens or closes.' },
    { name: 'container', type: 'HTMLElement | null', description: 'Element the popover portals into. Defaults to document.body.' },
    { name: 'triggerLabel', type: 'string', default: "'Choose time'", description: 'Accessible name of the clock button.' },
  ],

  'date-picker': [
    {
      name: 'value',
      type: 'Date',
      description: 'The selected date.',
    },
    {
      name: 'onChange',
      type: '(date: Date | undefined) => void',
      description: 'Callback when the date changes.',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "'Pick a date'",
      description: 'Text shown when no date is selected.',
    },
    {
      name: 'dateFormat',
      type: 'string',
      default: "'PPP'",
      description: 'Date format string (date-fns format).',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the date picker.',
    },
  ],

  'date-range-picker': [
    {
      name: 'value',
      type: 'DateRange',
      description: 'The selected date range ({ from, to }).',
    },
    {
      name: 'onChange',
      type: '(range: DateRange) => void',
      description: 'Callback when the range changes.',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "'Pick a date range'",
      description: 'Text shown when no range is selected.',
    },
    {
      name: 'dateFormat',
      type: 'string',
      default: "'PPP'",
      description: 'Date format string (date-fns format) used for both endpoints.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the date range picker.',
    },
  ],

  'file-upload': [
    {
      name: 'accept',
      type: 'string',
      description: "Accepted file types (e.g., 'image/*', '.pdf,.doc').",
    },
    {
      name: 'maxSize',
      type: 'number',
      default: '10',
      description: 'Maximum file size in MB.',
    },
    {
      name: 'maxFiles',
      type: 'number',
      default: '1',
      description: 'Maximum number of files allowed.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the drop zone.',
    },
    {
      name: 'onFilesChange',
      type: '(files: File[]) => void',
      description: 'Callback when valid files are selected or dropped.',
    },
  ],

  lightbox: [
    {
      name: 'images',
      type: 'LightboxImage[]',
      required: true,
      description: 'Array of images to display. Each image requires a src URL and descriptive alt text.',
    },
    {
      name: 'initialIndex',
      type: 'number',
      default: '0',
      description: 'Zero-based index of the image to show when the lightbox first opens.',
    },
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state. Use with onOpenChange for fully controlled usage.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback when the open state changes (user closes or Escape is pressed).',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'Accepts LightboxTrigger and LightboxContent as children.',
    },
  ],

  checkbox: [
    {
      name: 'checked',
      type: 'boolean | "indeterminate"',
      description: 'Controlled checked state.',
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      description: 'Default checked state for uncontrolled usage.',
    },
    {
      name: 'onCheckedChange',
      type: '(checked: boolean | "indeterminate") => void',
      description: 'Callback when the checked state changes.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the checkbox.',
    },
    {
      name: 'required',
      type: 'boolean',
      default: 'false',
      description: 'Marks the checkbox as required for form validation.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  input: [
    {
      name: 'type',
      type: 'string',
      default: "'text'",
      description: 'HTML input type (text, email, password, number, file, etc.).',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls height, padding, font-size, and border-radius.',
    },
    {
      name: 'leadingIcon',
      type: 'React.ReactNode',
      description:
        'Optional leading glyph rendered inside the field (e.g. a Phosphor icon). The input reserves enough left padding to clear it.',
    },
    {
      name: 'passwordManagers',
      type: "'ignore' | 'allow'",
      default: "'ignore'",
      description:
        'Whether 1Password / Bitwarden / LastPass should offer to autofill this field. Defaults to "ignore"; set to "allow" on credential fields, or set once at the parent <Form passwordManagers="allow">. Field-level prop wins over Form context.',
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text shown when the input is empty.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the input.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
    {
      name: '...props',
      type: 'React.InputHTMLAttributes<HTMLInputElement>',
      description: 'All standard HTML input attributes are forwarded.',
    },
  ],

  label: [
    {
      name: 'htmlFor',
      type: 'string',
      description: 'The ID of the form element this label is associated with.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
    {
      name: '...props',
      type: 'React.LabelHTMLAttributes<HTMLLabelElement>',
      description: 'All standard HTML label attributes are forwarded.',
    },
  ],

  select: [
    {
      name: 'value',
      type: 'string',
      description: 'Controlled value of the selected item.',
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: 'Default selected value for uncontrolled usage.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Callback when the selected value changes.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the select.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Size of the select trigger (on SelectTrigger).',
    },
    {
      name: 'position',
      type: "'popper' | 'item-aligned'",
      default: "'popper'",
      description: 'Positioning mode of the dropdown content (on SelectContent).',
    },
  ],

  switch: [
    {
      name: 'checked',
      type: 'boolean',
      description: 'Controlled checked state.',
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      description: 'Default checked state for uncontrolled usage.',
    },
    {
      name: 'onCheckedChange',
      type: '(checked: boolean) => void',
      description: 'Callback when the checked state changes.',
    },
    {
      name: 'size',
      type: "'default' | 'sm'",
      default: "'default'",
      description: 'Size of the switch.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the switch.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  textarea: [
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text shown when the textarea is empty.',
    },
    {
      name: 'rows',
      type: 'number',
      description: 'Number of visible text rows.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the textarea.',
    },
    {
      name: 'passwordManagers',
      type: "'ignore' | 'allow'",
      default: "'ignore'",
      description:
        'Whether 1Password / Bitwarden / LastPass should offer to autofill this field. Defaults to "ignore"; set to "allow" on credential fields, or set once at the parent <Form passwordManagers="allow">. Field-level prop wins over Form context.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
    {
      name: '...props',
      type: 'React.TextareaHTMLAttributes<HTMLTextAreaElement>',
      description: 'All standard HTML textarea attributes are forwarded.',
    },
  ],

  field: [
    {
      name: 'orientation',
      type: "'vertical' | 'horizontal'",
      default: "'vertical'",
      description: 'Layout direction of the field group.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'field-label': [
    {
      name: 'optional',
      type: 'boolean',
      default: 'false',
      description: 'Renders " optional" after the label text, inside the label, so the accessible name includes it.',
    },
  ],

  'field-control': [
    {
      name: 'tall',
      type: 'boolean',
      default: 'false',
      description: 'Lets the box grow with its content. A box holding a textarea does so without it.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'One Input, Textarea or Select. It fills the box and goes bare; the box draws the fill, edge, focus ring and invalid look (from the control\'s aria-invalid).',
    },
  ],

  'field-error': [
    {
      name: 'errors',
      type: 'Array<{ message?: string } | undefined>',
      description: 'Array of error objects to display. Duplicates are deduplicated by message.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'Custom error content. Takes precedence over the errors prop.',
    },
  ],

  form: [
    {
      name: 'schema',
      type: 'z.ZodType',
      required: true,
      description: 'Zod schema used for both client-side and server-side validation.',
    },
    {
      name: 'action',
      type: '(prevState: unknown, formData: FormData) => Promise<unknown>',
      required: true,
      description: 'Server action function invoked on form submission.',
    },
    {
      name: 'children',
      type: '(context: { form, fields }) => ReactNode',
      required: true,
      description: 'Render prop receiving Conform form metadata and field accessors.',
    },
    {
      name: 'defaultValue',
      type: 'Partial<z.infer<Schema>>',
      description: 'Default values hydrated into the form on first render.',
    },
    {
      name: 'shouldValidate',
      type: '"onSubmit" | "onBlur" | "onInput"',
      default: '"onBlur"',
      description: 'When Conform triggers client-side validation.',
    },
    {
      name: 'passwordManagers',
      type: "'ignore' | 'allow'",
      description:
        'Form-level default for password-manager autofill on descendant Input and Textarea fields. Field-level passwordManagers prop always wins. When omitted, fields fall back to their own default of "ignore".',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto the <form> element.',
    },
  ],

  'form-error': [
    {
      name: 'icon',
      type: 'ReactNode',
      description: 'Optional leading icon (e.g. a Phosphor WarningCircle). Rendered at the destructive color. aria-hidden — role="alert" carries the semantic weight.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto the container element.',
    },
  ],

  'form-field': [
    {
      name: 'field',
      type: 'FieldMetadata<string>',
      required: true,
      description: 'Conform field metadata from the parent Form render prop.',
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: 'Label text rendered above the input.',
    },
    {
      name: 'description',
      type: 'string',
      description: 'Optional helper text rendered below the label.',
    },
    {
      name: 'type',
      type: 'HTMLInputTypeAttribute',
      default: '"text"',
      description: 'Underlying <input> type attribute.',
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text passed to the underlying Input.',
    },
  ],

  fieldset: [
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all form controls within the fieldset.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
    {
      name: '...props',
      type: 'React.FieldsetHTMLAttributes<HTMLFieldSetElement>',
      description: 'All standard HTML fieldset attributes are forwarded.',
    },
  ],

  'search-input': [
    {
      name: 'onClear',
      type: '() => void',
      description: 'Callback when the clear button is clicked.',
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text for the search field.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the search input.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the wrapper.',
    },
    {
      name: '...props',
      type: 'React.InputHTMLAttributes<HTMLInputElement>',
      description: 'All standard HTML input attributes are forwarded.',
    },
  ],

  'password-input': [
    {
      name: 'showStrength',
      type: 'boolean',
      default: 'false',
      description: 'Show a password strength meter below the input.',
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text for the password field.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the password input.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the wrapper.',
    },
    {
      name: '...props',
      type: 'React.InputHTMLAttributes<HTMLInputElement>',
      description: 'All standard HTML input attributes are forwarded.',
    },
  ],

  'before-after-compare': [
    {
      name: 'pair',
      type: '{ before: string; after: string; label: string; viewport: { width: number; height: number; dpr?: number } }',
      description: "The two capture URLs, the pair's name (alt text and mark lines) and the viewport they were taken at. A width under 600 renders as a phone at that CSS width. Required.",
    },
    { name: 'mode', type: "'side' | 'swipe' | 'flip' | 'diff'", description: 'Controlled mode.' },
    { name: 'defaultMode', type: "'side' | 'swipe' | 'flip' | 'diff'", default: "'side'", description: 'Uncontrolled initial mode.' },
    { name: 'onModeChange', type: '(mode: CompareMode) => void', description: 'Fires when the mode changes, from the control or keys 1–4.' },
    {
      name: 'marks',
      type: '{ n: number; x: number; y: number; px: { x: number; y: number } }[]',
      description: 'Controlled marks. x and y are 0–1 of the image; px is in the capture\'s CSS pixels.',
    },
    { name: 'defaultMarks', type: 'CompareMark[]', default: '[]', description: 'Uncontrolled initial marks.' },
    { name: 'onMarksChange', type: '(marks: CompareMark[]) => void', description: 'Fires when a click adds a mark or removes one.' },
    { name: 'defaultLoupe', type: 'boolean', default: 'false', description: 'Whether the loupe starts on. Z toggles it.' },
    {
      name: '...props',
      type: "React.ComponentProps<'section'>",
      description: 'Standard section attributes are forwarded to the root.',
    },
  ],

  'photo-backdrop': [
    {
      name: 'backgrounds',
      type: "Record<string, { kind: 'photo'; src: string; focal?: [number, number] } | { kind: 'solid'; color: string }>",
      description: 'Every background the page can show, by key. focal is the point to keep in frame, as [x, y] from 0 to 1 (default [0.5, 0.5]).',
    },
    {
      name: 'current',
      type: 'string | null | undefined',
      description: 'The key of the background on screen. Null, undefined or a key missing from backgrounds renders nothing. Required.',
    },
    {
      name: 'upcoming',
      type: 'string[]',
      default: '[]',
      description: 'Every other background, nearest first. Fetched one at a time, at low priority, once the current photo has loaded.',
    },
    {
      name: 'srcSet',
      type: '(src: string) => string',
      description: "Builds a photo's srcset from its src, for both the rendered photo and the preload. Without it the photo is a plain src.",
    },
    {
      name: 'sizes',
      type: 'string',
      default: "'100vw'",
      description: 'The sizes sent with a srcSet.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'Standard div attributes are forwarded to the root, which is aria-hidden.',
    },
  ],

  'photo-drop': [
    { name: 'id', type: 'string', description: "The file input's id, for a <label htmlFor>. Required." },
    { name: 'src', type: 'string', description: "The picked photo's URL (in file mode, the file's name), or empty. Required." },
    { name: 'onPick', type: '(url: string, file: File) => void', description: 'Called with a preview object URL and the picked File, so you can upload it.' },
    { name: 'size', type: 'number', default: '220 (128 in file mode)', description: 'Side of the tile, in px.' },
    { name: 'file', type: '{ icon: ReactNode; accept?: string; onFile: (file: File) => void; onClear: () => void }', description: "File mode: the tile shows the icon, the file's name sits beside it, and Remove calls onClear." },
    { name: 'progress', type: 'number | "indeterminate"', description: 'Uploading: 0 to 1, drawn as a ring along the edge in the key colour, or "indeterminate" for a sweeping arc. The tile takes no new file while it uploads.' },
    { name: 'failed', type: 'boolean', description: 'The upload stopped: an error edge, "didn\'t upload" and Try Again. A tap still picks a new file.' },
    { name: 'onRetry', type: '() => void', description: 'Called by Try Again.' },
    { name: 'locked', type: 'boolean', description: 'Locked: the photo or file shows with a lock badge, "Locked" and no input.' },
    { name: 'lockedReason', type: 'ReactNode', description: 'Why it is locked, shown under "Locked".' },
    { name: 'readOnly', type: 'boolean', description: 'Read-only: the photo (or file name) only, with a quiet rim, no hint and no input.' },
    { name: 'readOnlyReason', type: 'ReactNode', description: 'Read-only with a note, shown under "Read-Only" (e.g. why it can\'t be changed). Without it, read-only shows no caption.' },
    { name: 'alt', type: 'string', default: '""', description: "The photo's alt text. Give one when the photo means something, as in read-only and locked." },
    { name: 'invalid', type: 'boolean', description: 'Sets aria-invalid on the input and draws the edge in the error colour.' },
    { name: 'required', type: 'boolean', description: 'Sets aria-required on the input.' },
    { name: 'describedBy', type: 'string', description: "More ids for the input's aria-describedby (a field's hint or error), after the tile's own hint." },
    { name: '...props', type: 'React.HTMLAttributes<HTMLDivElement>', description: 'Standard div attributes are forwarded to the row (tile and hint).' },
  ],

  'photo-picker': [
    {
      name: 'photos',
      type: '{ key: string; thumb: string; label?: string }[]',
      description: 'The photos, in order. label is the thumbnail\'s accessible name; it defaults to "Photo N".',
    },
    {
      name: 'value',
      type: 'string | null',
      default: 'null',
      description: "The chosen photo's key.",
    },
    {
      name: 'onValueChange',
      type: '(key: string) => void',
      description: "Called with a photo's key when it is pressed.",
    },
    {
      name: 'play',
      type: 'boolean | number',
      description: "The draw wave plays on mount and every time play changes, except to false. Pass the menu's open state, or a counter you bump.",
    },
    {
      name: 'load',
      type: 'boolean',
      default: 'true',
      description: "Thumbnails load only once this has been true, and stay loaded after. Pass the menu's open state to wait for the first open.",
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'Standard div attributes are forwarded to the grid (role="group"). Give it an aria-label or aria-labelledby.',
    },
  ],

  'theme-toggle': [
    {
      name: 'value',
      type: "'light' | 'dark'",
      description: 'The tone in force now. Dark shows the sun, light shows the moon. Required.',
    },
    {
      name: 'onValueChange',
      type: "(value: 'light' | 'dark') => void",
      description: 'Called with the other tone on a press.',
    },
    {
      name: 'aria-label',
      type: 'string',
      default: '"Switch light or dark"',
      description: "The button's accessible name.",
    },
    {
      name: '...props',
      type: 'React.ButtonHTMLAttributes<HTMLButtonElement>',
      description: 'Standard button attributes are forwarded. onClick runs first; call preventDefault() in it to skip the change.',
    },
  ],

  'position-picker': [
    {
      name: 'value',
      type: 'PositionValue | null',
      description: "Controlled value, a { y: 'top' | 'center' | 'bottom', x: 'left' | 'center' | 'right' } pair. null is controlled with nothing chosen.",
    },
    {
      name: 'defaultValue',
      type: 'PositionValue | null',
      description: 'Initial value when uncontrolled.',
    },
    {
      name: 'onValueChange',
      type: '(value: PositionValue) => void',
      description: 'Called with the chosen { y, x } pair.',
    },
    {
      name: 'variant',
      type: "'default' | 'on-image'",
      default: "'default'",
      description: "default draws the grid on its own ground. on-image fills a positioned parent (the photograph's frame) and gives every target its own scrim ring.",
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all nine targets.',
    },
    {
      name: 'renderTarget',
      type: '(position: PositionValue, state: { selected: boolean }) => ReactNode',
      description: 'Replaces the drawn dot of one target, for example an alignment icon in the occupied row. Decorative; the target keeps its accessible name.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'Standard div attributes are forwarded to the radiogroup. Give it an aria-label or aria-labelledby.',
    },
  ],

  'tin-input': [
    {
      name: 'kind',
      type: "'ssn' | 'ein'",
      required: true,
      description: 'Display grouping: SSN ###-##-#### or EIN ##-#######. Both are 9 digits.',
    },
    {
      name: 'onValueChange',
      type: '(digits: string | null) => void',
      required: true,
      description: 'Called with the 9 digits once the entry is complete, and with null while it is incomplete or cleared.',
    },
    {
      name: 'lastFour',
      type: 'string',
      description: 'Last four digits of a TIN already on file. Renders a read-only "On file · ending 1234" with a Replace button. A new value brings the echo back after a Replace.',
    },
    {
      name: 'onReplace',
      type: '() => void',
      description: 'Called when Replace swaps the on-file echo for an empty field.',
    },
    {
      name: 'error',
      type: 'string',
      description: 'Error message, rendered as a FieldError bound by aria-describedby. Sets aria-invalid.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Size of the field and the Replace button. lg meets 44px touch targets.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the field and the Replace button.',
    },
    {
      name: 'id',
      type: 'string',
      description: 'Id for the input, so a FieldLabel htmlFor associates the label.',
    },
    {
      name: 'aria-*',
      type: 'aria-label | aria-labelledby | aria-describedby | aria-required',
      description: 'Forwarded to the input. aria-describedby is merged with the hint and error ids.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto the wrapper.',
    },
  ],

  'number-input': [
    {
      name: 'value',
      type: 'number',
      description: 'Controlled numeric value.',
    },
    {
      name: 'defaultValue',
      type: 'number',
      description: 'Default value for uncontrolled usage.',
    },
    {
      name: 'onChange',
      type: '(value: number | undefined) => void',
      description: 'Callback when the value changes.',
    },
    {
      name: 'min',
      type: 'number',
      description: 'Minimum allowed value.',
    },
    {
      name: 'max',
      type: 'number',
      description: 'Maximum allowed value.',
    },
    {
      name: 'step',
      type: 'number',
      default: '1',
      description: 'Increment/decrement step size.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the number input and buttons.',
    },
  ],

  'phone-input': [
    {
      name: 'id',
      type: 'string',
      description: 'HTML id attribute for the input element.',
    },
    {
      name: 'name',
      type: 'string',
      description: 'HTML name attribute for the input element.',
    },
    {
      name: 'value',
      type: 'string | null',
      description: 'Phone number in E.164 (e.g. "+14155551234"). Displayed formatted for the detected country.',
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text for the input.',
    },
    {
      name: 'required',
      type: 'boolean',
      default: 'false',
      description: 'Whether the field is required.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Whether the field is disabled.',
    },
    {
      name: 'readOnly',
      type: 'boolean',
      default: 'false',
      description: 'Whether the field is read-only. Pair with countrySelectorMode="OFF" to also close off the country dropdown.',
    },
    {
      name: 'countrySelectorMode',
      type: '"OFF" | "DROPDOWN" | "FULLSCREEN" | "AUTO"',
      default: '"AUTO"',
      description: 'Country selector behaviour. "OFF" renders the selected country as a non-interactive element.',
    },
    {
      name: 'initialCountry',
      type: 'Iso2',
      default: '"us"',
      description: 'ISO 3166-1 alpha-2 country selected on mount.',
    },
    {
      name: 'size',
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: 'Size variant — matches Input component sizes.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS classes applied to the wrapper.',
    },
    {
      name: 'portal',
      type: '{ container: HTMLElement; scopeClassName: string }',
      description:
        "Portal the country selector out of the input's DOM position. All-or-nothing — the theme-scoping class is not separable from the container, so a portaled selector can never escape its theme. Omit for the default inline selector.",
    },
    {
      name: 'onChange',
      type: '(e164: string | null, isValid: boolean) => void',
      description: 'Called with the E.164 number and its validity. e164 is null for anything that is not a complete, valid number — a partial is never emitted.',
    },
    {
      name: 'onBlur',
      type: '(error: ValidationError | null) => void',
      description: 'Called on blur with the validation error for a non-empty, invalid number (otherwise null).',
    },
  ],

  'otp-input': [
    {
      name: 'length',
      type: 'number',
      default: '6',
      description: 'Number of digit cells.',
    },
    {
      name: 'value',
      type: 'string',
      description: 'Controlled value (digits only).',
    },
    {
      name: 'onChange',
      type: '(value: string) => void',
      description: 'Callback when the code changes.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables all digit cells.',
    },
    {
      name: 'autoFocus',
      type: 'boolean',
      default: 'false',
      description: 'Auto-focus the first cell on mount.',
    },
    {
      name: 'invalid',
      type: 'boolean',
      default: 'false',
      description: 'Marks every cell aria-invalid and draws the invalid edge. The digits are kept so they can be corrected.',
    },
    {
      name: 'errorMessage',
      type: 'ReactNode',
      description: 'Shown under the cells while invalid, in the error text colour, as a role=alert live region. The component draws the message, so do not render a second error line.',
    },
    {
      name: 'trailing',
      type: 'ReactNode',
      description: 'Trailing content beside the cells, for a working indicator (Spinner) or a resend action.',
    },
  ],

  chip: [
    {
      name: 'variant',
      type: "'default' | 'outlined' | 'filled-primary'",
      default: "'default'",
      description:
        "Visual variant. `default` — muted surface background. `outlined` — transparent with a border. `filled-primary` — saturated primary fill + primary-text foreground; use when the chip must carry primary brand prominence (essence chips, brand strategy surfaces).",
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls chip height and font size.',
    },
    {
      name: 'label',
      type: 'ReactNode',
      description: 'Label content. Falls back to children if omitted.',
    },
    {
      name: 'avatar',
      type: 'ReactNode',
      description: 'Optional avatar rendered before the label.',
    },
    {
      name: 'leadingIcon',
      type: 'ReactNode',
      description: 'Optional icon rendered before the label (after avatar).',
    },
    {
      name: 'onDeleted',
      type: '() => void',
      description: 'When provided, a delete button is shown and called on click.',
    },
    {
      name: 'deleteLabel',
      type: 'string',
      default: "'Remove'",
      description: 'Accessible aria-label for the delete button.',
    },
    {
      name: 'deleteIcon',
      type: 'ReactNode',
      description: 'Custom delete icon. Defaults to XIcon.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto the root element.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'All standard div attributes are forwarded to the root element.',
    },
  ],

  'tag-input': [
    {
      name: 'value',
      type: 'string[]',
      description: 'Controlled array of tag strings.',
    },
    {
      name: 'defaultValue',
      type: 'string[]',
      description: 'Default tags for uncontrolled usage.',
    },
    {
      name: 'onChange',
      type: '(tags: string[]) => void',
      description: 'Callback when the tag list changes.',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "'Add tag...'",
      description: 'Placeholder text when no tags are entered.',
    },
    {
      name: 'max',
      type: 'number',
      description: 'Maximum number of tags allowed.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the tag input.',
    },
    {
      name: 'entryAs',
      type: "'text' | 'slot'",
      default: "'text'",
      description: 'Where the next tag is typed. `text` types after the last tag as bare text. `slot` types into a dashed slot the shape of a held tag, drawn on the shared drop edge, so `edges: off` turns it off.',
    },
  ],

  'accessibility-specimen': [
    {
      name: 'fgToken',
      type: 'string',
      required: true,
      description: 'CSS custom property for the foreground/text color (e.g. "--text-primary").',
    },
    {
      name: 'bgToken',
      type: 'string',
      required: true,
      description: 'CSS custom property for the background color (e.g. "--surface-page").',
    },
    {
      name: 'fgLabel',
      type: 'string',
      required: true,
      description: 'Human-readable label for the foreground color.',
    },
    {
      name: 'bgLabel',
      type: 'string',
      required: true,
      description: 'Human-readable label for the background color.',
    },
    {
      name: 'ratio',
      type: 'number',
      required: true,
      description: 'Contrast ratio (e.g. 4.5).',
    },
    {
      name: 'wcagAA',
      type: 'boolean',
      required: true,
      description: 'Whether the color pair passes WCAG AA (4.5:1 for normal text).',
    },
    {
      name: 'wcagAAA',
      type: 'boolean',
      required: true,
      description: 'Whether the color pair passes WCAG AAA (7:1 for normal text).',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'color-swatch': [
    {
      name: 'token',
      type: 'string',
      required: true,
      description: 'CSS custom property token name (e.g. "--color-blue-500").',
    },
    {
      name: 'hex',
      type: 'string',
      required: true,
      description: 'Hex value for fallback and display.',
    },
    {
      name: 'name',
      type: 'string',
      required: true,
      description: 'Label shown beneath the swatch.',
    },
    {
      name: 'lightText',
      type: 'boolean',
      default: 'false',
      description: 'When true, hex text renders white instead of dark.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'color-swatch-grid': [
    {
      name: 'label',
      type: 'string',
      required: true,
      description: 'Scale name shown above the grid.',
    },
    {
      name: 'swatches',
      type: 'ColorSwatchProps[]',
      required: true,
      description: 'Array of swatch data to render.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'elevation-card': [
    {
      name: 'token',
      type: 'string',
      required: true,
      description: 'CSS custom property for the shadow (e.g. "--shadow-md").',
    },
    {
      name: 'name',
      type: 'string',
      required: true,
      description: 'Display name for the shadow level (e.g. "md").',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'icon-grid': [
    {
      name: 'icons',
      type: 'IconGridItemProps[]',
      required: true,
      description: 'Array of icon items with name, usage, and rendered icon element.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'motion-specimen': [
    {
      name: 'durations',
      type: 'MotionDurationItemProps[]',
      required: true,
      description: 'Array of duration items with token, name, and ms values. (MotionDuration component)',
    },
    {
      name: 'easings',
      type: 'MotionEasingItemProps[]',
      required: true,
      description: 'Array of easing items with token, name, and CSS value. (MotionEasing component)',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'opacity-bar': [
    {
      name: 'levels',
      type: 'OpacityBarItemProps[]',
      required: true,
      description: 'Array of opacity levels with token, name, and value (0–1).',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'radius-scale': [
    {
      name: 'steps',
      type: 'RadiusScaleItemProps[]',
      required: true,
      description: 'Array of radius steps with token, name, and px values.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'spacing-scale': [
    {
      name: 'steps',
      type: 'SpacingScaleItemProps[]',
      required: true,
      description: 'Array of spacing steps with token, name, px, and rem values.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'surface-row': [
    {
      name: 'token',
      type: 'string',
      required: true,
      description: 'CSS custom property for the surface background (e.g. "--surface-card").',
    },
    {
      name: 'name',
      type: 'string',
      required: true,
      description: 'Display name for the surface.',
    },
    {
      name: 'lightText',
      type: 'boolean',
      default: 'false',
      description: 'When true, text renders in light/inverse colors for dark surfaces.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  'surface-scale-stack': [
    {
      name: 'surfaces',
      type: 'SurfaceScaleItem[]',
      required: true,
      description: 'Ordered array of surface tiers. Each item has token (required), name (required), note (optional), and lightText (optional).',
    },
    {
      name: 'surfaces[].token',
      type: 'string',
      required: true,
      description: 'CSS custom property for the surface background (e.g. "--surface-page").',
    },
    {
      name: 'surfaces[].name',
      type: 'string',
      required: true,
      description: 'Display name for the surface tier.',
    },
    {
      name: 'surfaces[].note',
      type: 'string',
      description: 'Optional use-note shown in the right-aligned column. The note column only renders when at least one surface has a note.',
    },
    {
      name: 'surfaces[].lightText',
      type: 'boolean',
      default: 'false',
      description: 'When true, text renders in light/inverse colors for dark surfaces.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the stack element.',
    },
  ],

  'type-specimen': [
    {
      name: 'token',
      type: 'string',
      required: true,
      description: 'CSS custom property for font size (e.g. "--font-size-xl").',
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: 'Label for this type step (e.g. "xl", "base").',
    },
    {
      name: 'sizePx',
      type: 'number',
      required: true,
      description: 'Font size in pixels for fallback display.',
    },
    {
      name: 'sampleText',
      type: 'string',
      required: true,
      description: 'Sample text to render at this size.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the element.',
    },
  ],

  sphere: [
    {
      name: 'mode',
      type: "'sphere' | 'curl' | 'turing' | 'lorenz' | 'tendrils'",
      default: "'sphere'",
      description: 'Geometry mode for particle distribution.',
    },
    {
      name: 'colorScheme',
      type: "'solar' | 'aqua' | 'ember' | 'aurora' | 'ghost'",
      default: "'solar'",
      description: 'Named color scheme. Overridden by colors if both are provided.',
    },
    {
      name: 'colors',
      type: 'GradientColors',
      description: 'Custom 5-stop gradient colors (RGB 0-1 range). Overrides colorScheme.',
    },
    {
      name: 'particleCount',
      type: 'number',
      default: '256000',
      description: 'Number of particles rendered.',
    },
    {
      name: 'radius',
      type: 'number',
      default: '1.2',
      description: 'Sphere radius.',
    },
    {
      name: 'scale',
      type: 'number',
      default: '1.0',
      description: 'Overall scale multiplier.',
    },
    {
      name: 'speed',
      type: 'number',
      default: '1.0',
      description: 'Animation speed multiplier.',
    },
    {
      name: 'waves',
      type: 'number',
      default: '1.0',
      description: 'Noise displacement multiplier (wave amplitude).',
    },
    {
      name: 'dotSize',
      type: 'number',
      default: '1.0',
      description: 'Particle size multiplier.',
    },
    {
      name: 'blur',
      type: 'number',
      default: '0.5',
      description: 'Particle softness (0 = hard dots, 1 = full glow).',
    },
    {
      name: 'saturation',
      type: 'number',
      default: '1.0',
      description: 'Color saturation multiplier.',
    },
    {
      name: 'lightness',
      type: 'number',
      default: '1.0',
      description: 'Color lightness multiplier.',
    },
    {
      name: 'thinkIntensity',
      type: 'number',
      default: '0',
      description: 'Think-mode intensity (0–1). Controls layered animation effects.',
    },
    {
      name: 'thinkEffects',
      type: 'SphereThinkEffects',
      description: 'Which think-mode effects are enabled (pulses, ramp, scatter). All enabled by default.',
    },
    {
      name: 'orbitControls',
      type: 'boolean',
      default: 'true',
      description: 'Enable drag-to-rotate orbit controls.',
    },
    {
      name: 'autoRotate',
      type: 'boolean',
      default: 'true',
      description: 'Enable automatic rotation.',
    },
    {
      name: 'autoRotateSpeed',
      type: 'number',
      default: '0.5',
      description: 'Auto-rotation speed.',
    },
    {
      name: 'maxPixelRatio',
      type: 'number',
      default: '2',
      description: 'Max device pixel ratio (clamped for performance).',
    },
    {
      name: 'backgroundColor',
      type: 'number',
      default: '0x000000',
      description: 'Background color as a hex number.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class for the container div.',
    },
    {
      name: 'style',
      type: 'React.CSSProperties',
      description: 'Inline style for the container div.',
    },
  ],

  'activity-feed': [
    {
      name: 'variant',
      type: "'default' | 'compact' | 'timeline'",
      default: "'default'",
      description:
        'Display mode. Default is padded rows with borders, compact is denser with smaller text, timeline adds a connecting rail between leading indicators.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'ActivityFeedItem children.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root <ol>.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLOListElement>',
      description: 'All standard HTML attributes are forwarded to the root <ol>.',
    },
  ],

  'activity-feed-item': [
    {
      name: 'title',
      type: 'React.ReactNode',
      required: true,
      description: 'Primary event description.',
    },
    {
      name: 'timestamp',
      type: 'React.ReactNode',
      required: true,
      description:
        'Pre-formatted timestamp. Pass a string, or pass your own <time> element for full control over dateTime semantics.',
    },
    {
      name: 'leading',
      type: 'React.ReactNode',
      description: 'Leading visual — icon, avatar, or colored dot.',
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description: 'Optional secondary detail beneath the title.',
    },
    {
      name: 'actor',
      type: 'React.ReactNode',
      description:
        'Who performed the event — a name string, or an avatar + name cluster.',
    },
    {
      name: 'trailing',
      type: 'React.ReactNode',
      description: 'Right-aligned meta slot — status badge, link, etc.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the <li>.',
    },
    {
      name: '...props',
      type: 'React.LiHTMLAttributes<HTMLLIElement>',
      description: 'All standard HTML attributes are forwarded to the <li>.',
    },
  ],

  'bulk-action-bar': [
    {
      name: 'count',
      type: 'number',
      required: true,
      description:
        'Number of selected items. The bar returns null when count is 0 or less.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      required: true,
      description:
        'Action buttons cluster — typically one or more Button instances.',
    },
    {
      name: 'inline',
      type: 'boolean',
      default: 'false',
      description:
        'Render inline (non-sticky) instead of fixed to the viewport bottom.',
    },
    {
      name: 'label',
      type: '(count: number) => React.ReactNode',
      default: '(n) => `${n} selected`',
      description:
        'Renderer for the selection count label. Wrapped in aria-live="polite" so changes are announced.',
    },
    {
      name: 'clearLabel',
      type: 'React.ReactNode',
      default: "'Clear selection'",
      description:
        'Aria-label for the dismiss button. Used verbatim when it is a string.',
    },
    {
      name: 'onClear',
      type: '() => void',
      description:
        'Fired by the Escape key and the dismiss button. The Escape handler is only attached when this is provided.',
    },
    {
      name: 'dismissible',
      type: 'boolean',
      default: 'true',
      description:
        'Show the dismiss (X) button. Requires onClear to render the button.',
    },
    {
      name: 'autoFocus',
      type: 'boolean',
      default: 'true',
      description:
        'Auto-focus the first enabled action button on mount. Only runs on mount, not on count changes.',
    },
  ],

  'confirm-dialog': [
    {
      name: 'title',
      type: 'React.ReactNode',
      required: true,
      description:
        'Dialog title. Rendered next to the severity icon inside DialogTitle.',
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description:
        'Short body above the action row. Used as DialogDescription for aria-describedby.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description:
        'Richer body slot. Overrides description when both are provided.',
    },
    {
      name: 'severity',
      type: "'info' | 'warning' | 'danger'",
      default: "'warning'",
      description:
        'Drives icon, icon color, and confirm button variant. Danger uses the destructive button variant and focuses the cancel button on open.',
    },
    {
      name: 'trigger',
      type: 'React.ReactNode',
      description:
        'Optional trigger wrapped in DialogTrigger. Omit for fully-controlled usage with `open`/`onOpenChange`.',
    },
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state.',
    },
    {
      name: 'defaultOpen',
      type: 'boolean',
      description: 'Uncontrolled initial open state.',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Called when the dialog open state changes.',
    },
    {
      name: 'confirmLabel',
      type: 'React.ReactNode',
      description:
        'Confirm button label. Defaults to "Delete" when severity is "danger", otherwise "Confirm".',
    },
    {
      name: 'cancelLabel',
      type: 'React.ReactNode',
      default: "'Cancel'",
      description: 'Cancel button label.',
    },
    {
      name: 'confirmText',
      type: 'string',
      description:
        'If set, the user must type this exact (case-sensitive) string to enable the confirm button.',
    },
    {
      name: 'confirmTextLabel',
      type: 'React.ReactNode',
      description:
        'Label for the confirm-text input. Defaults to "Type {confirmText} to confirm".',
    },
    {
      name: 'onConfirm',
      type: '() => void | Promise<void>',
      description:
        'Confirm handler. Returning a Promise enables pending state and keeps the dialog open until resolved. On rejection the dialog stays open and the error is re-thrown so the consumer can observe it.',
    },
    {
      name: 'onCancel',
      type: '() => void',
      description: 'Cancel handler. Called before the dialog closes.',
    },
    {
      name: 'busy',
      type: 'boolean',
      description:
        'Externally-controlled busy state. Overrides internal async pending detection and disables both buttons.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto DialogContent.',
    },
  ],

  'data-table': [
    {
      name: 'columns',
      type: 'ColumnDef<TData, TValue>[]',
      required: true,
      description:
        'Tanstack column definitions. Each entry drives the header, cell renderer, sort behavior, and column id.',
    },
    {
      name: 'data',
      type: 'TData[]',
      required: true,
      description: 'Array of row records to render.',
    },
    {
      name: 'sorting',
      type: 'SortingState',
      description: 'Controlled sorting state. Omit for uncontrolled usage.',
    },
    {
      name: 'onSortingChange',
      type: 'OnChangeFn<SortingState>',
      description: 'Called when sorting state changes.',
    },
    {
      name: 'defaultSorting',
      type: 'SortingState',
      description: 'Uncontrolled initial sorting state.',
    },
    {
      name: 'pagination',
      type: 'PaginationState',
      description: 'Controlled pagination state.',
    },
    {
      name: 'onPaginationChange',
      type: 'OnChangeFn<PaginationState>',
      description: 'Called when pagination state changes.',
    },
    {
      name: 'pageSize',
      type: 'number',
      default: '10',
      description: 'Initial page size when pagination is uncontrolled.',
    },
    {
      name: 'pageSizeOptions',
      type: 'number[]',
      default: '[10, 25, 50, 100]',
      description: 'Options for the rows-per-page select.',
    },
    {
      name: 'enableRowSelection',
      type: 'boolean',
      default: 'false',
      description:
        'When true, injects a checkbox column at position 0 with select-all and per-row checkboxes.',
    },
    {
      name: 'rowSelection',
      type: 'RowSelectionState',
      description: 'Controlled row selection state.',
    },
    {
      name: 'onRowSelectionChange',
      type: 'OnChangeFn<RowSelectionState>',
      description: 'Called when row selection state changes.',
    },
    {
      name: 'getRowId',
      type: '(row: TData, index: number) => string',
      description:
        'Custom stable row id getter. Defaults to index-based ids when omitted.',
    },
    {
      name: 'globalFilter',
      type: 'string',
      description: 'Controlled global filter value.',
    },
    {
      name: 'onGlobalFilterChange',
      type: '(value: string) => void',
      description: 'Called when the global filter value changes.',
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description:
        'When true, renders skeleton rows in place of data rows.',
    },
    {
      name: 'emptyState',
      type: 'React.ReactNode',
      description:
        'Override for the default EmptyState slot rendered when data is empty.',
    },
    {
      name: 'stickyHeader',
      type: 'boolean',
      default: 'false',
      description:
        'When true, the thead is positioned sticky at the top of the scroll container.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto the root div.',
    },
  ],

  'empty-state': [
    {
      name: 'heading',
      type: 'React.ReactNode',
      required: true,
      description:
        'Short direct statement of the empty condition. Rendered in the element given by headingAs.',
    },
    {
      name: 'icon',
      type: 'React.ReactNode',
      description:
        'Leading visual, typically a Phosphor icon. Marked aria-hidden since the heading text carries the meaning.',
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description: '1-2 sentence explanation or guidance beneath the heading.',
    },
    {
      name: 'action',
      type: 'React.ReactNode',
      description: 'Primary CTA slot. Typically a Button.',
    },
    {
      name: 'secondaryAction',
      type: 'React.ReactNode',
      description: 'De-emphasized fallback action. Typically a Button.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description:
        'Controls padding, icon size, heading size, and overall vertical rhythm.',
    },
    {
      name: 'tone',
      type: "'default' | 'subtle'",
      default: "'default'",
      description:
        'Default uses a dashed border on a muted surface. Subtle is borderless.',
    },
    {
      name: 'headingAs',
      type: "'h2' | 'h3' | 'h4'",
      default: "'h3'",
      description: 'Heading element used for the heading slot.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root element.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'All standard HTML attributes are forwarded to the root div.',
    },
  ],

  'filter-bar': [
    {
      name: 'searchValue',
      type: 'string',
      description: 'Controlled value for the search input.',
    },
    {
      name: 'onSearchChange',
      type: '(value: string) => void',
      description:
        'Handler for search input changes. When omitted, the search input is not rendered.',
    },
    {
      name: 'searchPlaceholder',
      type: 'string',
      default: "'Search...'",
      description: 'Placeholder text for the search input.',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description:
        'Filter control slot — typically Select or Combobox instances rendered horizontally after the search.',
    },
    {
      name: 'activeFilters',
      type: 'FilterBarChip[]',
      description:
        'Active filters rendered as removable Badge chips on a secondary row. Each chip has { id, label, onRemove }.',
    },
    {
      name: 'onClearAll',
      type: '() => void',
      description:
        'Handler for the clear-all button. The button only renders when this is provided AND at least one filter is active or a search value is present.',
    },
    {
      name: 'clearLabel',
      type: 'React.ReactNode',
      default: "'Clear all'",
      description: 'Label for the clear-all button.',
    },
    {
      name: 'resultsCount',
      type: 'React.ReactNode',
      description:
        'Meta text rendered on the far right, e.g. "42 results". Wrapped in aria-live="polite" so filter changes are announced.',
    },
    {
      name: 'dense',
      type: 'boolean',
      default: 'false',
      description: 'Tighter padding for dense admin layouts.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root element.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'All standard HTML attributes are forwarded to the root div.',
    },
  ],

  'kbd': [
    {
      name: 'children',
      type: 'React.ReactNode',
      description:
        'Single-key content rendered inside the <kbd>. Ignored when `keys` is provided.',
    },
    {
      name: 'keys',
      type: 'string[]',
      description:
        'If provided, renders each key as its own <kbd> joined by `separator`. Mutually exclusive with `children` — `keys` wins if both are passed.',
    },
    {
      name: 'separator',
      type: 'React.ReactNode',
      default: "'+'",
      description:
        'Separator rendered between keys in a multi-key sequence. Wrapped in an aria-hidden span so screen readers read each <kbd> on its own.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls padding and font-size of each key cap.',
    },
    {
      name: 'variant',
      type: "'default' | 'outline'",
      default: "'default'",
      description:
        'Default uses a filled muted surface; outline is transparent with a border only.',
    },
    {
      name: 'className',
      type: 'string',
      description:
        'Additional CSS class names merged onto the root element (the single <kbd> or, in multi-key mode, the wrapper <span>).',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLElement>',
      description:
        'All standard HTML attributes are forwarded to the root element.',
    },
  ],

  'page-header': [
    {
      name: 'title',
      type: 'React.ReactNode',
      required: true,
      description:
        'Page heading content. Rendered in the element given by titleAs.',
    },
    {
      name: 'eyebrow',
      type: 'React.ReactNode',
      description: 'Small uppercase label rendered above the title.',
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description: 'Supporting copy rendered below the title.',
    },
    {
      name: 'breadcrumb',
      type: 'React.ReactNode',
      description:
        'ReactNode rendered above the title row, typically a Breadcrumb component.',
    },
    {
      name: 'actions',
      type: 'React.ReactNode',
      description:
        'ReactNode rendered on the right side of the title row, typically a cluster of buttons.',
    },
    {
      name: 'as',
      type: "'header' | 'section' | 'div'",
      default: "'header'",
      description: 'Root element tag.',
    },
    {
      name: 'titleAs',
      type: "'h1' | 'h2' | 'h3'",
      default: "'h1'",
      description: 'Heading element used for the title.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: 'Controls vertical rhythm and title size.',
    },
    {
      name: 'titleSize',
      type: "'default' | 'marquee' | string",
      description:
        'Title font-size override, orthogonal to size. The "marquee" token renders at the --page-header-title-size custom property (defaulting to 3.5rem); any other string is forwarded as a raw CSS length and rendered with the marquee rule.',
    },
    {
      name: 'titleFamily',
      type: "'heading' | 'display' | string",
      description:
        'Title font-family override. "display" resolves to var(--font-display, var(--font-family-heading, inherit)) so themes without a display font degrade gracefully; any other string is forwarded as a raw CSS family.',
    },
    {
      name: 'leading',
      type: 'string | number',
      description:
        'Title line-height override, forwarded as an inline --page-header-title-leading custom property (a unitless number like 1.05 or any CSS length). Omit to keep the default line-height.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root element.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLElement>',
      description: 'All standard HTML attributes are forwarded to the root.',
    },
  ],

  'save-status': [
    {
      name: 'status',
      type: "'saved' | 'saving' | 'syncing' | 'unsaved' | 'refused'",
      required: true,
      description: 'Where the value stands — pass `useAutosave(...).status`. `syncing` is the consumer\'s to set (a first sync from an outside source); `useAutosave` never emits it.',
    },
    {
      name: 'onRetry',
      type: '() => void',
      description: 'Shows a retry mark while `status` is `refused`. Pass `useAutosave(...).retry`.',
    },
    {
      name: 'labels',
      type: "Partial<Record<'saved' | 'saving' | 'syncing' | 'unsaved' | 'refused', string>>",
      description: 'Override any of the five labels (Saved, Saving, Syncing, Unsaved, Couldn\'t save), e.g. to translate them. With `unsavedAs="dot"` the Unsaved label is the dot\'s accessible name.',
    },
    {
      name: 'unsavedAs',
      type: "'text' | 'dot'",
      default: "'text'",
      description: 'How `unsaved` is drawn. `dot` draws a dot alone with the label kept as visually hidden text, still announced by the live region. The slot width does not change.',
    },
    {
      name: 'dot',
      type: 'boolean',
      default: 'false',
      description: 'Draws a status dot before the label in every state, in the state\'s ink. With `unsavedAs="dot"`, Unsaved is this dot alone. The label never moves.',
    },
    {
      name: 'retryLabel',
      type: 'string',
      default: "'Retry saving'",
      description: 'Accessible name of the retry mark.',
    },
  ],

  'inline-edit': [
    {
      name: 'value',
      type: 'string',
      required: true,
      description: 'The committed text. An empty string means no override, and `defaultValue` shows instead.',
    },
    {
      name: 'onCommit',
      type: '(value: string) => void',
      required: true,
      description:
        'Called with the trimmed text on Enter, blur or Tab, only when it differs from `value`. An empty string means "restore the default". The parent updates `value`.',
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: 'The field\'s name (e.g. "Section title"). Names the input, and the pencil as "Edit {label}".',
    },
    {
      name: 'defaultValue',
      type: 'string',
      default: "''",
      description: "Shown, muted, while `value` is empty, and used as the input's placeholder.",
    },
    {
      name: 'as',
      type: "'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'",
      default: "'span'",
      description: "The element to render. Typography inherits from it, so a title keeps its heading's size and colour.",
    },
    {
      name: 'editLabel',
      type: 'string',
      description: 'Accessible name of the pencil. Defaults to "Edit {label}".',
    },
    {
      name: 'defaultEditing',
      type: 'boolean',
      default: 'false',
      description: 'Opens in the editing state on mount, without moving focus.',
    },
  ],

  'infographic-bar': [
    {
      name: 'stats',
      type: 'InfographicBarStat[]',
      required: true,
      description:
        'Ordered stat cells, rendered left-to-right as a single continuous band. Each item is a subset of StatCardProps (label, value, delta, trend, trendPosition, footer, variant, valueAs) plus an optional id.',
    },
    {
      name: 'stats[].label',
      type: 'React.ReactNode',
      required: true,
      description:
        'Label describing the metric. Uppercase in a read-only band; a selectable band draws it as a sentence-case caption under the value.',
    },
    {
      name: 'stats[].value',
      type: 'React.ReactNode',
      required: true,
      description: 'Prominent metric value rendered in a large display size.',
    },
    {
      name: 'stats[].delta',
      type: 'StatCardDelta',
      description:
        'Change indicator with value, direction ("up" | "down" | "flat"), and optional context label.',
    },
    {
      name: 'stats[].variant',
      type: "'default' | 'highlight'",
      default: "'default'",
      description:
        'Per-cell visual emphasis. Highlight tints that cell’s surface; the band frame and dividers stay continuous.',
    },
    {
      name: 'stats[].id',
      type: 'string',
      description:
        'Stable React key for the cell, and its value in a selectable band. Falls back to the array index (as a string) when omitted.',
    },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: "'md'",
      description: 'Dimensional density forwarded to every cell of a read-only band.',
    },
    {
      name: 'value',
      type: 'string',
      description:
        'Selected cell id (controlled). Passing value, defaultValue or onValueChange makes the band selectable: a radiogroup filter with one cell pressed.',
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: 'Uncontrolled initial selection. Falls back to the first cell.',
    },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Fires with the newly selected cell id. Never fires with an empty string.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names merged onto the band element.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLDivElement>',
      description: 'All standard HTML attributes are forwarded to the band div.',
    },
  ],

  'stat-card': [
    {
      name: 'label',
      type: 'React.ReactNode',
      required: true,
      description: 'Small uppercase label describing the metric.',
    },
    {
      name: 'value',
      type: 'React.ReactNode',
      required: true,
      description: 'Prominent metric value rendered in a large display size.',
    },
    {
      name: 'delta',
      type: 'StatCardDelta',
      description:
        'Change indicator with value, direction ("up" | "down" | "flat"), and optional context label. Direction is announced to screen readers.',
    },
    {
      name: 'trend',
      type: 'React.ReactNode',
      description:
        'Slot for a sparkline, chart, or icon rendered next to the label. Marked aria-hidden by default.',
    },
    {
      name: 'footer',
      type: 'React.ReactNode',
      description: 'Sublabel or link rendered beneath the value.',
    },
    {
      name: 'variant',
      type: "'default' | 'highlight'",
      default: "'default'",
      description:
        'Visual emphasis. Highlight adds an accent-tinted surface, border, and glow.',
    },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: "'md'",
      description:
        'Dimensional density. Use sm for dense rows of compact cards; md is the default dashboard size.',
    },
    {
      name: 'as',
      type: "'article' | 'section' | 'div'",
      default: "'article'",
      description: 'Root element tag. Defaults to article for landmark semantics.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root element.',
    },
    {
      name: '...props',
      type: 'React.HTMLAttributes<HTMLElement>',
      description: 'All standard HTML attributes are forwarded to the root.',
    },
  ],

  'status-badge': [
    {
      name: 'status',
      type: "'healthy' | 'degraded' | 'down' | 'failed' | 'running' | 'pending' | 'queued' | 'idle' | 'complete' | 'live' | 'warn' | 'scheduled' | 'sold' | 'draft' | 'prospect' | 'pitched' | 'contracted' | 'active' | 'paused' | 'completed' | 'archived'",
      required: true,
      description:
        'Semantic admin status. Drives the underlying Badge variant, the indicator dot color, and the default label.',
    },
    {
      name: 'label',
      type: 'React.ReactNode',
      description:
        'Visible text. Defaults to the capitalized status key (e.g. "Healthy", "Running").',
    },
    {
      name: 'tone',
      type: "'subtle' | 'filled'",
      default: "'subtle'",
      description:
        'Which Badge variant family to use. Filled uses saturated backgrounds; subtle uses tinted surfaces.',
    },
    {
      name: 'indicator',
      type: 'boolean',
      default: 'true',
      description: 'Render the leading colored indicator dot.',
    },
    {
      name: 'pulse',
      type: 'boolean',
      default: 'false',
      description:
        'Animate the indicator dot with a soft pulse. Respects prefers-reduced-motion.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Additional CSS class names to merge onto the root element.',
    },
    {
      name: '...props',
      type: 'Omit<React.HTMLAttributes<HTMLSpanElement>, "children">',
      description:
        'All standard HTML attributes (except children) are forwarded to the underlying Badge element.',
    },
  ],

  // -------------------------------------------------------------------------
  // VI-427 layout primitives
  // -------------------------------------------------------------------------

  box: [
    {
      name: 'as',
      type: 'keyof React.JSX.IntrinsicElements',
      default: "'div'",
      description: 'HTML element to render.',
    },
    {
      name: 'padding',
      type: 'SpacingToken | ResponsiveProp<SpacingToken>',
      description:
        'Shorthand padding on all sides. Token-named — off-system values are TypeScript errors.',
    },
    {
      name: 'paddingX',
      type: 'SpacingToken | ResponsiveProp<SpacingToken>',
      description: 'Padding on the X axis (overrides padding for left/right).',
    },
    {
      name: 'paddingY',
      type: 'SpacingToken | ResponsiveProp<SpacingToken>',
      description: 'Padding on the Y axis (overrides padding for top/bottom).',
    },
    {
      name: 'paddingTop / paddingRight / paddingBottom / paddingLeft',
      type: 'SpacingToken | ResponsiveProp<SpacingToken>',
      description: 'Padding on a single edge.',
    },
    {
      name: 'margin / marginX / marginY / margin{Top,Right,Bottom,Left}',
      type: 'SpacingToken | ResponsiveProp<SpacingToken>',
      description: 'Margin shorthand and per-axis/edge overrides.',
    },
    {
      name: 'bg',
      type: 'SurfaceToken',
      description:
        "Token-named background surface (e.g. 'card', 'subtle', 'muted', 'popover', 'accent-subtle').",
    },
    {
      name: 'border',
      type: 'boolean | BorderToken',
      description:
        "When true uses --border-default; when a token name (e.g. 'error', 'strong') uses that border color.",
    },
    {
      name: 'borderRadius',
      type: 'RadiusToken',
      description: "Token-named border radius ('none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full').",
    },
  ],

  stack: [
    {
      name: 'as',
      type: 'keyof React.JSX.IntrinsicElements',
      default: "'div'",
      description: 'HTML element to render.',
    },
    {
      name: 'gap',
      type: 'StackSpacing | ResponsiveProp<StackSpacing>',
      default: "'md'",
      description:
        "Space between children. Token-named. Accepts a responsive { base, sm, md, lg, xl } map.",
    },
    {
      name: 'align',
      type: "'start' | 'center' | 'end' | 'stretch'",
      description: 'Cross-axis alignment (horizontal in a column flex).',
    },
    {
      name: 'justify',
      type: "'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'",
      description: 'Main-axis alignment (vertical in a column flex).',
    },
  ],

  inline: [
    {
      name: 'as',
      type: 'keyof React.JSX.IntrinsicElements',
      default: "'div'",
      description: 'HTML element to render.',
    },
    {
      name: 'gap',
      type: 'InlineSpacing | ResponsiveProp<InlineSpacing>',
      default: "'md'",
      description:
        "Space between children. Token-named. Accepts a responsive { base, sm, md, lg, xl } map.",
    },
    {
      name: 'align',
      type: "'start' | 'center' | 'end' | 'stretch' | 'baseline'",
      default: "'center'",
      description: 'Cross-axis alignment (vertical in a row flex).',
    },
    {
      name: 'justify',
      type: "'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'",
      description: 'Main-axis alignment (horizontal in a row flex).',
    },
    {
      name: 'wrap',
      type: 'boolean',
      default: 'false',
      description: 'Allow children to wrap onto multiple lines.',
    },
  ],

  'resizable-split': [
    { name: 'children', type: '[ReactNode, ReactNode]', required: true, description: 'The two panes: start (left), then end (right).' },
    { name: 'size', type: 'number', description: "The start pane's width in px. Controlled." },
    { name: 'defaultSize', type: 'number', description: "The start pane's first width in px when uncontrolled. Without it the panes start equal." },
    { name: 'onSizeChange', type: '(size: number) => void', description: "The start pane's new width in px, while dragging and on every key step. Persist it here." },
    { name: 'minStart', type: 'number', default: '0', description: "The start pane's minimum width in px." },
    { name: 'minEnd', type: 'number', default: '0', description: "The end pane's minimum width in px." },
    { name: 'step', type: 'number', default: '16', description: 'px per arrow key press. Shift + arrows step four times this.' },
    { name: 'dividerLabel', type: 'string', default: '"Resize panes"', description: "The divider's accessible name." },
  ],

  grid: [
    {
      name: 'as',
      type: 'keyof React.JSX.IntrinsicElements',
      default: "'div'",
      description: 'HTML element to render.',
    },
    {
      name: 'columns',
      type: 'number | ResponsiveProp<number> | string',
      default: '1',
      description:
        'Column count (number or responsive map), or an explicit grid-template-columns string (e.g. "1fr 2fr").',
    },
    {
      name: 'gap',
      type: 'GridSpacing | ResponsiveProp<GridSpacing>',
      default: "'md'",
      description: 'Space between cells. Token-named. Accepts a responsive map.',
    },
    {
      name: 'align',
      type: "'start' | 'center' | 'end' | 'stretch'",
      description: 'Block-axis (vertical) alignment of items within their cells.',
    },
    {
      name: 'justify',
      type: "'start' | 'center' | 'end' | 'stretch'",
      description: 'Inline-axis (horizontal) alignment of items within their cells.',
    },
  ],

  container: [
    {
      name: 'as',
      type: 'keyof React.JSX.IntrinsicElements',
      default: "'div'",
      description: 'HTML element to render.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'xl' | 'full'",
      default: "'lg'",
      description:
        'Max-width preset (sm 640px, md 768px, lg 1024px, xl 1280px, full no limit).',
    },
    {
      name: 'padding',
      type: 'ContainerSpacing',
      default: "'md'",
      description: 'Horizontal padding token.',
    },
  ],

  spinner: [
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md'",
      default: "'md'",
      description: 'Ring size. xs=12px, sm=16px, md=24px.',
    },
    {
      name: 'tone',
      type: "'default' | 'primary'",
      default: "'default'",
      description: 'Color treatment for the leading edge. default uses --text-tertiary, primary uses the --primary brand token.',
    },
    {
      name: 'label',
      type: 'string',
      description: 'Accessible label. When provided, renders role="status" with visually-hidden text. When omitted, aria-hidden="true" (decorative).',
    },
  ],

  'slow-network-bar': [
    {
      name: 'state',
      type: "'hidden' | 'visible' | 'resolving'",
      default: "'hidden'",
      description:
        "Visibility state. 'hidden' — not rendered; 'visible' — indeterminate animation active; 'resolving' — completes a full sweep then fades out (800ms). Pair with useSlowRequest for automatic threshold management.",
    },
    {
      name: 'label',
      type: 'string',
      default: "'Loading, please wait…'",
      description:
        'Accessible label announced to screen readers when the bar becomes visible. Override to describe the specific operation (e.g. "Uploading file, please wait…").',
    },
  ],
};
