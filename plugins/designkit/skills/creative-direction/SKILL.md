---
name: creative-direction
description: Sets the creative direction for an interface so it looks designed for its subject instead of generic. Use when starting a new page, site, app or visual identity, when asked to make something look better, more distinctive, less generic or less AI-generated, when choosing an aesthetic or style, or when proposing alternative design directions. Produces a concept sentence, a small set of committed decisions covering structure as well as style, and one signature element.
license: MIT
---

# Creative direction

A direction is a small number of decisions made on purpose and applied everywhere. Generic output is what remains when no one decides: each gap gets filled with the most common choice, and the sum looks like everything else.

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

### 1. Start from the subject

Before thinking about style, write down what is specific about this product, its audience and its setting. Material to draw from:

- The domain's own artifacts: ledgers, logbooks, flight strips, sheet music, pattern books, specimen labels, score cards.
- The setting of use: bright shop floor, dim bedroom, shared office monitor, phone on a train.
- The emotional job: reassure, focus, excite, slow down, get out of the way.
- What competitors all do, so the direction can be told apart from them.

A direction borrowed from the subject is hard to mistake for a template. A direction picked from a list of named styles is a template.

### 2. Write the concept sentence

One sentence, plain words, that a stranger could use to judge the result.

- Usable: "A calm night-shift console: dark, dense, nothing blinks unless it matters."
- Usable: "A letterpress type specimen for a small publisher: one ink, wide margins, the books set as large as the page allows."
- Not usable: "Clean, modern and user friendly." Nothing could fail this.

### 3. Commit to the carrying decisions

Decide each of these once. Record them. When you are choosing a direction from scratch, read [references/axes.md](references/axes.md) first for the positions available on each axis and what each suits.

| Decision | What to commit to |
|---|---|
| Type voice | One or two families and the reason they fit the subject |
| Color stance | Where the palette comes from and how much of the screen is color |
| Density | Compact, regular or roomy, and why this audience wants it |
| Shape | Corner treatment, borders against shadows, line weight |
| Imagery | The visual made for this product, or the stated reason there is none |
| Motion character | Still, quick and quiet, or expressive |
| Structure | What the page shows first and how it is organized, chosen from the content |
| Signature | The one element allowed to be loud |

### 4. Decide the structure, not only the surface

A new palette and typeface on the usual skeleton is still the usual page. The skeleton arrives as easily as the colors do: headline and two buttons on the left, a product card on the right, three steps underneath, pricing, questions, footer.

Before styling, write down the single most convincing thing this product can show, and build the opening around that. It differs by product: one paragraph shown in two languages for a translation service, the instrument at full width for an instrument maker, the working screen itself for a tool. Find this product's answer from its own material. Do not reuse these.

Then ask of each following section whether its form matches its content: a sequence, a comparison, one strong example, a table, a single sentence. Use the common skeleton when the content really has that shape, and say that you chose it.

### 5. Give the page something made for it

On a page whose job is to persuade or to be an experience, type and color alone rarely carry the subject. Make one visual that could only belong to this product, drawn from its own material: a diagram of how the thing works, a facsimile of the domain's artifact, real figures rendered as a chart, a map, a drawing of the object itself. Build it in SVG or CSS so it needs no asset and stays sharp, give it a text alternative, and let it carry meaning, not only atmosphere.

This is where the subject becomes visible, and it is often the signature. A page with no visual of its own is a choice to make deliberately and to be able to defend, not a way to avoid drawing. Tools and reading surfaces are different: there the content is the visual.

### 6. One signature, everything else quiet

Pick a single memorable element: an unusual headline treatment, a distinctive data display, one strong color used in exactly one role, a structural device such as a persistent ruled margin. Spend the boldness there. If three things compete to be the signature, there is none.

### 7. Run the defaults audit

For each visible choice, including the page structure, ask: did I choose this, or did it arrive? Then ask the second question: is my replacement only the next most common choice? Swapping a purple gradient for cream paper and a serif headline moves from one template to another. The test is fit to subject, not novelty. Before calling a new page or redesign finished, read [references/defaults-audit.md](references/defaults-audit.md) and run the audit against what you built.

### 8. State it, then build

For small work, state the concept and decisions in two or three lines and proceed. For work the user will live with, offer two or three directions that differ on real axes, not three colorings of one layout. Describe each in a sentence plus its three most visible decisions, recommend one, and build after the user picks.

## Rules that hold in every direction

- Restraint is a direction for tools used all day: a quiet interface there is a correct answer, not a failure of imagination. On a page that must persuade, restraint means one strong visual idea carried all the way through, not the absence of one.
- A direction never costs legibility, contrast, keyboard access or speed. Those are floors.
- Extend an existing brand. Do not replace it. When a brand exists, the direction is how to apply it well here.
- Apply the direction to the dull parts: forms, tables, empty states, error messages, the footer. A direction that only exists in the hero is decoration.
- Real content shapes the design. Ask for it or write plausible specifics the user can correct. Never design around filler.
- When the user names a style, deliver that style done well. Then check it against the subject and mention any mismatch once.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [axes.md](references/axes.md) | There is no existing direction and you are about to choose one, or you are offering alternative directions. |
| [defaults-audit.md](references/defaults-audit.md) | You have a draft of a new page or a redesign and are about to present it, or the user says the result looks generic. |
