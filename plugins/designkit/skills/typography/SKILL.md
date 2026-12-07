---
name: typography
description: Chooses and sets type for interfaces and reading surfaces. Use when selecting or pairing typefaces, building a type scale, fixing text that looks cramped, loose, flat or hard to read, setting line length, line height, tracking, weights or numerals, styling headings, body text, tables or long-form content, or loading web fonts. Covers fit to subject, scale construction, measure, rhythm, hierarchy through type alone, and font loading without layout shift.
license: MIT
---

# Typography

Most of an interface is text. Type choices carry more of the character and nearly all of the readability, so settle them early and apply them without exceptions.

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

### 1. Choose families for a reason

- Start from what the project already uses. A change of typeface is a brand decision. Propose it, do not slip it in.
- Pick from the reading task and the subject: long reading, dense labels, numerals, short display lines. Name the reason in one clause.
- One family is often enough. Two is the usual maximum: one for text, one for display or for data. A third needs a specific job, such as monospace for code.
- When pairing, contrast clearly (serif with sans, text face with display face) or stay within one family. Two similar sans faces look like a mistake.
- Check the family has what the content needs: the weights in use, real italics, tabular figures, the required scripts and symbols.
- In an existing project, never add a font it does not ship without asking.
- In a new project, choosing the typeface is the work. Do not fall back to a system stack only to avoid the decision: a landing page or brand surface usually deserves a chosen face. Prefer files the project can host itself. If a face loads from a third-party font host, say so in the report, because it adds a request to another company on every visit, and set a tuned fallback.
- System font stacks remain the right choice for tools and dashboards, where nothing should load and the content is the interest.

### 2. Build the scale

Use a small set of named steps. Six to eight sizes cover almost every interface.

- Body text: 16 CSS pixels minimum for reading, 14 at the smallest for dense tool interfaces. Never below 12 for anything that must be read.
- Choose a ratio by density: about 1.2 for compact tools, 1.25 to 1.333 for general use, 1.5 or more only for display-led marketing pages.
- Sizes in `rem`, so user font settings are respected.
- Large headings may scale fluidly between a minimum and maximum. Body text should not shrink with the viewport.

Before defining a type scale or fluid sizes, read [references/scale-and-rhythm.md](references/scale-and-rhythm.md).

### 3. Set measure, leading and tracking

| Setting | Rule |
|---|---|
| Measure | 45 to 75 characters per line for body text. About 66 is comfortable. Shorter for narrow columns and captions. |
| Line height | 1.5 to 1.7 for body. Tighter as size grows: 1.1 to 1.25 for large headings. Unitless values. |
| Tracking | Leave body text alone. Tighten large display type slightly. Open up small all-caps labels. |
| Alignment | Left aligned, ragged right for most text. Center only short blocks of up to three lines. Avoid justified text on the web. |
| Paragraph spacing | Space between paragraphs, roughly the line height. Not indent plus space. |

Long line lengths are the most common readability defect. Constrain the text block with a `max-width` in `ch`, not the whole layout.

### 4. Make hierarchy with as little as possible

Hierarchy comes from size, weight, color and space, usually in that order of strength. Change one or two per level, not all four.

- Three levels of emphasis cover most screens: primary, secondary, tertiary. More levels blur together.
- Prefer two weights, for example regular and semibold. Avoid weights lighter than regular for text below about 24 pixels.
- De-emphasize with a calmer color that still passes contrast, not with tiny size.
- Space above a heading is larger than space below it, so the heading belongs to what follows.
- Do not skip heading levels for visual effect. Style the correct level.

### 5. Handle the details

- Tabular, lining figures for numbers in tables and anything that updates in place. Right-align numeric columns.
- Real typographic characters: curly quotes, apostrophes, proper ellipsis, a multiplication sign for dimensions.
- No faux bold or faux italic. If the weight or style is not loaded, load it or do not use it.
- All caps only for short labels, with added tracking. Never for sentences.
- Balance headline wraps and avoid single-word last lines where the platform supports `text-wrap`.
- Links in running text are underlined or otherwise distinguishable without relying on color.
- Text must remain readable at 200 percent zoom and with user-increased spacing, without clipping.

### 6. Load fonts without harm

Before adding, changing or loading a web font, read [references/font-loading.md](references/font-loading.md). In short: self-host or use what the project has, subset, preload only the critical file, use `font-display: swap` or `optional`, and tune a fallback so the swap does not shift layout.

## Checks before finishing

- Body line length is within range at every width.
- No more than two families and three or four weights are loaded.
- Every text style comes from the scale. No one-off sizes.
- Numbers in tables align.
- Headings are in order and each belongs visibly to its content.
- Text passes contrast, including muted text and text over images.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [scale-and-rhythm.md](references/scale-and-rhythm.md) | You are creating a type scale, setting fluid heading sizes, or tuning a dense interface or a long-form reading page. |
| [font-loading.md](references/font-loading.md) | The work adds a web font, changes how fonts load, or text shifts or flashes while the page loads. |
