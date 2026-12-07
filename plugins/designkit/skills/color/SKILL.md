---
name: color
description: Builds and applies color systems for interfaces. Use when choosing a palette, defining color tokens or roles, adding dark mode or another theme, fixing low contrast or muddy, harsh or inconsistent color, picking status, chart or accent colors, or converting a brand color into a full interface palette. Covers role-based tokens, perceptual color spaces, contrast requirements, neutrals, state colors, theming and data colors.
license: MIT
---

# Color

Color in an interface is a system of roles, not a set of swatches. Decide what each color is for, derive the values in a perceptual space, check contrast by measurement, and apply colors only through their roles.

## Project context

Design decisions belong to the project, so read them before making new ones.

1. Look for existing decisions in this order: `DESIGN.md` or `.designkit/context.md` at the project root, then token sources (CSS custom properties, theme or framework config), then existing components and pages. What already exists wins over any default in this skill. Depart from it only when the user asks, and say that you did.
2. Detect the stack from the project files before writing code, and write in that stack. In an existing project, never add a framework, library or font it does not already use without asking. In a new, empty project those choices are part of the job: make them for the subject, state them in the report, and say plainly if anything loads from a third-party host.
3. Change only what the request needs. When you notice a nearby problem that was not asked about, report it in one line and leave it alone.
4. When there is no record and the work is larger than a single fix, offer to save decisions in `.designkit/context.md` under these headings: Product and audience, Direction, Type, Color, Space and layout, Motion, Components, Decisions log. Ask before creating the file. Add to it; leave other sections as they are.
5. Without file access, keep the same headings in a "Design context" block in the reply so the user can paste it into the next conversation.
6. Never invent facts about the product, audience, brand or content. Ask one short question when the answer would change the design. Otherwise state the assumption in one line and continue.
7. This skill works alone. It needs no network access, account, API key or other skill.

## Procedure

### 1. Start from roles

Name colors by job, never by appearance. A minimal role set:

| Role | Job |
|---|---|
| `background` | The page |
| `surface`, `surface-raised` | Cards, panels, popovers |
| `text`, `text-muted` | Primary and secondary text |
| `border`, `border-strong` | Dividers and control outlines |
| `accent`, `on-accent` | Primary action, and text placed on it |
| `focus` | Focus indicator |
| `success`, `warning`, `danger`, `info` | Status, each with a subtle background and a readable text variant |

Components use roles. Roles point at palette steps. Changing a theme means repointing roles, not editing components.

### 2. Decide the stance before the hues

Decide how much of the screen is color and where the palette comes from. For most product interfaces: neutrals cover about nine tenths of the surface, one accent marks the primary action, and status colors appear only when there is a status. Marketing surfaces can carry more color, with fewer elements.

Take the hue from something specific to the product: an existing brand color, a material, a place, an object from the domain. Record the source.

### 3. Derive the palette in a perceptual space

Work in OKLCH, where equal lightness numbers look equally light across hues. Build a ramp of about ten to twelve steps per hue by stepping lightness evenly and adjusting chroma so the ends are less saturated than the middle. Tint the neutrals slightly toward the accent hue, or its complement, so grays have a temperature.

Before defining a new palette or extending one, read [references/palettes.md](references/palettes.md) for ramp construction, worked values and how to measure contrast.

### 4. Measure contrast

Never judge contrast by eye. Compute it.

| Pair | WCAG 2.2 AA minimum |
|---|---|
| Body text on its background | 4.5:1 |
| Large text, 24 px regular or about 18.7 px bold and up | 3:1 |
| Control boundaries, icons that carry meaning, focus indicators | 3:1 against adjacent colors |
| Placeholder and muted text that must be read | 4.5:1 |
| Disabled controls | Exempt, but keep them legible |

Check every text and background pair that can occur, including text on accent, text on status backgrounds, text over images, hover and selected states, and every theme. Text over an image needs a scrim or a solid backing so the worst part of the image still passes.

### 5. Never let color carry meaning alone

Pair status color with an icon, a label or a shape. Links in running text need an underline or another non-color cue. Charts need labels, patterns or direct annotation as well as hue. About one in twelve men has a color vision deficiency. Red against green is the most common failure.

### 6. Theme by remapping roles

Dark mode is a second mapping of the same roles, not an inversion. Before adding or changing a dark mode or any other theme, read [references/themes.md](references/themes.md). In short: dark surfaces get lighter as they rise, saturated colors are reduced in chroma and raised in lightness, pure black and pure white are avoided for large areas, and shadows give way to surface steps and borders.

## Rules of thumb

- One accent. A second accent color needs a distinct, stated job.
- The accent marks what can be acted on. Do not also use it for decoration, or users cannot tell what is clickable.
- Interactive states step along the ramp: hover one step, pressed two steps. Do not invent new hues for states.
- Borders and dividers are quieter than you think they should be. Raise contrast only where the border is the sole indicator of a control.
- Gradients move between neighboring hues or between lightness steps of one hue. Distant hues turn gray in the middle unless interpolated in a perceptual space.
- Red is reserved for destructive actions and errors. Do not use it as a brand accent on screens that also show errors, unless the two are clearly distinguished.
- Use `color-mix()` and relative color syntax for derived states where the project's browser support allows. Otherwise precompute the steps.
- Set `color-scheme` so native controls and scrollbars match the theme.

## Data colors

- Categorical: up to about eight clearly different hues at similar lightness. Beyond that, group or label directly.
- Sequential: one hue, even lightness steps, light for low and dark for high in light themes.
- Diverging: two hues meeting at a neutral midpoint, only when the data has a meaningful center.
- Keep data colors distinct from status colors so a red series is not read as an error.

## Checks before finishing

- Every color in components is a role token. No raw values outside the token definitions.
- All text pairs measured and passing in every theme.
- Status and selection are distinguishable without color.
- Accent appears only on actionable or selected things.
- Focus indicator is visible on every background it can land on.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [palettes.md](references/palettes.md) | You are creating or extending a palette, deriving state colors, or need to compute a contrast ratio by hand. |
| [themes.md](references/themes.md) | The task adds, changes or fixes dark mode, high contrast or a brand theme. It has the dark ramp, the theme switch structure and the per-theme test list. |
