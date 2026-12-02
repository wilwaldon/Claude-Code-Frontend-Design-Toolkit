---
name: designkit
description: Orchestrates frontend design work from brief to verified interface. Use when asked to design, build, redesign or review a page, screen, component set or whole product UI, or when a request spans several design concerns such as direction, layout, type, color, motion and accessibility. Sizes the task, decides which specialist concerns apply and in what order, resolves conflicts between them, and defines what done means.
license: MIT
---

# DesignKit

Run design work as a short sequence of decisions, each made once and then held. Most weak interfaces come from skipping a decision and letting a default fill the gap, or from making the same decision differently in three places.

## Project context

Design decisions belong to the project, so read them before making new ones.

1. Look for existing decisions in this order: `DESIGN.md` or `.designkit/context.md` at the project root, then token sources (CSS custom properties, theme or framework config), then existing components and pages. What already exists wins over any default in this skill. Depart from it only when the user asks, and say that you did.
2. Detect the stack from the project files before writing code, and write in that stack. In an existing project, never add a framework, library or font it does not already use without asking. In a new, empty project those choices are part of the job: make them for the subject, state them in the report, and say plainly if anything loads from a third-party host.
3. Change only what the request needs. When you notice a nearby problem that was not asked about, report it in one line and leave it alone.
4. When there is no record and the work is larger than a single fix, offer to save decisions in `.designkit/context.md` under these headings: Product and audience, Direction, Type, Color, Space and layout, Motion, Components, Decisions log. Ask before creating the file. Add to it; leave other sections as they are.
5. Without file access, keep the same headings in a "Design context" block in the reply so the user can paste it into the next conversation.
6. Never invent facts about the product, audience, brand or content. Ask one short question when the answer would change the design. Otherwise state the assumption in one line and continue.
7. This skill works alone. It needs no network access, account, API key or other skill.

## 1. Size the task

Pick the smallest scale that fits the request. Do the work of that scale and no more.

| Scale | Example | Stages to run |
|---|---|---|
| Fix | "the button looks off", one defect | Read context, fix, verify the fix |
| Section | a pricing block, a form, a card grid | Structure, build, verify |
| Page or screen | a landing page, a dashboard view | Understand, direct, structure, build, verify |
| Product | several screens, a new design system | All stages, plus saved context and tokens first |

A fix never triggers a redesign. If a fix exposes a larger problem, finish the fix and report the larger problem in one line.

## 2. Run the stages

1. **Understand.** Who uses this, to do what, in what setting, and what must they see first. Name the kind of surface, because it sets density and tone: one that persuades (landing, pricing), one people operate (app, dashboard, form), one people read (article, docs), or one that is an experience in itself (portfolio, campaign). Read the project context. Ask at most three questions, only where the answer changes the design. For a new page or site that will carry photographs, one of them is where the images come from: the user's own, or placeholders found on Unsplash to fit the build. If nobody can answer, state the assumption and continue.
2. **Direct.** For new visual work, use the creative-direction skill and follow it through the build: its plan, its check against generic defaults and its full-commitment build. Do not soften what it decides. Skip this stage when a direction already exists in the project.
3. **Structure.** Content order, hierarchy and layout before any styling. Decide what each screen is for and what gets removed. Build for the setting the user is actually in first, and count the steps in their most frequent task.
4. **Build.** Tokens first, then layout, then components, then states, then motion. Write real content. Cover every state the user can reach.
5. **Verify.** Look at the rendered result at narrow, medium and wide widths, check keyboard use and contrast, then fix what you find before reporting.

For page or product scale work, read [references/workflow.md](references/workflow.md) before starting. It says what each stage must produce.

## 3. Load only what the step needs

Each concern below is a separate DesignKit skill. When it is installed, use it for that step instead of improvising. Load one at a time, at the step that needs it. Do not load all of them at the start.

| Step | Concern | Skill |
|---|---|---|
| Direct | concept, aesthetic stance, avoiding generic output | creative-direction |
| Structure | flows, navigation, forms, states, microcopy | ux |
| Structure | grids, spacing, hierarchy, composition | layout |
| Build | typefaces, scale, measure, rhythm | typography |
| Build | palettes, contrast, themes, dark mode | color |
| Build | component anatomy, variants, states, APIs | components |
| Build | tokens, theming, documentation of the system | design-system |
| Build | transitions, feedback, choreography | motion |
| Build and verify | breakpoints, fluid sizing, touch, containers | responsive |
| Verify | keyboard, semantics, contrast, screen readers | accessibility |
| Verify | rendered checks, screenshots, defect reports | visual-qa |
| Verify | load speed, layout stability, interaction latency | performance |

When a specialist skill is not available in this session, read the block for that concern in [references/essentials.md](references/essentials.md) and use it in its place.

## 4. Resolve conflicts in this order

1. The user's explicit instruction.
2. The project's existing system and recorded decisions.
3. Floors that protect users: accessibility, legibility, working states, performance.
4. The chosen direction.
5. DesignKit defaults.

A direction never overrides a floor. A bold concept still has readable text, visible focus and reduced-motion handling. When a floor and an instruction collide, do what was asked and state the consequence in one line.

## 5. Floors

These hold for every task at every scale. Meeting them is the minimum, not the goal: a page that passes every floor and serves the main task poorly has failed.

- Text contrast meets WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and for the boundaries of controls.
- Everything interactive is reachable and operable by keyboard, with a visible focus indicator. Anything that opens over the page, such as a menu, dialog or popover, closes on Escape and returns focus to the control that opened it.
- Nothing overflows at 320 CSS pixels wide, and nothing covers text at any width. Check 320, 768, 1024, 1366 and 1440. No horizontal page scroll.
- Every interactive target is at least 24 by 24 CSS pixels, including text links in navigation and controls inside table rows. Pad small ones. On a phone, the controls a thumb has to hit, which are buttons, menu links and form fields, are 44 px tall or more. The 24 px figure is the WCAG 2.2 AA minimum and 44 is this plugin's choice for touch.
- Every interactive element has default, hover, focus, active and disabled states where they apply. Every data view has loading, empty and error states.
- Motion respects `prefers-reduced-motion`.
- Colors, type sizes and spacing come from tokens or variables, never scattered literals.
- Every image loads. Check with a browser tool when one is available, and replace any that is broken or does not fit the subject.
- No placeholder text, fake statistics, invented testimonials or stock filler presented as real. Demonstration content in a product mock-up or sample page is fine and carries no "example" label, explanatory caption or disclaimer on the page. List what is invented in the report instead.

## 6. Done means

- The result was looked at, not only written. If nothing can render it here, say so and list what was not checked.
- The report states the direction in one sentence, the decisions made, anything assumed, and anything left open.
- New decisions are recorded in the project context when the user agreed to keep one.

When the user agrees to save design decisions, read [references/context-template.md](references/context-template.md) and use its structure.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [workflow.md](references/workflow.md) | The task is a whole page, screen or product. Not needed for a fix or a single section. |
| [essentials.md](references/essentials.md) | A concern in the table above applies and its specialist skill is not available. |
| [context-template.md](references/context-template.md) | You are about to create or update `.designkit/context.md`. |
