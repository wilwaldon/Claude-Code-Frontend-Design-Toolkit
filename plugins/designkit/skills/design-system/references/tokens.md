# Token architecture

## Starter set

A minimal complete system in CSS custom properties. Adapt names to the project's conventions and place it in the project's token mechanism.

```css
:root {
  /* Primitive: color ramps live here (see the project's palette) */

  /* Semantic: color */
  --color-background: var(--gray-1);
  --color-surface: var(--gray-2);
  --color-surface-raised: white;
  --color-text: var(--gray-12);
  --color-text-muted: var(--gray-9);
  --color-border: var(--gray-4);
  --color-border-strong: var(--gray-6);
  --color-accent: var(--accent-9);
  --color-accent-hover: var(--accent-10);
  --color-on-accent: white;
  --color-focus: var(--accent-8);
  --color-danger: var(--red-9);
  --color-danger-subtle: var(--red-2);
  --color-danger-text: var(--red-11);
  /* success, warning, info follow the same three-part pattern */

  /* Type */
  --font-sans: system-ui, sans-serif;
  --font-mono: ui-monospace, monospace;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.563rem;
  --text-2xl: 1.953rem;
  --leading-tight: 1.15;
  --leading-body: 1.6;
  --weight-regular: 400;
  --weight-strong: 600;

  /* Space */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  /* Shape */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
  --radius-full: 999px;
  --border-width: 1px;

  /* Elevation */
  --shadow-sm: 0 1px 2px oklch(0 0 0 / 0.06);
  --shadow-md: 0 4px 12px oklch(0 0 0 / 0.08);
  --shadow-lg: 0 12px 32px oklch(0 0 0 / 0.12);

  /* Motion */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

  /* Layers */
  --layer-sticky: 10;
  --layer-dropdown: 20;
  --layer-overlay: 30;
  --layer-modal: 40;
  --layer-toast: 50;

  /* Focus */
  --focus-ring: 2px solid var(--color-focus);
  --focus-offset: 2px;
}
```

## Tier rules

**Primitive.** Named by what they are: hue plus step, or a scale step. No meaning attached. Complete ramps even if not every step is used yet, so semantic tokens can be repointed without inventing values.

**Semantic.** Named by role. Each one answers "what is this for". Every color used by a component is a semantic token. This is the tier themes change.

**Component.** Scoped to the component, with the semantic token as the default:

```css
.button {
  --button-bg: var(--color-accent);
  --button-fg: var(--color-on-accent);
  background: var(--button-bg);
  color: var(--button-fg);
}
.button[data-variant="danger"] { --button-bg: var(--color-danger); }
```

Variants set component tokens. The rules that consume them are written once.

## Naming patterns

| Pattern | Example | Note |
|---|---|---|
| category-role | `--color-text` | Base form |
| category-role-variant | `--color-text-muted` | Variation of a role |
| category-role-state | `--color-accent-hover` | Interaction state |
| category-step | `--space-4`, `--text-lg` | Scales |
| component-property | `--button-padding-inline` | Component tier |

Avoid names that encode a value (`--space-16px`), an appearance (`--color-light-blue`) or a single location (`--header-blue`). They become wrong the first time the value changes.

## Paired tokens

Colors that are used together are defined together so contrast is checked once: a fill and the text that sits on it (`accent` and `on-accent`), a subtle status background and its text. A component that uses a fill always uses its paired text token.

## Themes

A theme overrides semantic tokens only:

```css
[data-theme="dark"] {
  --color-background: var(--gray-dark-1);
  --color-surface: var(--gray-dark-2);
  --color-surface-raised: var(--gray-dark-3);
  --color-text: var(--gray-dark-12);
  --color-text-muted: var(--gray-dark-9);
  --color-accent: var(--accent-dark-9);
  --shadow-md: 0 0 0 1px var(--gray-dark-5);
}
```

A check worth automating: every semantic color token defined in the base theme is also defined in each other theme.

## Density and scale modes

Spacing and control heights can be themed the same way for a compact mode:

```css
[data-density="compact"] {
  --control-height: 2rem;
  --space-row: var(--space-2);
}
```

## Interchange formats

When tokens must be shared with design tools or other platforms, keep one source file and generate the rest. A common shape for a token source is nested JSON with a value and a type per token, following the Design Tokens Community Group draft format. Use the pipeline the project already has. Do not add a build step for a system that only targets the web.

## Documentation outline

Keep it short. One file.

1. Principles: three to five statements that settle arguments.
2. Color: roles, where each is used, pairs, themes.
3. Type: families, the scale, which step for which job.
4. Space and layout: the scale, grouping rule, grid, breakpoints.
5. Shape and elevation: radii, borders, shadows, when to use which.
6. Motion: durations, easings, reduced-motion behavior.
7. Components: list, with variants, and what not to do.
8. Change process: how a token or component is added, and who decides.
