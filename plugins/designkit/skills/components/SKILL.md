---
name: components
description: Designs and builds reusable interface components in whatever framework the project uses. Use when creating or refactoring a button, input, card, modal, menu, table, tabs or any shared component, when deciding a component's props, variants, sizes and states, when a component library is being started or extended, or when similar components have drifted apart. Covers inventory before creation, anatomy, variant and state design, framework-neutral API rules and accessibility contracts.
license: MIT
---

# Components

A component is a contract: a fixed anatomy, a small set of variants, a complete set of states and a clear interface. Most component problems come from building a new one when one existed, or from an interface that grew one boolean at a time.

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

### 1. Detect the stack from files

Read, do not run. Check the package manifest and lockfile for the framework and versions, the styling approach (plain CSS, CSS modules, utility classes, CSS-in-JS), the component library if any, the icon set, and config files for aliases and theme. Write code in exactly that stack and in the project's existing conventions for file layout, naming and exports. If version-specific syntax matters and the version is unclear, check before writing.

### 2. Take inventory before creating anything

Search the project for an existing component that does the job, including components from an installed library. Then decide:

1. An existing component fits: use it.
2. An existing component nearly fits: extend it with a variant, if the new need is a real variation of the same thing.
3. A composition of existing components fits: compose.
4. Nothing fits: create a new one, in the project's component directory, following its conventions.

Never create a second button, input or modal beside an existing one. Report duplicates you find. Do not silently add another.

### 3. Define the anatomy

Name the parts: for example container, label, icon, control, helper text, error text. Decide which parts are required and which optional, and what the component looks like with each optional part missing. Use the correct native element as the root: a button is a `button`, a link is an `a`, a text field is an `input` with a `label`. Native elements bring keyboard and assistive technology behavior for free.

### 4. Design variants as enumerations

- A variant is a named value from a short list, such as `variant: primary | secondary | ghost | danger` and `size: sm | md | lg`. Not a set of independent booleans, which allow impossible combinations such as primary and danger together.
- Each axis varies one thing: emphasis, size, tone. Keep axes independent so any combination is valid.
- Three sizes and three or four emphasis levels are enough for most systems. Add a variant only when two real uses need it.
- A one-off appearance is not a variant. It belongs to the place that uses it, or it signals that the design should change.

### 5. Cover every state

Design and implement default, hover, focus-visible, active, disabled, loading, selected or current, invalid and read-only wherever they apply. Add the content cases: longest text, shortest text, missing optional parts, overflow behavior. Before building or reviewing a button, input, select, dialog, tabs, tooltip, card, table, toast or navigation component, read its section in [references/contracts.md](references/contracts.md).

### 6. Shape the interface

- Prefer composition to configuration. Accept children or named slots over a growing list of content props. A card that takes arbitrary content outlives a card with `title`, `subtitle`, `image`, `footerText` and `footerLink` props.
- Pass through native attributes and events to the root element, so `aria-*`, `data-*`, `id`, `disabled` and event handlers work as expected.
- Support both controlled and uncontrolled use for stateful components: a `value` with a change handler, or a `defaultValue` with internal state. Never mix the two in one instance.
- Sensible defaults. The most common use needs no props.
- Allow styling extension in the way the project already does, such as a class name pass-through, without letting callers break the anatomy.
- The component owns its inside. The parent owns spacing between components. No outer margins on a component root.
- Name props by intent, not appearance: `tone="danger"`, not `red`.

### 7. Style from tokens

Every color, size, space, radius, shadow and duration comes from the project's tokens. No literal values in component styles. If a needed token is missing, add it to the token source and use it. Theme changes must never require editing a component.

### 8. Meet the accessibility contract

Each interactive pattern has expected keyboard behavior, roles and names. Follow the WAI-ARIA Authoring Practices pattern for the widget. Prefer a native element or the project library's accessible primitive over a hand-built one. Custom dialogs, menus, comboboxes and tabs are hard to get right. Reuse a tested implementation where one exists in the project.

## Rules

- Icon-only buttons have an accessible name.
- Focus is always visible and never removed without a replacement.
- Disabled is a real disabled state, not only a look.
- Loading keeps the component's size, so nothing jumps.
- Components do not fetch their own data unless that is the project's established pattern. Keep presentation separable.
- Text in components is passed in or localizable, not hard-coded inside.
- Document a new component where the project documents others: a story, an example page or a short usage note with the variants and states shown.

## Checks before finishing

- No duplicate of an existing component was created.
- Variants are enumerations and every combination renders sensibly.
- All applicable states exist and are visibly distinct.
- Works with keyboard only, and has correct role and name.
- Holds up with the longest and shortest plausible content, in every theme.
- No literal style values.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [contracts.md](references/contracts.md) | You are building or reviewing a specific component type. It gives that type's anatomy, states, keyboard behavior and common mistakes, plus the state matrix to fill in for a new component. |
