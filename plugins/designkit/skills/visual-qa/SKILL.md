---
name: visual-qa
description: Verifies rendered interfaces by looking at them and reports defects with evidence. Use after building or changing UI, when asked to check, review, audit, polish or QA a page or component, when comparing an implementation against a design or a previous version, or before calling frontend work done. Works with any available browser, preview or screenshot tool and has a fallback when none exists. Covers viewport and state sweeps, how to read a screenshot for defects, measurement, finding reports and fix verification.
license: MIT
---

# Visual QA

Code that looks right can render wrong. This skill is the habit of looking at the result, at several sizes and states, finding what is off, confirming it by measurement, fixing it and looking again.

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

### 1. Find a way to see the result

Use whatever the session provides. Do not install anything.

| Available | Use it for |
|---|---|
| A browser automation or preview tool | Navigate, resize, screenshot, read the DOM and accessibility tree, run measurement scripts, read console and network errors |
| A screenshot or headless render command already in the project | Screenshots at fixed widths |
| A running dev server with no browser tool | Ask the user for screenshots at the widths below |
| Nothing | The static fallback in step 7 |

If the project has a dev server command, use the project's own. Do not start servers the project does not define.

### 2. Set the sweep

Choose the matrix before looking. Record it so the coverage statement is honest.

- **Widths.** 320, 375, 768, 1024, 1280, 1366, 1440, plus one width just below each breakpoint the project defines. Laptop widths between 1024 and 1440 are where layered desktop layouts collide. Layouts break before breakpoints more than at them.
- **States.** Default, then each reachable state: hover and focus on key controls, open menus and dialogs, form errors, loading, empty, long content.
- **Themes.** Each theme the project supports. Check at least the densest screen in every theme.
- **Scope.** For a change, the changed views plus anything sharing the changed components or tokens.

For a small fix, a reduced sweep is fine: the affected view at narrow, medium and wide, in each theme.

### 3. Read each screenshot systematically

Do not glance and approve. Scan in a fixed order: edges, then structure, then text, then details. Before reviewing the first screenshot, read [references/reading-screenshots.md](references/reading-screenshots.md). It lists each defect type, what it looks like, its usual cause and how to confirm it. In brief:

1. **Edges.** Anything cut off, touching the viewport edge, or causing horizontal scroll.
2. **Overlap.** Elements on top of each other, text over text, sticky elements covering content.
3. **Alignment.** Edges that nearly line up but do not. Uneven gaps between like items.
4. **Text.** Wrapping one word per line, orphans, truncation that hides meaning, overflow out of containers, lines too long.
5. **Hierarchy.** Whether the most important thing is the most prominent.
6. **Consistency.** The same component looking different in two places.
7. **Contrast and legibility.** Low-contrast text, text over busy images.
8. **Emptiness and density.** Large accidental gaps, or cramped clusters.
9. **Images.** Stretched, squashed, blurry, missing, or cropping the subject.
10. **State.** Focus visible, selected item marked, errors shown next to their fields.

### 4. Confirm by measurement

A screenshot suggests a defect. A measurement confirms it. When the tool can run script in the page or read computed styles:

- Overflow: compare the document's scroll width with the viewport width. Find elements whose right edge exceeds the viewport.
- Clipping: elements whose scroll size exceeds their client size with hidden overflow.
- Overlap: compare bounding rectangles of the suspect elements.
- Alignment and spacing: read the left edges and gaps as numbers.
- Contrast: compute the ratio from computed foreground and background colors.
- Target size: read bounding rectangles of interactive elements.

When the tool can run script in the page, read [references/measurements.md](references/measurements.md) and use its snippets instead of writing new ones. Also read the console for errors and failed requests. A missing font or image explains many visual defects.

### 5. Record findings

One record per defect:

| Field | Content |
|---|---|
| What | The defect in one sentence |
| Where | View, selector or component, and file and line when known |
| Conditions | Width, state, theme |
| Severity | Blocker (unusable or content lost), major (clearly broken or misleading), minor (polish) |
| Evidence | Measured, seen in screenshot, read from code, or inferred |
| Fix | The specific change |

Severity and evidence are separate. A minor issue that was measured is certain. A blocker that was inferred needs confirming. Do not pad the list with matters of taste. Separate defects from suggestions.

### 6. Fix and re-verify

Fix in order of severity, at the source (token or component) where the defect originates. After each fix, re-capture the same view under the same conditions and confirm the defect is gone. Then check the neighbors: other widths of the same view and other users of the same component. Stop after two or three rounds and report what remains. Do not loop indefinitely on polish.

To limit review to what a change introduced, capture the same matrix before the change (or from the unchanged running version) and compare view by view. Do this without touching the user's version control state.

### 7. Static fallback

When nothing can render the page, reason through the same checklist against the code: fixed widths and heights, missing wrap rules, absolute positioning, unconstrained text, missing `min-width: 0` on flex and grid children, images without dimensions, literal colors that may fail contrast. Label every finding from this tier as unverified in render, and say so in the summary.

### 8. Report coverage

End with what was checked and what was not: widths, states, themes, tools used, and anything that could not be reached, such as views behind sign-in. "Verified" means it was seen. Otherwise say "not verified".

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [reading-screenshots.md](references/reading-screenshots.md) | You have a rendered page or screenshot to review. |
| [measurements.md](references/measurements.md) | A browser tool that can evaluate script is available and you need to confirm overflow, clipping, overlap, alignment, contrast, target size, fonts or images. |
