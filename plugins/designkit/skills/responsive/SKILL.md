---
name: responsive
description: Makes interfaces work across screen sizes, input methods and user settings. Use when building or fixing layouts for phones, tablets and wide screens, choosing breakpoints, making tables, navigation, forms, images or type adapt, dealing with horizontal scroll or overflow, sizing touch targets, or supporting zoom, orientation and container-based layouts. Covers content-driven breakpoints, fluid sizing, container queries, input modes and responsive patterns for hard components.
license: MIT
---

# Responsive

Responsive design is one layout that adapts to the space, the input method and the user's settings. It is not three fixed designs for three devices.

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

### 1. Start narrow and let content set the breakpoints

Build the narrowest layout first, about 320 CSS pixels, with the content in priority order. Then widen the viewport until the layout looks wrong: lines too long, too much empty space, items that could sit side by side. Add a breakpoint there. Breakpoints come from the content, not from a list of device widths.

If the project already defines breakpoints, use those. Do not add a second set.

### 2. Prefer fluid and intrinsic techniques to breakpoints

Many layouts need no media query at all.

- Grids that choose their own column count with `auto-fit` and `minmax()`.
- Flex rows that wrap.
- `clamp()` for sizes and spacing that scale between bounds.
- `min()` and `max()` for widths, for example `width: min(100% - 2rem, 70rem)`.
- Relative units: `rem` for type and spacing, `%` and `fr` for widths, `ch` for measure.

### 3. Use container queries for components

A component should respond to the space it is given, not to the viewport, because the same component appears in a wide main column and a narrow sidebar. Declare a container on the parent and query it in the component. Reserve viewport media queries for page-level structure.

```css
.card-list { container-type: inline-size; }

@container (min-width: 32rem) {
  .card { grid-template-columns: 8rem 1fr; }
}
```

### 4. Design for the input method, not the screen size

A small window on a desktop has a mouse. A large tablet has fingers. Detect capability, not width.

- `@media (hover: hover)` for hover-only enhancements. Nothing essential lives behind hover.
- `@media (pointer: coarse)` to enlarge targets and spacing for touch.
- Target size: at least 24 by 24 CSS pixels with spacing, which is the WCAG 2.2 AA minimum. Aim for about 44 by 44 for primary touch controls. The visible shape may be smaller if the hit area is padded.
- Keep at least 8 pixels between adjacent targets.
- Place primary actions within thumb reach on phones, toward the bottom of the screen.
- Every gesture has a visible, single-pointer alternative.

### 5. Respect user settings

- Text scales with the user's font size setting: sizes in `rem`, no fixed-height text containers.
- The page works at 200 percent zoom, and reflows to a single column at 400 percent (equivalent to 320 pixels wide) without horizontal scrolling, except for content that needs two dimensions such as data tables and maps.
- Never disable zoom in the viewport meta tag.
- Both orientations work unless one is essential.
- Honor safe areas on devices with notches and rounded corners using `env(safe-area-inset-*)`.
- Use dynamic viewport units (`dvh`, `svh`) for full-height layouts so browser chrome does not clip content.

### 6. Adapt the hard components deliberately

Navigation, tables, forms, images and modals each need a chosen strategy. Before adapting any of these, read its section in [references/patterns.md](references/patterns.md) and choose one strategy.

### 7. Verify at real widths

Check at 320, about 375, about 768, about 1024, 1280 or 1440, and at least one width between two breakpoints, because layouts usually break just before a breakpoint, not at it. Drag the width continuously if the tool allows. Look for horizontal scroll, clipped or overlapping content, text that wraps one word per line, and controls that move out of reach.

## Rules

- Same content and capability at every size. Do not hide features on small screens. Reorganize them.
- No horizontal page scroll. Scrollable regions inside the page are fine when they are obvious and keyboard reachable.
- Images and media never exceed their container: `max-width: 100%; height: auto`.
- Reserve space for images and embeds with `width` and `height` attributes or `aspect-ratio`, so the page does not jump as they load.
- Serve appropriately sized images with `srcset` and `sizes`.
- Long words, URLs and user content can break: `overflow-wrap: anywhere` where needed, and `min-width: 0` on flex and grid children that hold text.
- Fixed and sticky elements take little vertical space on short screens. Check landscape phones.
- Do not detect devices by user agent to change layout.

## Checks before finishing

- No horizontal scroll at 320 pixels.
- Line length stays readable on the widest screen.
- All functionality is reachable by touch, by mouse and by keyboard.
- Layout holds at 200 percent zoom and with larger default font size.
- Components behave when placed in a narrow container on a wide screen.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [patterns.md](references/patterns.md) | The page contains navigation with more than a few items, a data table, a form, responsive images, a dialog or a dashboard that must work on a narrow screen. |
