# Context file template

Save as `.designkit/context.md` at the project root after the user agrees. Keep it under about 80 lines. Record decisions and the reason for each, not descriptions of the obvious. If the project already has a `DESIGN.md`, add to that file instead and keep its structure.

```markdown
# Design context

## Product and audience
- Product: what it is, in one line.
- Audience: who uses it and in what setting.
- Primary job: the one thing most screens serve.

## Direction
- Concept: one falsifiable sentence.
- Signature: the one element allowed to be loud.
- Avoid: choices already rejected, with the reason.

## Type
- Families and roles: display, text, mono.
- Scale: base size and ratio, or the named steps.
- Rules: measure, line height, numerals, case.

## Color
- Roles: background, surface, text, muted text, border, accent, status colors.
- Source of truth: file and variable names.
- Themes: light, dark, others, and how they switch.

## Space and layout
- Spacing scale and base unit.
- Grid, max widths, breakpoints or container rules.
- Density: compact, regular or roomy, and where each applies.

## Motion
- Character: for example quick and quiet.
- Durations and easings by name.
- Reduced-motion behavior.

## Components
- Library or source directory.
- Conventions: naming, variants, how states are expressed.
- Known gaps.

## Decisions log
- YYYY-MM-DD: decision, and why.
```

## Rules for maintaining it

- Add an entry to the log when a decision changes. Do not silently edit history.
- Point to files for values. The file holds roles and reasons. The code holds numbers.
- Delete a line when it stops being true. A stale context file is worse than none.
