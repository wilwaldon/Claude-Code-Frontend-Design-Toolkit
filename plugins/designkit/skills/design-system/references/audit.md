# Auditing a codebase for system drift

An audit answers three questions with numbers: how many distinct values exist per category, which of them bypass the tokens, and which components duplicate each other. Use the search tools available in the session. Read-only. Nothing needs to be installed.

## What to search for

Search style sources: stylesheets, component files with inline or scoped styles, utility class usage, theme config. Exclude dependencies, build output and generated files.

| Category | Patterns to look for |
|---|---|
| Colors | Hex values of 3, 4, 6 or 8 digits. `rgb(`, `rgba(`, `hsl(`, `hsla(`, `oklch(`, `oklab(`, `color-mix(`. Named colors in declarations. Arbitrary color values in utility classes. |
| Font sizes | `font-size:` with a literal. Arbitrary size utilities. |
| Font families | `font-family:` declarations outside the token source. |
| Font weights | `font-weight:` literals. Count distinct weights. |
| Spacing | `margin`, `padding`, `gap`, `inset` and position offsets with literal lengths. Arbitrary spacing utilities. |
| Radii | `border-radius:` literals. |
| Shadows | `box-shadow:` and `filter: drop-shadow(` literals. |
| Durations and easings | `transition`, `animation`, `duration`, `cubic-bezier(` literals. `transition: all`. |
| Layers | `z-index:` literals, especially large ones. |
| Breakpoints | `@media` and `@container` conditions with literal widths. |
| Overrides | `!important`. Inline `style` attributes. |

## How to summarize

For each category, report:

1. Number of distinct values.
2. The most used values, with counts. These are the de facto system.
3. Near duplicates: values within a small distance of each other, such as `#333`, `#343434` and `#363636`, or 14, 15 and 16 pixel paddings.
4. Outliers used once or twice.
5. How many uses go through tokens and how many are literals.

Example summary:

```text
Colors: 47 distinct values, 31 literal. 14 grays within 6% lightness of each other.
Font sizes: 11 distinct (12, 13, 14, 15, 16, 17, 18, 20, 22, 24, 32). Scale has 6.
Spacing: 23 distinct. 71% of uses are multiples of 4. 9 values used once.
Radii: 6 distinct (2, 4, 6, 8, 12, 9999).
z-index: 12 distinct, max 99999.
!important: 38 uses, 22 in one file.
```

## Turning findings into a plan

1. **Cluster.** Group near-duplicate values. Each cluster becomes one token. Choose the most used value in the cluster, or the one that passes contrast.
2. **Map.** Write a table from every old value to its token. This is the migration script, whether applied by hand or by search and replace.
3. **Flag.** List values that map to nothing. Each is a decision: add a token or change the design.
4. **Order.** Migrate the category with the worst drift and the lowest visual risk first. Colors and spacing usually give the most benefit. Radii and shadows are quick.
5. **Estimate visible change.** Say which replacements will be invisible and which will shift appearance, so review can focus.

## Component duplication

- List components by kind: buttons, inputs, modals, cards, badges, menus.
- For each kind with more than one implementation, compare anatomy, variants and states.
- Recommend one to keep, usually the most complete and most used, and list call sites of the others.
- Note one-off styled elements that reimplement a component inline, such as a styled `div` acting as a button.

## Accessibility and theming checks during the audit

While reading styles, also note:

- Color pairs that fail contrast.
- Focus styles removed without replacement (`outline: none` with no alternative).
- Colors hard-coded in a way that breaks dark mode.
- Fixed pixel font sizes that ignore user settings.
- Animations with no reduced-motion handling.

These go in the report as separate findings. They are defects, not drift.

## Reporting

Keep the report to one screen where possible:

1. Headline counts per category, before.
2. Proposed token set with sizes: for example 12 grays, 7 type steps, 9 spacing steps.
3. The mapping table, or its location.
4. Decisions needed from the user.
5. Migration order with risk per step.

After migration, run the same searches again and report the counts after. The audit is its own regression test.
