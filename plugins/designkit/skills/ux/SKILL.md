---
name: ux
description: Applies usability judgment to interface structure and behavior. Use when designing or reviewing user flows, navigation, information architecture, forms, onboarding, settings, checkout, dashboards, empty, loading and error states, or interface copy such as labels, buttons and error messages, and when asked why an interface is confusing or how to make it easier to use. Covers task analysis, state coverage, form design, microcopy and an evidence-based review method.
license: MIT
---

# UX

Usability is decided by structure and behavior before any styling: what is on the screen, in what order, what happens after each action, and what the interface says when things go wrong.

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

### 1. Name the task and the user's starting point

Write one line each: who arrives, from where, knowing what, wanting what. A returning expert and a first-time visitor need different screens even for the same feature. If these facts are unknown and matter, ask. Do not invent a persona.

### 2. Order the content by the user's questions

List the questions the user has in the order they have them, and let that order set the screen. For a pricing page: what does it cost, what do I get, which one is for me, what happens when I click. Anything that answers no question is a candidate for removal.

### 3. Design for the setting the user is actually in

When the request says where and how the product is used, that setting is the design target. Someone at a desk with a large screen for eight hours needs the wide layout to be excellent: everything they scan visible at once, nothing behind a click. Someone on a phone between tasks needs the narrow layout to be excellent. The other sizes must still work, and they come second. A design that is equally adequate everywhere has not served the stated user.

### 4. Give each view one primary action

One action is visually dominant. Secondary actions are quieter. Destructive actions are separated from the primary and never the default. If two actions compete for primary, the view is doing two jobs. Split it or pick.

### 5. Design every state before polishing any

For each view and component, account for loading, empty, partial, error, success, offline, permission denied, and long and short content. Before building any view that loads or lists data, read [references/states.md](references/states.md). The empty and error states are where users decide whether a product is trustworthy. Design them with the same care as the full state.

### 6. Reduce what the user must do

- Remove a field before improving it. Ask only for what the next step needs.
- Put the action where the decision is made. If the user decides while looking at a row, the action is on that row, not behind selecting it and moving to another part of the screen. Count the steps for the most frequent task and remove one.
- Do not hold screen space for a panel that is empty until something is selected. Fill it with what the user needs in order to act, or give the space to the main view and show detail in place.
- Prefer a sensible default the user can change over a required choice.
- Prefer recognition over recall: show options, recent items and examples.
- Keep the user's input. Never clear a form on error. Never lose work on navigation without warning.
- Make actions reversible where possible. Offer undo in place of a confirmation dialog for routine actions. Reserve confirmation for what cannot be undone, and name the consequence in the dialog.

Before building or reviewing a form, or writing button labels, error messages or empty-state text, read [references/forms-and-copy.md](references/forms-and-copy.md).

### 7. Answer every action

Each action gets an immediate visible response at the place the user is looking: pressed state at once, progress if it will take more than about a second, a result when done, and a way forward if it failed. Never leave the user wondering whether a click registered.

### 8. Write the words as part of the design

- Labels name the thing. Buttons name the outcome: "Send invoice", not "Submit".
- Error messages say what happened, why if known, and what to do next, in the user's vocabulary.
- One term per concept across the product. If it is a "workspace" in the menu, it is a "workspace" everywhere.
- Say what a thing is. Never name one thing only to deny it: "a conversation, not a pitch", "not just a tool", "more than a shop". Readers know that shape at once as generated.
- Cut any sentence the user can do without. Interface text is read at a glance or not at all.

## Navigation and structure

- Group by the user's mental model, not by the organization's structure or the data schema.
- Show where the user is, how they got here and how to go back. The current location is marked in the navigation.
- Keep navigation stable. Items do not move, hide or reorder between pages.
- A page's menu links to every main section and to the top, and each link lands somewhere different. It exists at every window width.
- Depth costs more than breadth up to about seven visible items per level. Beyond that, group.
- Search complements navigation for large collections. It does not replace it.
- Links navigate and buttons act. Do not swap them.

## Reviewing an existing interface

Walk the primary task as the user would, from arrival to completion, and record each point of friction with evidence. Use this record for each finding:

| Field | Content |
|---|---|
| Where | Screen and element |
| Observation | What happens, stated neutrally |
| Impact | Who is blocked or slowed, and how badly: blocker, major, minor |
| Basis | Seen in the running interface, read from code, or inferred |
| Change | The smallest change that resolves it |

Order findings by impact on the primary task, not by how easy they are to fix. Report three to seven that matter over thirty that do not. Say what works and should be kept. Mark inferred findings as inferred. A guess about user behavior is not a result.

## Product-type notes

- **Dashboards and operations screens.** Lead with what changed and what needs action, sorted so the worst is first. The action for a row is on the row. What the user needs in order to act stays visible beside the list. Charts answer a stated question. Density is ordered by space and tone, not by borders: a few figures per card, generous padding, no outlined tiles. Show data immediately when it is available: no staged loading effect in front of content that is already there.
- **Landing pages.** One audience, one promise, one action. Proof must be real.
- **Checkout and signup.** Fewest steps and fields that work. Show total cost early. Guest paths where possible. Never hide the cost or the exit.
- **Settings.** Group by what users want to accomplish. State what each setting does. Save behavior is consistent and visible.
- **Onboarding.** Get the user to a first real result quickly. Teach in context, at the moment of need, and let them skip.

Never use deceptive patterns: disguised ads, forced continuity, confirm-shaming, hidden costs, obstructed cancellation, preselected upsells.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [states.md](references/states.md) | The view loads, lists or saves data, or includes a destructive action. It says what the user needs in each state and the usual failure. |
| [forms-and-copy.md](references/forms-and-copy.md) | The work includes a form, validation, or interface text such as labels, buttons, errors and empty states. |
