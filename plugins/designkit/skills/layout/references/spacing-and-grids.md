# Spacing and grids

## Spacing tokens

```css
:root {
  --space-1: 0.25rem;  /*  4px  icon to label, tight pairs */
  --space-2: 0.5rem;   /*  8px  related items */
  --space-3: 0.75rem;  /* 12px  control padding */
  --space-4: 1rem;     /* 16px  default gap */
  --space-6: 1.5rem;   /* 24px  between groups */
  --space-8: 2rem;     /* 32px  card padding, group breaks */
  --space-12: 3rem;    /* 48px  between sections, compact */
  --space-16: 4rem;    /* 64px  between sections */
  --space-24: 6rem;    /* 96px  major page divisions */
}
```

- Use the scale the project already has. Extend it only when a real gap exists in the scale.
- Larger steps grow faster than smaller ones because the eye judges space proportionally: the difference between 4 and 8 is obvious, between 64 and 68 it is invisible.
- Section spacing can be fluid: `padding-block: clamp(3rem, 8vw, 6rem)`.

## Applying the grouping rule

For a card containing a title, a description and two buttons, inside a grid of cards, inside a page section:

| Relationship | Gap |
|---|---|
| Title to description | `--space-2` |
| Description to buttons | `--space-4` |
| Between the two buttons | `--space-2` |
| Card padding | `--space-6` |
| Between cards | `--space-6` |
| Section heading to card grid | `--space-8` |
| Between sections | `--space-16` |

Padding inside a container should be at least as large as the largest gap between its children, or the content looks like it is escaping.

## Stacks, clusters and the owner of space

- A parent owns the space between its children. Use `gap` on the parent. Children carry no outer margins. This keeps components reusable in any context.
- A vertical stack: `display: grid; gap: var(--space-4)` or flex column.
- A cluster of inline items that wraps: `display: flex; flex-wrap: wrap; gap: var(--space-2)`.
- Exceptions to a stack's rhythm, such as extra space above a heading, are set on the stack with a selector, not on the child component.

## Grids

**Column grid.** Twelve columns divide evenly into halves, thirds, quarters and sixths. Use it for page-level structure. Smaller viewports use fewer columns: four on phones, eight on tablets is a common arrangement.

```css
.page {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--space-6);
  max-width: 80rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2.5rem);
}
```

**Intrinsic grid.** For collections of similar items, let the content decide the column count with no breakpoints:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: var(--space-6);
}
```

`auto-fit` stretches items to fill the row. `auto-fill` keeps empty tracks, which stops a single item from spanning the full width.

**Content with breakouts.** A reading column where some elements go wider:

```css
.article {
  display: grid;
  grid-template-columns:
    [full-start] minmax(1rem, 1fr)
    [content-start] min(66ch, 100% - 2rem) [content-end]
    minmax(1rem, 1fr) [full-end];
}
.article > * { grid-column: content; }
.article > .wide { grid-column: full; }
```

**Subgrid.** When items in a row of cards need their internal parts aligned with each other (titles, bodies, footers), make each card a subgrid of the parent rows so the tracks are shared.

**Sidebar layout.** A fixed-width region next to a flexible one that stacks when space runs out:

```css
.with-sidebar { display: flex; flex-wrap: wrap; gap: var(--space-6); }
.with-sidebar > .sidebar { flex: 1 1 16rem; }
.with-sidebar > .main { flex: 999 1 60%; min-width: 0; }
```

## Common defects and causes

| Symptom | Likely cause | Fix |
|---|---|---|
| Layout feels slightly off | Off-scale spacing values | Snap every gap to the scale |
| Everything looks equally important | Uniform size and spacing | Enlarge or isolate the primary element |
| Groups are hard to tell apart | Inside and between gaps are equal | Tighten inside, widen between |
| Boxes inside boxes inside boxes | Borders used in place of space | Remove containers, use proximity |
| Horizontal scroll at narrow widths | Fixed widths, long unbroken strings, grid children without `min-width: 0` | Use fluid widths, allow wrapping, set `min-width: 0` |
| Ragged card heights and misaligned buttons | Each card lays out independently | Equal-height rows plus subgrid or push the footer down with auto margin |
| Text touching container edges | Missing padding at small sizes | Minimum inline padding of 1rem |
| Content stretched across a wide monitor | No maximum width | Constrain the container and the text measure |
| Vertical centering looks low | Mathematical center | Shift up slightly. Optical center sits above true center. |

## Z-axis

Keep a small named set of layers: base, sticky, dropdown, overlay, modal, toast. Assign z-index values as tokens. Avoid arbitrary large numbers. Create stacking contexts deliberately with `isolation: isolate` on components so their internals cannot leak above unrelated content.
