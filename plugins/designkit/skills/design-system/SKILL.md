---
name: design-system
description: Creates, audits and maintains design systems and design tokens. Use when setting up tokens or theme variables for a project, extracting a system from an existing codebase, consolidating inconsistent colors, sizes and spacing, structuring primitive, semantic and component tokens, documenting design decisions in a DESIGN.md or context file, or checking a codebase for values that bypass the system. Covers token architecture, naming, theming, audit by search and system documentation.
license: MIT
---

# Design system

A design system is the set of decisions a project has already made, stored where both people and code can use them. Its value is consistency without re-deciding. Keep it as small as the product needs.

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

### 1. Find what exists

Before proposing anything, read the project.

- Token sources: CSS custom properties, theme configuration, preprocessor variables, token JSON, a `DESIGN.md`.
- De facto values: search styles for colors, font sizes, spacing, radii, shadows and durations, and count how often each value occurs.
- Components: which exist, where, and which are near duplicates.

Report what was found as counts: for example "14 distinct grays, 9 font sizes, 23 spacing values, 3 button implementations". Numbers make the case for consolidation and show where to start. Before auditing a codebase, read [references/audit.md](references/audit.md) for what to search and how to summarize it.

### 2. Structure tokens in three tiers

| Tier | Holds | Example | Used by |
|---|---|---|---|
| Primitive | Raw values with neutral names | `--blue-9`, `--space-4`, `--radius-2` | Semantic tokens only |
| Semantic | Roles that point at primitives | `--color-accent`, `--color-text-muted`, `--space-section` | Components and pages |
| Component | Optional overrides scoped to one component | `--button-padding-inline` | That component |

Components reference semantic tokens. Themes remap semantic tokens to different primitives. Component tokens exist only where a component needs a knob that differs from the general role. Skip the third tier until it is needed.

Before creating or restructuring tokens, read [references/tokens.md](references/tokens.md) for the starter set, tier rules and naming patterns.

### 3. Cover the categories

A complete minimal system defines: color roles, type scale with line heights and weights, spacing scale, radii, borders, shadows or elevation, motion durations and easings, layer order, breakpoints or container sizes, and focus style. Leaving a category out means it gets decided ad hoc each time.

### 4. Name by purpose

- Semantic names say what a token is for, not what it looks like: `--color-danger`, not `--color-red`.
- One consistent pattern, for example category, role, variant, state: `--color-surface-raised`, `--color-accent-hover`.
- Scales use an ordered suffix. Numeric steps leave room to insert values later. T-shirt sizes are readable but run out.
- Match the project's existing naming when one exists. Consistency with what is there beats a better scheme introduced halfway.

### 5. Implement in the project's own mechanism

Put tokens where the stack expects them: CSS custom properties on `:root`, the styling framework's theme definition, or the token pipeline already in place. One source of truth. If tokens must exist in two forms, generate one from the other. Never maintain two lists by hand.

### 6. Migrate in small, safe steps

1. Add the tokens without changing any rendered output.
2. Replace literal values with tokens one category at a time, mapping each old value to its nearest token.
3. Where a value has no near token, decide: add a token, or change the design to an existing one. Record the decision.
4. Verify visually after each category. A token migration should produce no visible change except where a change was decided.
5. Add a guard so new literals do not come back: a lint rule the project already supports, or a documented search.

Do not combine migration with a redesign. Move the code onto tokens first, then change the values.

### 7. Document what the code cannot say

Code holds the values. Documentation holds roles, reasons and rules: when to use the accent, which surface goes on which, what the spacing steps mean, what is deliberately absent. Keep it in one short file in the repository, updated in the same change as the tokens. If the project uses a `DESIGN.md`, follow its existing structure.

## Rules

- Fewer tokens, used everywhere, beat many tokens used sometimes. Add one when a second real use appears.
- A token that nothing references gets deleted.
- Raw values appear only in the primitive tier.
- Every theme defines every semantic token.
- Changing a token is a system change: check each place it is used.
- A system serves the product. Do not build components or tokens for cases that do not exist yet.

## Checks before finishing

- One source of truth for tokens, in the project's native mechanism.
- No literal colors, sizes or spacing in component styles outside the token definitions.
- Semantic tokens are complete for each theme.
- The system's rules are written down in the repository.
- The audit counts went down, and the numbers are in the report.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [audit.md](references/audit.md) | You are asked to audit, consolidate or clean up styles, or to check for values that bypass the tokens. |
| [tokens.md](references/tokens.md) | You are defining tokens for a project, adding a theme or density mode, or writing the system's documentation. |
