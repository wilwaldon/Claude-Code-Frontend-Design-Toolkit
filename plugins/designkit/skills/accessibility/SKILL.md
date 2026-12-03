---
name: accessibility
description: Builds and reviews interfaces for accessibility against WCAG 2.2 AA. Use when creating or auditing pages and components for keyboard access, screen reader support, focus management, color contrast, form labelling, headings and landmarks, ARIA usage, target size, zoom and reflow, or when asked to make something accessible or fix accessibility issues. Separates what can be checked by reading code, what needs a rendered page and what needs a person, and reports findings with evidence and criterion.
license: MIT
---

# Accessibility

Accessible interfaces are built that way from the first element chosen. Retrofitting costs more and misses more. The target is WCAG 2.2 level AA. The method is: correct semantics first, keyboard second, names and states third, then visual requirements, then verification that is honest about what was and was not checked.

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

### 1. Use the right element

Native HTML elements carry role, keyboard behavior and state for free. Choose them before anything else.

- Actions are `button`. Navigation is `a` with an `href`. Never a clickable `div` or `span`.
- Form controls are `input`, `select`, `textarea`, each with a `label`.
- Structure uses `header`, `nav`, `main`, `aside`, `footer`, with one `main` per page.
- Headings describe the outline, in order, without skipped levels. One `h1`.
- Lists are lists. Tables of data are tables, with header cells.
- The page has a `lang` attribute and a descriptive `title`.

ARIA changes what assistive technology is told. It adds no behavior. Use it only when no native element does the job, and then implement the full keyboard pattern. Wrong ARIA is worse than none.

### 2. Make everything work by keyboard

- Tab reaches each interactive element, and Enter, Space or the arrow keys operate it the way its pattern expects.
- Focus order follows visual and reading order. Do not use positive `tabindex` values.
- Focus is always visible: a clear indicator with at least 3:1 contrast against adjacent colors, not hidden behind sticky headers or overlays.
- No keyboard traps. Modal dialogs hold focus while open and return it to the trigger when closed.
- A skip link to main content is the first focusable element.
- After content changes (route change, item deleted, panel opened), focus moves somewhere sensible. It is never dropped to the top of the page silently.
- Nothing depends on hover alone or on a multi-finger or path gesture alone.

### 3. Give everything a name, role and state

- Every control has an accessible name that matches or contains its visible label.
- Icon-only controls have a name. Decorative icons and images are hidden from assistive technology with empty `alt` or `aria-hidden`.
- Informative images have `alt` text that conveys their purpose in context, not a description of pixels.
- States are exposed: `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-current`, `aria-invalid`, `aria-busy`, `disabled`.
- Dynamic changes that the user needs to know about are announced through a live region: polite for status, assertive only for urgent errors.
- Errors are identified in text, tied to their field, and suggest a fix.

### 4. Meet the visual requirements

| Requirement | Threshold |
|---|---|
| Text contrast | 4.5:1. Large text (24 px, or 18.7 px bold) 3:1. |
| Non-text contrast | 3:1 for control boundaries, meaningful icons, focus indicators, chart elements |
| Target size | At least 24 by 24 CSS px, or adequate spacing. About 44 px recommended for primary touch controls. |
| Resize | Usable at 200 percent zoom |
| Reflow | No two-direction scrolling at 320 CSS px wide, except for content that needs two dimensions |
| Text spacing | No loss of content when users increase line, paragraph, letter and word spacing |
| Use of color | Never the only means of conveying information |
| Motion | Respects reduced-motion. Auto-moving content can be paused. No flashing above three per second. |

Thresholds differ between sources. These are the WCAG 2.2 AA values. Stricter values are a design choice, not a requirement.

### 5. Verify at the right level

Different checks need different evidence. Do not claim more than was checked.

| Level | What it can establish | Examples |
|---|---|---|
| Code reading | Presence and correctness of markup | Labels, alt text, heading order, landmark use, ARIA validity, focus styles not removed |
| Rendered page with a browser tool | Computed results | Contrast from computed colors, focus order by tabbing, visible focus, reflow at 320 px, zoom, target sizes, accessible names from the accessibility tree |
| A person with assistive technology | Actual experience | Whether a screen reader flow makes sense, whether announcements are timely, cognitive load |

Automated checks find perhaps a third to a half of issues. Passing them is not conformance. State which levels were performed. Before auditing a page or signing off new UI, read [references/checklist.md](references/checklist.md) and work through the level your tools allow.

### 6. Report findings with evidence

Each finding records: location (file and line, or selector), what is wrong, the WCAG criterion number and name, severity (blocker, serious, moderate, minor) by impact on a user completing the task, the evidence basis (measured, observed, read from code, inferred), and the fix. Order by severity. A criterion that was not checked is reported as not checked, never as passed.

### 7. Fix, then re-verify

Fix at the source: the component, not each use of it. After fixing, repeat the check that found the issue. Confirm the fix did not break something adjacent, such as a new focus order problem introduced by a restructure.

## Common patterns

Before building or reviewing a dialog, menu, tabs, disclosure, combobox, tooltip, carousel or any other custom widget, read [references/patterns.md](references/patterns.md) for its expected roles, states and keys.

## Rules

- Do not remove focus outlines without an equal or better replacement. Use `:focus-visible` to show focus for keyboard users.
- Do not disable zoom.
- Do not use `title` attributes or placeholder text as the only label.
- Do not add `role="button"` to a link or a `div` when a `button` would do.
- Do not hide content from assistive technology that sighted users can see and need, or the reverse.
- Do not rely on an overlay or widget that claims to make a site accessible automatically.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [checklist.md](references/checklist.md) | You are auditing a page, or about to report that new UI is accessible. It lists what to check at each evidence level, with WCAG criterion numbers, and the coverage statement to end with. |
| [patterns.md](references/patterns.md) | The work includes a custom interactive widget or any focus management. It gives the role, state and keyboard contract for each widget. |
