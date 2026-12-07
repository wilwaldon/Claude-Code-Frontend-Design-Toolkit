# Essentials

Condensed rules for each concern, for use when the matching specialist skill is not installed. Each block is the minimum that keeps work sound. The specialist skills hold the reasoning and detail.

## Creative direction

- Write one concept sentence drawn from the subject, specific enough that the result could fail it.
- Commit to: type voice, color stance, density, shape, imagery, motion character, one signature element.
- For each visible choice ask whether it was chosen or arrived by default. Replace arrivals with choices the subject justifies, not with the next most common option.
- Decide the page structure from the content, not from the usual skeleton. Open with the most convincing thing the product can show.
- On a page that must persuade, photographs carry a third or more of the page: the user's own, or placeholders from Unsplash that were checked to load and fit. Never draw an illustration in a photograph's place.
- One loud element. Everything else quiet. Restraint is a valid direction.

## UX

- Order content by the questions the user has, in the order they have them.
- Design for the setting the user is actually in first. Other sizes must work and come second.
- One primary action per view. Put each action where the decision is made, and leave no panel empty waiting for a selection.
- Design loading, empty, error, success and long-content states for every view.
- Remove fields and steps before improving them. Keep user input through errors.
- Buttons name outcomes. Errors say what happened and what to do next.

## Typography

- One or two families, chosen for the reading task. Use what an existing project has. In a new project, choose a face for the subject and say where it loads from.
- Six to eight sizes from one ratio. Body at 16 px or more, in `rem`.
- Body lines of 45 to 75 characters. Line height near 1.5 for body, tighter for headings.
- Hierarchy from size, weight and color, changing one or two at a time.
- Tabular figures for numbers that align.

## Color

- Define roles (background, surface, text, muted text, border, accent, status) and use only roles in components.
- Build ramps in OKLCH. Tint neutrals slightly.
- Measure contrast: 4.5:1 body text, 3:1 large text and control boundaries.
- One accent, used only for actionable or selected things.
- Never signal by color alone. Dark mode remaps roles and is checked separately.

## Layout

- Rank content first. One primary element per view.
- Group by proximity: inside-group gaps smaller than between-group gaps.
- All spacing from one scale, such as 4, 8, 12, 16, 24, 32, 48, 64.
- Choose the layout pattern from the content, not from a template.
- Few alignment edges. Constrain text and page widths.

## Components

- Detect the stack from project files. Search for an existing component before creating one.
- Variants are short enumerations, not independent booleans.
- Implement every state: default, hover, focus, active, disabled, loading, invalid.
- Compose with children or slots. Pass native attributes through.
- All style values from tokens. Use native elements for their built-in behavior.

## Design system

- Three tiers: primitive values, semantic roles, optional component tokens. Components use semantic tokens.
- One source of truth in the project's native mechanism.
- Audit by searching for literal values and counting distinct ones per category.
- Migrate one category at a time with no visible change, then change values deliberately.

## Motion

- Ask first whether it should move: what it explains, how often it is seen, who triggered it.
- Feedback 80 to 150 ms. Small transitions 120 to 200 ms. Large ones up to about 500 ms.
- Ease-out for entering, ease-in-out for moving on screen, quick exits.
- Animate `transform` and `opacity` only. Never `transition: all`.
- Under reduced motion, remove movement and keep information.

## Responsive

- Build narrow first. Add breakpoints where the content needs them.
- Prefer fluid and intrinsic techniques. Use container queries for components.
- Detect input capability (hover, pointer), not screen size.
- Targets at least 24 by 24 CSS px, about 44 for primary touch controls.
- No horizontal scroll at 320 px. Works at 200 percent zoom.

## Accessibility

- Native elements first. ARIA only when nothing native fits, with the full keyboard pattern.
- Everything operable by keyboard, with visible focus and logical order.
- Every control has a name. Every image has appropriate alt text. States are exposed.
- Contrast, target size, reflow and reduced motion meet WCAG 2.2 AA.
- Report what was checked and what was not. Automated checks are not conformance.

## Visual QA

- Look at the rendered result at 320, 375, 768, 1024 and 1440, and just below each breakpoint.
- Scan in order: edges and overflow, overlap, alignment, text, hierarchy, consistency, contrast, images, states.
- Confirm suspected defects by measurement where the tool allows.
- Record each finding with location, conditions, severity and evidence basis.
- Fix, then re-capture the same view. State coverage honestly.

## Performance

- Separate measured results from likely causes read in code.
- Targets: LCP 2.5 s or less, CLS 0.1 or less, INP 200 ms or less.
- Make the largest first-viewport element cheap and never lazy-load it.
- Reserve space for anything that loads late.
- Ship less script. Few font files. Correctly sized images.
