---
name: layout
description: Composes page and screen layouts with clear hierarchy and consistent spacing. Use when arranging a page, section, dashboard, form or card grid, when a design feels cluttered, flat, unbalanced, cramped or all the same, when choosing a grid, spacing scale, max widths or alignment, or when implementing structure with CSS grid and flexbox. Covers hierarchy, grouping, spacing systems, grids, composition, density and layout patterns chosen from content.
license: MIT
---

# Layout

Layout decides what is seen first, what belongs together and where the eye goes next. It is done with position, size and space before color or decoration get involved.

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

### 1. Rank the content

List what is on the screen and rank it: one primary thing, a few secondary, the rest tertiary. If everything is important, nothing will read as important. The ranking has to be real. Ask what a user who reads only one thing should read.

### 2. Group before arranging

Things that belong together sit closer to each other than to anything else. Proximity is the strongest grouping signal and costs nothing. Add a shared background, a border or a heading only when space alone is not enough. A box around every group is a sign that spacing is not doing its job.

The rule for any pair of gaps: space inside a group is smaller than space between groups, which is smaller than space between sections. Keep at least a clear step between each level.

### 3. Use a spacing scale

Pick spacing from a fixed scale and nothing else. A base of 4 pixels with steps such as 4, 8, 12, 16, 24, 32, 48, 64, 96 covers nearly everything. Small steps separate related items. Large steps separate sections. Arbitrary values such as 13 or 22 pixels are the usual cause of a layout that feels slightly off.

Before setting up spacing tokens or a grid, or when diagnosing a layout defect, read [references/spacing-and-grids.md](references/spacing-and-grids.md).

### 4. Choose the pattern from the content

Let the kind of content pick the structure.

| Content | Pattern |
|---|---|
| Long reading | One column at a readable measure, with optional side notes |
| A list with detail | Master and detail split, or list that expands in place |
| Parallel items to compare | Even grid or table, aligned attributes |
| A sequence | Steps in order, numbered or connected |
| A single object to work on | Canvas with tool regions around it |
| Mixed summary | Uneven grid where size follows importance |
| One message and one action | A single focused block, generous space |

Do not start from a familiar template and pour content in. A row of three equal cards implies three equal, parallel things. Use it only when that is true.

### 5. Align to few lines

Every element should share an edge or a center line with something else. Count the distinct left edges in a view. Fewer is calmer. Mixed alignment within one group, some centered and some left, reads as an accident. Center alignment suits short, symmetrical content. Left alignment suits anything read in sequence.

Align by what the eye sees, not by the box: icons and text often need a pixel or two of optical adjustment, and text should align on its baseline across columns.

### 6. Create contrast in size and space

A layout where every block has the same width, padding and gap looks flat. Give the primary element clearly more size or more surrounding space than the rest. Vary the rhythm between sections: a tight dense block next to an open one reads better than uniform bands. Asymmetry with a clear anchor is often more interesting than symmetry and just as orderly.

Empty space is an active part of the composition. It directs attention to what it surrounds. Do not fill it because it is there.

### 7. Constrain widths

- Text blocks: a maximum measure of about 45 to 75 characters.
- Page content: a maximum width so lines and gaps do not stretch without limit on large screens.
- Forms: fields sized to their expected input, in a column narrower than the page.
- Full-bleed elements are a deliberate contrast against a constrained column, used sparingly.

### 8. Build it with the right tool

- CSS grid for two-dimensional structure and for anything that must align across rows and columns.
- Flexbox for one-dimensional rows or columns of items that share space.
- `gap` for spacing between siblings, not margins on children.
- Intrinsic sizing (`minmax`, `auto-fit`, `min()`, `clamp()`) so the layout adapts without a breakpoint for every case.
- Logical properties (`margin-inline`, `padding-block`) so the layout works in right-to-left scripts.
- Source order follows reading order. Do not reorder visually in a way that breaks keyboard and screen reader order.

## Density

Match density to the audience and task. Expert tools used all day want compact rows and much information per screen, held together by strict alignment. Persuasive or first-visit pages want fewer, larger elements. Keep one density per region and make the change between regions obvious.

## Checks before finishing

- Squint test: with details blurred, the primary element is still obviously first.
- Every gap is a value from the scale.
- Inside-group gaps are smaller than between-group gaps everywhere.
- The number of distinct alignment edges is small and deliberate.
- No container exists only to draw a box.
- Nothing stretches to an unreadable width on a wide screen or collapses at a narrow one.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [spacing-and-grids.md](references/spacing-and-grids.md) | You are defining a spacing scale or grid, writing grid or flex CSS for a page structure, or a layout shows a symptom such as horizontal scroll, ragged card heights or boxes inside boxes. It has a symptom-to-cause table. |
