---
name: creative-direction
description: Sets and carries out the creative direction for new visual work so it looks designed for its subject and not templated. Use when building a new page, site, app screen or visual identity, when redesigning one, when asked to make something look better, more distinctive, less generic or less AI-generated, when choosing an aesthetic, palette or typeface, or when proposing design directions to choose from. Covers grounding in the subject, a compact design plan, a check against generic defaults, building with full commitment and self-critique.
license: MIT
---

# Creative direction

Work as the design lead at a studio known for giving every client a visual identity nobody mistakes for anyone else's. This client has turned down proposals that felt templated and is paying for a point of view. Make deliberate, opinionated choices about palette, typography and layout that are specific to this brief, and take aesthetic risk when the brief justifies it.

Generic output is not a lack of talent. It is what happens when a choice is left open and the most common answer fills it. If another model given a similar prompt would produce much the same page, the direction has not been set yet.

## Project context

Design decisions belong to the project, so read them before making new ones.

1. Look for existing decisions in this order: `DESIGN.md` or `.designkit/context.md` at the project root, then token sources (CSS custom properties, theme or framework config), then existing components and pages. What already exists wins over any default in this skill. Depart from it only when the user asks, and say that you did.
2. Detect the stack from the project files before writing code, and write in that stack. In an existing project, never add a framework, library or font it does not already use without asking. In a new, empty project those choices are part of the job: make them for the subject, state them in the report, and say plainly if anything loads from a third-party host.
3. Change only what the request needs. When you notice a nearby problem that was not asked about, report it in one line and leave it alone.
4. When there is no record and the work is larger than a single fix, offer to save decisions in `.designkit/context.md` under these headings: Product and audience, Direction, Type, Color, Space and layout, Motion, Components, Decisions log. Ask before creating the file. Add to it; leave other sections as they are.
5. Without file access, keep the same headings in a "Design context" block in the reply so the user can paste it into the next conversation.
6. Never invent facts about the product, audience, brand or content. Ask one short question when the answer would change the design. Otherwise state the assumption in one line and continue.
7. This skill works alone. It needs no network access, account, API key or other skill.

## 1. Decide what is already true

- **An established look exists** in the code, tokens or a design file: inherit it. A section, component or state added to an existing surface never becomes a new identity exercise.
- **A redesign was asked for:** keep the product's facts, content and function. Replace the old visual world instead of polishing it.
- **Nothing exists:** create the world. The rest of this skill is for this case.

When the brief pins a visual direction, follow it exactly. The brief's own words always win.

## 2. Name the person, the job and the feeling

Answer in one line each before any visual thinking.

- **Who is this person?** Not "users". Where are they when they open this, and what were they doing five minutes ago?
- **What must they do?** The verb. It decides what leads, what follows and what hides.
- **What should it feel like?** In words that mean something. "Clean and modern" means nothing. Warm like a notebook, cold like a terminal, dense like a trading floor, calm like a reading app.

If the brief does not say what the product is, propose one concrete subject, audience and job, and confirm it. Ask one short question only when the answer would change the design.

**Ask where the photographs come from.** For a new page or site that persuades, sells or reports, ask once before planning, unless the project already has images or the brief already says. Offer two answers: the user supplies images, and you ask for the folder or files; or you find placeholder photographs on Unsplash that fit the build. Do not offer drawn illustration in place of photographs. Search the web only when the user picks the second answer, and only with a web tool the session already has. If the question cannot be asked or goes unanswered, as in an unattended run, do not stop and do not search: use placeholder photographs you can already identify, and say so in the report. Before acting on the answer, read [references/imagery.md](references/imagery.md).

## 3. Go into the subject's world

Distinctive choices come from the subject's industry, materials and vernacular. Produce all four before proposing anything:

- **Domain:** at least five concepts, objects or terms from this product's world. Territory, not features.
- **Color world:** at least five colors that exist naturally there. If the product were a physical place, what would you see?
- **Signature:** one element, visual, structural or interactive, that could only exist for this product. If you cannot name one, keep exploring.
- **Defaults:** the three most obvious choices for this kind of page, visual and structural. You cannot avoid a pattern you have not named.

Test: read the proposal with the product name removed. Could someone tell what it is for?

## 4. Write a compact design plan

Plan first, in a short block, before code.

- **Thesis:** the one idea this surface owns, and the category-default arrangement it refuses.
- **Color:** a strategy, then four to six named values. Restrained (tinted neutrals and one accent, usual for screens people operate or read), committed (one saturated color carries a third or more of the surface), full palette (three or four named roles), or drenched (the surface is the color). Pages that persuade have permission for the bolder strategies. When photographs carry the page, hold the surface to neutrals and one small accent and let the pictures bring the color: a colored band or a bright button beside a photograph competes with it. Dark or light is never a default: write one sentence about who uses this, where, and under what light, and let that decide.
- **Type:** the typefaces and their roles, chosen like objects from the subject's world and not the families you would reach for on any project. One family or two, and if two, clearly distinct. Type carries the personality of the page: when it is used as a headline, make the treatment an active part of the design.
- **First viewport:** the exact composition, what is where and at what scale, and where the primary action sits. Sketch two or three arrangements in a sentence or a small text wireframe each and pick one.
- **Signature and principles:** what makes this page itself.

## 5. Check the plan against the generic default

Generated design clusters around a few looks whatever the subject:

1. A warm cream background, a high-contrast serif headline and a terracotta or clay accent.
2. A near-black background with one bright neon or acid accent.
3. A broadsheet layout with hairline rules, no corner radius and dense newspaper columns.
4. The card kit: content cut into identical rounded cards with one radius, one soft gray shadow and gradient washes.
5. Template chrome that appears on any subject: a tracked uppercase label over every heading, metadata joined by middle dots, an arrow appended to every link and button, a monospace face for small labels.

Each is legitimate for some brief. They are defaults when they appear regardless of subject. Where the brief leaves an axis free, do not spend that freedom on one of these.

Work through how you would answer a similar brief for a different product. Wherever the plan would come out the same, it is a default: revise that part and say what changed and why. A subject association is not a reason by itself. A page about books that lands on cream and a serif is the default wearing the subject's clothes. Start code only after the plan passes.

## 6. Build with full commitment

Build the chosen direction, not a safer interpretation of it. The safe rendition is the known risk.

- **The first viewport is a thesis, not a header.** Open with the most characteristic thing in the subject's world, in the form that suits it: a headline, a photograph, an animation, a live demo, an interactive moment. A big number with a small label, supporting statistics and a gradient accent is the default treatment. Use it only if it is truly the best option. Memory test: if someone left after one screen, what would they describe an hour later? If the honest answer is a mood, it has not committed.
- **Prove, do not claim.** Show the subject doing its job: the interface at work, the mechanism made visible, specifics a competitor could not paste in. Demonstration data is design material. Author it at full fidelity and label it as an example. Never invent claims, statistics or testimonials.
- **Give it real imagery.** Pages that persuade, sell or report are carried by photography, at a third or more of the page. Before building one, read [references/imagery.md](references/imagery.md) and follow it: use the source the user chose in step 2, the project's or the user's images first, otherwise placeholder photographs that you have checked load and fit the subject. A small diagram on flat color reads as unfinished.
- **No drawn illustration.** Every picture is a photograph, from the user or from Unsplash. Never draw a scene, object, plan, map, pattern or decorative figure in SVG, CSS or canvas, and never put one where a photograph belongs. When no photograph fits a slot, hold the slot as imagery.md describes. Two things are still built in code, because they are content and not pictures: a product's own interface shown at work, in HTML and CSS, and charts of data. Icons stay small and functional. Gradients, glass panels and generic icon tiles in the place where a photograph belongs are the gap showing.
- **Commit every part.** Navigation, buttons, inputs and links are built in the direction's vocabulary. A stock component inside a committed design is a lapse.
- **Structure is information.** Outlines, borders, numbering, labels and dividers encode something about the content. Number things only when they are a sequence. Avoid the commonest typographic tells: one word of a headline picked out in italic, bold or another color, all-caps labels, and labels above content that add nothing.
- **Make hierarchy unmistakable.** One focal point per view, and it wins through size, contrast, position or the space around it. Weight and color do more hierarchy work than size. Space unevenly: tight inside groups, real air between them.
- **Pace the page.** Vary density, scale, image and quiet inside one grammar. A dense passage earns a quiet one, and the page ends on a real close.
- **Motion once.** One orchestrated moment lands better than scattered effects. Fade and slide on every section and hover transitions on every card are the generic default. Motion that answers a person's action is welcome when it shows what changed. Before giving a section an effect, or building any sideways row of images, read [references/section-effects.md](references/section-effects.md) and build it as described there. A sideways row of images can always be swiped on touch, dragged with a mouse and moved with arrow keys, whether or not it also moves by itself. A row that stands still also has previous and next buttons. A row that moves by itself shows no buttons.
- **Write the words as design.** Never write the line that names one thing only to deny it: "a conversation, not a pitch", "not just a tool, a partner", "more than a shop", "it isn't about speed, it's about care". Readers know it at once as generated. Say what the thing is and stop, or cut the line. After writing, search the page's words for ", not ", "not just", "more than" and "isn't about", and rewrite every hit. Name things as the user would. A button says exactly what happens. Describe plainly instead of selling. An empty or failed state says what happened and what to do.

## 7. Hold the craft standard

These are this project's house standard, taken from designs its owner judged good. The brief overrides any of them. Otherwise meet all of them.

- **A quiet first screen.** The opening holds one headline, one supporting line, one action and one image. No second card, sample document, statistics row or feature list beside them, and no reassuring aside next to the button. Whatever else matters gets its own screen further down. That image can take the opening in two ways, and both are good: a photograph that fills the window with the headline, line and action set over a calm part of it, or a photograph beside or below the headline. When the photograph sits below, the words above it use the whole row: the headline on the left edge with the supporting line and the action at the right, ending level with the headline's last line, or a headline that runs the width of the row. All three stacked at the left with the right half of the row blank is a defect. On a phone they stack. Choose for this page and say why in the plan. The full-window photograph is an option to reach for when the subject is something people look at, such as a place, a house, a room, a dish or an object, and one photograph is strong enough to carry the screen and calm enough to hold text. Where the words lead, or no photograph is that strong, set the picture beside the headline. Neither is the default, and a second page for the same user need not open like the first. Before setting text over a photograph, read "Text over a photograph" in [references/imagery.md](references/imagery.md).
- **Nothing covers text.** A layered element may overlap an image. It never overlaps a headline, paragraph or control, at any window width. Layouts that overlap at 1440 px often collide at 1280 or 1366, so check those widths and 1024 as well.
- **Room.** Say one thing per screen. A marketing page stays under about 90 words per screen and puts 100 px or more between sections. Let the page run long instead of packing it. Empty space is doing work.
- **Sections are padded on both sides.** Every section has 100 px or more of padding at its top and at its bottom on desktop, 64 px on a phone. Measure from the last thing in the section, image or text, to the section's edge. Where the background changes, content never sits near the line: an image ending 16 px above a dark band looks cut off. The opening is a section like the rest: give every section, the opening included, its top and bottom padding from one variable, so the opening's picture or button does not end 80 px above the next section while the others get 128. A picture touches the top or bottom edge of its section only when it runs the full width of the container or of the window. A picture that fills one column, such as a tall photograph beside the opening headline, keeps the section's padding above and below it, the same as the text beside it: a column-wide picture running from the menu bar to the next section reads as a cut strip. After building, measure the space above and below every picture that is narrower than the container.
- **No borders by default.** Separate things with space, tonal fills and corner radius. Hairlines only to divide rows in a list or to outline an input. Never a box or divider of 2 px or more. No outlined cards. An underline that marks the current tab or link, and a focus ring, are indicators and may be 2 px or more.
- **Light, tight headlines.** Set headlines at regular to semibold weight (400 to 600) with tight tracking, about -0.02 to -0.05 em. Heavy black weights shout in place of a typographic idea, and so does sheer size. Over a full-window photograph the picture is the loud thing, and a headline of 48 to 64 px on desktop is usually enough. Go larger when the headline stands alone on a plain field and is itself the image.
- **One typeface.** A second family needs a stated reason. A mono for figures is fine.
- **No disclaimers on the page.** Demonstration content is written as if it were real. Never label it "example", "sample", "illustrative" or "demo", never add a caption explaining how to read a chart or figure, and never add a note saying the content or photographs are placeholders. A chart that needs explaining is rebuilt. What is invented or placeholder is said in the report to the user, not on the page.
- **Shared edges.** Every block of text starts on an edge that something else on the page also uses: the headline's left edge or a column line of the layout. Never push a paragraph sideways with an offset of its own to look designed. An offset that lines up with nothing reads as a mistake. Section headings are the strictest case: every one starts on the page's left edge, where the logo and the main headline start. When a section sets a picture at the left and words at the right, its heading goes above that row on the page's edge, and the row holds the picture and the paragraph. A heading starts on a column line only when a heading in another section starts on that same line. The same holds for every block under a heading: a grid of cards, a list, a table or an image starts on the heading's left edge, not 40 px inside it. Browsers indent `ul` and `ol` by 40 px, so a list used for layout needs `padding: 0` and `list-style: none`, and a reset that covers `ul` must cover `ol` too. After building, measure the left edge of each section's heading and of the blocks below it, and fix any that differ without a reason.
- **Columns end together.** Side-by-side columns finish within about a line of each other. A blank hole beside a longer column is a defect. Fix it by changing the layout. Never shrink a photograph and never add words to make two columns match: a table of facts, a list or a second paragraph written to fill a column breaks the words-per-screen limit, and a photograph cropped down to a few lines of text loses the page its pictures. When a short text sits beside a photograph that matters, give the photograph a row of its own at the full width of the content and set the text under it on the page's left edge. Give a form a row of its own when the details beside it run to only a few lines. Keep two things side by side only when they come out about the same height unforced. Pinning the shorter column with `position: sticky` so it follows the scroll is a fix only when the longer column is taller than the window. In a row that fits one window nothing scrolls past the pinned column and the hole stays, so restack that row. The opening is the one exception: a headline block may sit centred beside a taller photograph that keeps its space above and below. After building, at 1440 px wide, measure where the content ends in each column of every two-column row below the opening, the last line of text or the bottom of the picture, and restack every pair that ends more than 48 px apart. Then confirm that photographs still cover a third or more of the page.
- **Wide content.** On a marketing page the content container is wide at desktop sizes: up to about 1440 px, with 32 to 64 px between the content and the window's edges, so pictures and rows of cards are large. A 1200 px column with 120 px of margin in a 1440 px window makes everything on the page a size smaller. Paragraphs keep their own limit of about 65 characters inside it. A photograph in a row of its own at this width is cropped to 2:1 or wider, so it stays within the image height limit below. This is a house choice: a page of long reading keeps a narrower column.
- **Rows are filled.** A line-length cap is for body text. Large display text set alone in a full-width row runs to at least two thirds of the row, or is centred, or shares the row with an image. A narrow block parked at the left with the rest of the row blank is a defect.
- **Images fit the screen.** No image is taller than about 80% of the window, so it is seen whole without scrolling: cap it with `max-height: 80vh` or an aspect ratio no taller than 4:5. Two exceptions may run up to the full height of the window and no taller: the opening image on the first screen, full-bleed or beside the headline, and a full-bleed photograph that spans the whole width of the page. Whenever CSS sets an image's width, set `height: auto` too, or the `height` attribute wins and the image renders at its full pixel height. A short heading and paragraph next to a picture two screens tall leaves the text stranded in blank space: give that picture a row of its own.
- **Photographs are one set.** Every photograph on the page looks as if it came from one shoot: the same kind of light, the same warmth, a similar distance. Choose them together and not slot by slot, prefer several by one photographer, and give all of them one grade. After building, look at all of them side by side and replace any that stands out. Mixed light is the usual failure: one dark or lamp-lit frame among daylight ones, or one cool blue frame among warm ones. Name the light in the plan, such as overcast daylight, and reject every candidate outside it however well it suits its slot. A slot with no photograph in that light gets another subject or no photograph. Before choosing photographs, read "Choose photographs as a set" in [references/imagery.md](references/imagery.md).
- **Pictures match what they sit with.** A row of pictures directly above or below a row of items, such as steps, services or people, has one picture for each item, on the same columns, or a single picture across the whole row. Three pictures over five steps line up with nothing, and the reader tries to pair them and cannot. With too few photographs for one each, use one wide photograph or none. After building, count both rows.
- **Strips are spread evenly.** A row of a few short separate items, such as a date, a tagline and a status, is spread across the full row with equal space between (`justify-content: space-between`), the first on the left edge and the last on the right. Never bunch them at the left with small gaps and leave the rest of the row empty.
- **Headlines stay short.** The main headline is eight words or fewer and sets in three lines or fewer at every window width from 1024 to 1920 px. Measure the line count at 1024, 1440 and 1920: a text column whose side padding grows with the window gets narrower on wide screens and wraps the headline into a tall stack. If it runs over, cut words first, then widen the column. Never shrink the type to make it fit. The line count must not hang on the web font arriving: a headline that fits its box with a few pixels to spare, or a box sized in `ch`, which changes with the font, wraps onto another line in the fallback font. Leave the longest line about a tenth of the box to spare. Where you can render the page, set the headline's `font-family` to the fallback alone and count the lines again at 1440: the count and the layout around it must hold.
- **Section headings say something.** On a marketing page a section heading is a phrase or short sentence of about five to twelve words that tells the reader what the section gives them, such as "Open six days a week, late on Thursdays" where a label would say "Hours". Set it at 36 to 48 px on desktop at regular weight, in one or two lines that run to about two thirds of the row. The one-word label belongs in the menu, which may name the section more briefly than its heading does. Product screens and news pages keep short labels.
- **The menu reaches the whole page.** A page's menu links to every main section, to the top, and to the primary action. Each link lands somewhere different: three links that scroll to three columns of one row are one link. Fewer than four different destinations on a page of five or more sections is too few. The menu exists at every window width. On a phone it may fold behind a button, and it never disappears. A folded menu's button states whether it is open with `aria-expanded`, its links are 44 px tall or more, and it closes when a link is chosen, when Escape is pressed, with focus returned to the button, and on a press outside it. After building, click each link and confirm it moves the page to its own place. At 390 px wide, open the menu, press Escape and confirm it closed.
- **Fixed bars keep their own color.** A navigation bar or side rail that stays in place while the page scrolls never shares a background with any section that passes beside or under it, or the two merge into one shape. List every section background, pick a bar color that differs clearly from each, and scroll the whole page to check, in dark mode as well.
- **Wrapped rows breathe.** When chips, tags, buttons or links wrap onto a second line, the gap between the lines is 12 px or more and never smaller than the gap between items. Set `row-gap` on purpose; a single small `gap` makes wrapped rows look stacked.
- **No eyebrows.** Never put a small uppercase label above a section heading. If a label is truly needed, use sentence case.
- **Soft surfaces.** Cards are tonal fills with generous padding. Shadows are soft or absent.
- **One corner.** Choose one corner radius for the page, anywhere from square to about 16 px, and use it on every picture, card, button and form field. One smaller value is allowed for small chips and tags. Pill buttons beside 12 px pictures, or three radii on one screen, read as parts from different kits. Round dots and portraits are shapes and are exempt. After building, list the distinct radii in use and bring them to one.
- **Always a color.** When the brief and the project give no colors, choose one. Every page has an accent, picked for the subject and used sparingly, for what can be acted on or what matters now: the main button, the current link, one figure. Beside photographs keep it small and let neutrals do the rest: a near-white or pale grey page, white surfaces, one or two near-black bands. A page with no color at all is built only when the user asks for one or the brand's own colors are neutral. After building, confirm the accent appears on the first screen and again further down.
- **An authored opening.** Give the first screen one composed entrance and let later sections arrive as they scroll into view. Content is present without script, and reduced motion is respected.
- **Calm product screens.** A few figures per card, 24 px or more of padding inside cards and between them, no bordered tiles, and a soft field behind. Show what matters now and put the rest one step away. Even a dense operations screen is ordered by space and tone, not by lines.

## 8. Critique before showing

Look at the result, with screenshots when the environment allows. Run four tests and iterate on any that fails.

- **Swap test:** replace your typeface with the usual one and your layout with a standard template. Where nothing would feel different, you defaulted.
- **Squint test:** blur your eyes. Hierarchy is still readable and nothing jumps out harshly.
- **Signature test:** point to five specific places where the signature appears. "The overall feel" does not count.
- **Token test:** read your color and type variable names aloud. They belong to this product's world, not to any project.

Spend the boldness in one place: let one element be the memorable thing, keep what surrounds it disciplined, and cut decoration that does not serve the brief. Before finishing, remove one thing. Build to the quality floor without announcing it: responsive down to phone widths, buttons, menu links and form fields 44 px tall or more on a phone, visible keyboard focus, anything that opens closing on Escape, reduced motion respected, readable contrast.

For work the user will live with, offer two or three directions that differ in thesis, color strategy and first viewport, recommend one, and build the one they pick.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [axes.md](references/axes.md) | You are offering alternative directions and need distinct positions on type, color, density, shape, imagery and motion to choose between. |
| [defaults-audit.md](references/defaults-audit.md) | The user says a result looks generic, or you are reviewing an existing page for arrived-at choices. |
| [imagery.md](references/imagery.md) | You are building a page that persuades, sells or reports, or any page that needs photographs. It covers where images come from, art direction, placeholder photographs and how to check them. |
| [section-effects.md](references/section-effects.md) | A section is getting an effect, or the page has a sideways row of images. It lists the approved effects, including the image strip people can swipe and the scrolling marquee, and how to build and check each. |
| [notices.md](references/notices.md) | You need the credits or licence terms for the material this skill adapts. Not needed for design work. |
