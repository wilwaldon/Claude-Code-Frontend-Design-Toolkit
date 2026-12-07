# Quality bar

Set by the repository owner on 2026-11-30 after three benchmark rounds. The owner's verdict on every page produced so far, with or without the plugin: boring, cheap, templated, basic graphics, eyebrow labels, thick borders, cluttered, no room for content to breathe.

The earlier target, beating Claude Code's default, was the wrong target. The default does not meet this bar either. This document replaces it.

## Reference sites

Nine sites the owner named as good design, studied in a browser at 1440 by 900: six on 2026-11-30, the architect site on 2026-12-01, and the property site and the healthcare software site on 2026-12-02. They are a bar to measure against, not designs to reproduce. Never copy their layouts, text, images or identities.

| Site | Type | What carries it |
|---|---|---|
| kora.framer.media | Agency, consulting | An opening sequence: a small photograph grows to fill the screen, then one sentence is revealed word by word. Tonal cards with very large radii and no borders. One accent color. |
| korda.framer.media | Studio portfolio | A full-screen photograph with the studio name set very large over it. One line of description. Almost nothing else on the first screen. |
| sasonix.framer.website | SaaS | A full-screen landscape photograph behind the headline. Product shown as soft cards floating over imagery. |
| burton.com | Ecommerce | Photography and cut-out collage fill the page. One typeface. Product cards with real product shots. |
| mirabio.framer.website | Dashboard | White cards with large radii on a soft gradient field. No borders. One lime accent used sparingly. A few items per card. |
| publica-news.framer.website | News | Dense but ordered. Serif headlines, grotesque body, a blackletter masthead. Photography on nearly every story. Hairline dividers. |
| thearchitect.framer.website | Architect | Added by the owner on 2026-12-01 as "a great architect website". A full-window, slowly moving picture of one concrete house in fog, with a quiet headline, one line and two actions set over it. White, near-black and one pale grey, with a short tan rule under headings as the only accent. Square corners throughout. One sans at small sizes: a 56 px headline and 30 px section headings. Every picture shares one grey, overcast look. Ten sections, each built differently: numbers, service rows with a thumbnail, a sideways row of projects, process cards, a client's words beside a picture, questions that open, journal cards, a closing panel. |
| veyora.framer.ai | Property agency | Added by the owner on 2026-12-02 as "a great design for architecture" and "a clean design in general all purpose use". One photograph of a low stone house under a wide evening sky fills the window, with the headline, one line and one button centred over the sky. The menu sits over the photograph with no bar and takes a pale solid bar once the page scrolls. No colour at all: a pale grey page, white cards, near-black bands for two sections and the footer, black or white buttons. One sans in two weights. One 8 px corner on every picture, card and button. No borders: cards are white on grey, and a few hairlines separate rows. Every picture is a building or a street in warm, low sun. Ten sections, each built differently. |
| cofactorai.com | Healthcare software | Added by the owner on 2026-12-02 as "another great example of layouts". A moving picture in a rounded frame set 32 px inside the window, with a four-word headline over its lower left corner and a plain white menu bar above. A white page, near-black panels and one blue. One sans. Every large band is a rounded panel set inside the page margin, not a stripe across the window. Eight sections after the opening, and no two neighbours are built alike: three picture-led cards; a numbered list that swaps one large picture; a pinned dark panel that builds a drawing as the page scrolls; four cards that each hold one large figure; a pinned heading beside a column of tall pictures that scrolls past; an uneven grid of three cards; a sideways row of quotes with arrows; a closing panel in the accent. |

## Measured profile

Same measurement on every page (`benchmarks/profile.mjs`; the expression in that file can be pasted into a browser console for a live site).

| | Screens tall | Words per screen | Elements with a border | Media share of page | Photos | h1 weight | Section padding |
|---|---|---|---|---|---|---|---|
| Kora (agency) | 26 | 68 | 0 | 32% | many | 400 | 120 to 160 px |
| Korda (studio) | 8.7 | 29 | 0 | 46% | many | 500 | 100 px |
| Sasonix (SaaS) | 12.7 | 64 | 2 | 45% | many | 500 | 100 to 147 px |
| Burton (store) | 11.4 | 83 | 23 | 83% | many | n/a | 70 to 104 px |
| Mira (dashboard) | 2.5 | 70 | 0 | 39% (gradient field) | 0 | 400 | 24 px between cards |
| Publica (news) | 6.8 | 214 | 0 | 44% | many | n/a | 90 px |
| The Architect (architect) | 8.1 | 64 | 25 hairlines, see note | 44% | 17 | 400 | 80 px |
| Veyora (property agency) | 11 | 80 | 0, and 5 hairlines drawn as thin elements | 34% | 15 | 500 | 80 px |
| Cofactor (healthcare software) | 15 | 95 | 46 (7%), 44 of them outlined boxes | 31% | 11 | 700 | 64 px, up to 192 px |
| **Ours: architect one-pager, plugin 0.4.8, Fable 5.1** | 8.5 | 60 | 0 | 47% | 11 | 450 | 120 px |
| **Ours: landing, baseline** | 3.8 to 4.2 | 143 to 178 | 17 to 57 (7 to 20%) | 3 to 4% | 0 | 500 to 850 | 72 to 80 px |
| **Ours: landing, plugin** | 3.6 | 69 | 12, all 2 px or more | 19% | 0 | 900 | 112 px |
| **Ours: operations screen, plugin** | 2.1 | 233 | 172 (33%), 95 thick | 0 | 0 | 700 | none |
| **Ours: operations screen, baseline** | 1 to 1.8 | 316 to 1,181 | 141 to 496 (20 to 39%) | 0 | 0 | 700 | none |

Note on the architect reference: its hairlines are drawn on pseudo-elements, which `profile.mjs` does not inspect, so the script reports 0 borders for it. The 25 was counted separately in the browser on 2026-12-01. The same gap would hide such borders on our own pages, so `benchmarks/bar.mjs` counts borders and thin lines on pseudo-elements for every page it checks.

Our architect page already matches this reference on every number in the table. The differences are ones the table does not measure: the reference opens with text over a full-window picture, where ours puts the headline above a pair of photographs; its pictures share one look, where ours were picked one by one and differ in light and colour; its type is smaller and its palette has no colour; and it has ten differently built sections, three of them operated by the visitor, where ours has six. The owner approved carrying the first three into the skills on 2026-12-01 (0.4.9): text over a full-window photograph for subjects people look at, photographs chosen as one set, and a quieter headline with neutrals and one small accent where photographs carry the page. The range of sections was not carried over. On 2026-12-02 the owner said the full-window opening is an option to keep and should not be used every time. Since 0.4.14 the skill offers it as one of two good openings, the other being a photograph beside or below the headline, and asks the build to choose for the page. Since 0.4.20 there is a third, a photograph in a frame the width of the content with the headline over its lower left corner.

Notes on the property reference, measured on 2026-12-02. Type: the headline is 80 px at weight 500 with a line height of 1.0; section headings are 48 px at weight 400; card titles are 24 px; body text is 16 to 18 px in grey; everything is tracked at -0.04 em. Section headings are whole sentences set in two lines across about half the page, where ours are one or two words. Sections have 80 px above and below and 64 px between a heading and its content. Content runs to within 32 px of the window's edges at 1440 wide, where our pages keep 112 to 144 px. Its sections: a statement with three large numbers; three listing cards with facts as small chips; three pictures with a name and an arrow; rows of services that open, with a thumbnail; a large photograph beside four numbered cards; a rating beside a photograph and a moving column of reviews; questions that open beside a small contact card; three journal cards; a form in a white card over a second full-window photograph; a footer with the name set very large.

Against our targets it passes words per screen, picture share, borders, headline weight and section padding as that reference measures it (80 px, under our 100 px floor). Two things in it are ones the owner has ruled out on our pages: a small label with a marker sits above every section heading, in capitalised 14 px text, and its opening text is centred where our rule starts text on the page's left edge. Our eyebrow check looks for uppercase labels and would not report this one. The targets stand until the owner says the reference changes them.

On 2026-12-02 the owner asked for four things from this reference to go into the skills (0.4.17), and added a condition on the first:

- **Colour.** The reference has no colour. The owner's condition: "make sure we have color - if none is provided." So the rule is the opposite of the reference's: when the brief and the project give no colours, the build picks an accent, and a page with no colour at all is built only when the user asks for it or the brand's own colours are neutral. What is taken from the reference is the neutral ground around the accent: a pale page, white surfaces, one or two near-black bands.
- **Section headings that say something.** A phrase or short sentence of about five to twelve words, at 36 to 48 px and regular weight, with the one-word label left to the menu. It runs to about two thirds of the row, which is wider than the reference's half, to agree with the owner's earlier rule that a row is filled.
- **One corner.** One radius on every picture, card, button and field, with one smaller value for chips.
- **Wide content.** A container up to about 1440 px with 32 to 64 px to the window's edges, and a 2:1 or wider crop for a photograph in a row of its own so it stays within the image height limit.

The word counts, sizes and widths in these four rules are our reading of the reference, not figures the owner gave. `bar.mjs` reports each as a warning, never a failure.

Notes on the healthcare software reference, measured on 2026-12-02. The owner named it for its layouts. Type: one sans; the headline is 80 px at weight 700 in two lines; section headings are 48 px at weight 600, with one at 72 px and two at 40 px, and every heading has each word capitalised. Content runs to within 32 px of the window's edges. The corner is 16 px on 28 of the 38 large rounded blocks, with 4, 12 and 24 px on the rest. What its layouts do:

- **Framed bands.** The opening picture, the dark product panel and the closing panel are each a rounded block set inside the page margin, with the white page showing round them. Nothing is a stripe across the window except the footer.
- **A third kind of opening.** The picture fills the container, not the window, and the headline sits over its lower left corner with nothing else on it. The menu is on the white page above.
- **No arrangement used twice in a row.** Each of the eight sections after the opening is laid out differently from the one before it, and only the heading's place repeats: left on six, centred on two.
- **Sections the visitor operates.** A numbered list where choosing a row changes the large picture beside it, and a row of quotes moved with arrows.
- **Two pinned sections.** One pins a list while a drawing is built up layer by layer over about five screens of scrolling. The other pins a large heading while a column of tall pictures, each with a name and one line, scrolls past it. Both are taller than the window, which is the case our pinned-column rule allows.
- **Figures given a card each.** Four equal cards, one large figure at the top of each and one line at the bottom, with empty space between.

Against our targets it passes on one typeface, picture share, eyebrows and distance to the window's edge. It does not meet four: the headline is weight 700 against our 400 to 600; 7% of its elements carry a border against our limit of under 3%, most of them outlined cards, which our rule excludes; it runs 95 words per screen against under 90; and two section headings are centred. Its closing line is of the form the owner ruled out on 2026-12-01, naming one thing only to deny another. The targets stand until the owner says the reference changes them.

On 2026-12-02 the owner approved five things from this reference for the skills (0.4.20):

- **Vary the sections.** No arrangement twice in a row and none more than twice on a page, with the plan naming each section's arrangement before any code. A paragraph set beside the heading counts as an arrangement and opens two sections at most.
- **A framed opening** as a third way to open, beside the full-window photograph and the photograph beside or below the headline.
- **Framed bands** as a second form for dark or accent sections, one form to a page.
- **A reference file of arrangements**, `creative-direction/references/section-layouts.md`, written in our own words as a vocabulary keyed to what a section holds. It draws on all the references, not this one alone, and tells the build never to rebuild one site's order of sections.
- **Two section effects**: the list that swaps a picture and the pinned heading beside pictures that scroll.

Not taken: the heavy headline, outlined cards, centred headings, capitalised headings and the drawing built up by scrolling, which would be a drawn illustration. The figure cards are specified as tonal fills, and only for figures the brief or the project supplies. What counts as one arrangement is our reading, so `bar.mjs` reports section variety as a warning.

The first page built on 0.4.20 was the architect page. Three faults were found on it by eye, none of them by `bar.mjs`, and on 2026-12-02 the owner approved a rule for each (0.4.21):

- **Photographs in one light, finished before the report.** Three of nine photographs were in sun under a blue sky among overcast frames. The build had planned for overcast light, chosen from search descriptions that do not show the light, replaced one sunny frame, and listed two more in its report as the first for the user to replace. The rule now takes the set's light from the opening photograph, which is the hardest to find, asks for candidates to be looked at before they go on the page, names blue sky as the quickest tell, and forbids finishing with a frame the build can name as outside the set.
- **More than one ground.** The page kept one pale grey from the menu bar to the footer, with colour only on buttons, the logo mark and the current menu link. A page of four or more sections now has at least one band or panel below the opening on a dark or coloured ground, on a section that holds no photograph. Preferring a deep shade of the accent to a neutral black, when the accent otherwise shows only on buttons and links, is our choice and not the owner's words.
- **No half-empty rows.** The contact form filled the left half of its row and the text under the wide photograph was one column at the left. Both followed the skill as it then read: a form in a row of its own at 640 to 720 px, and text under a wide picture on the left edge. Below the opening, nothing taller than about five lines of text now sits at the left with the right two fifths of the row blank. The ways to use the row are ours: a lead paragraph at about 28 px, the heading at the left with the paragraph at the right, two columns of text, a form's fields in two columns, or a photograph beside the form.

## What separates them from our output

1. **Imagery.** Five of the six are built on photography that fills a third to four fifths of the page. Our pages contain no photographs at all and small line diagrams. This is the largest gap and the one behind "basic graphics" and "cheap".
2. **Room.** Marketing references run 30 to 85 words per screen over 9 to 26 screens. Ours pack 70 to 180 words per screen into 4 screens. The references say less per screen and take far more space to say it.
3. **Borders.** The references separate things with space, tone and radius. Four of six have no bordered elements at all. A fifth to a third of the elements on our pages carry a border, and on the plugin's operations screen most are 2 px or thicker.
4. **Type weight.** Reference headlines are set at regular or medium weight (400 to 500) with tight tracking, about -0.03 to -0.05 em. Ours are 850 to 900 and barely tracked. Loud weight is standing in for a typographic idea.
5. **One typeface.** Four of six use a single family. Ours often use three.
6. **Motion.** Kora, Korda and Sasonix each have an authored opening and reveal content as it scrolls into view. Ours are static.
7. **Dashboards.** The dashboard reference shows a few numbers per card with generous padding. Ours show everything at once in bordered tiles.

## Note on eyebrows

The owner called eyebrows a certain sign of a generated site. Two of the references do use small uppercase text: the studio site sets all its small labels in capitals as a consistent voice, and the news site uses uppercase category names over stories, as newspapers do. Neither puts a tracked uppercase label above each section heading on a marketing page, which is the pattern meant here.

The architect reference added on 2026-12-01 does use the banned pattern: a small uppercase label sits above each of seven section headings. It also outlines three numbers in boxes and staggers its process cards, both of which the owner has questioned on our pages. The targets below stand until the owner says the reference changes them.

Working definition, to be confirmed with the owner: an eyebrow is a small uppercase label placed directly above a section heading. `profile.mjs` counts these separately from other small uppercase text. Target: zero.

## Targets

Measured on every benchmark run. Marketing means agency, studio, SaaS and store pages.

| Measure | Marketing | Dashboard | News |
|---|---|---|---|
| Eyebrows | 0 | 0 | category labels allowed |
| An accent colour on the page when the brief gives none (owner, 2026-12-02) | present | present | present |
| Corner radius values on pictures, cards, buttons and fields | 1 | 1 | 1 |
| Section headings | a phrase of about 5 to 12 words | short labels | short labels |
| Content to window edge at 1440 px | 32 to 64 px | n/a | n/a |
| Elements with a visible border. The outlines of form fields do not count (owner, 2026-12-02) | under 3% | under 3% | hairline dividers only |
| Boxes (a border on all four sides), other than form inputs | 0 | 0 | 0 |
| Boxes or dividers 2 px or thicker | 0 | 0 | 0 |
| Words per screen | under 90 | under 120 | under 250 |
| Media share of page | 30% or more | n/a | 30% or more |
| Typeface families | 1, or 2 with a clear reason | 1, plus mono for figures | 2 |
| h1 weight | 400 to 600 | 400 to 600 | serif, 400 to 600 |
| Section padding | 100 px or more | 24 px or more between cards, 24 px or more inside | 64 px or more |
| Text covered by another element, at 1024, 1280, 1366 and 1440 px | 0 | 0 | 0 |
| "Example", "sample" or "illustrative" labels, explanatory captions, placeholder disclaimers on the page | 0 | 0 | 0 |
| Lines that name one thing only to deny it: "X, not Y", "not just X", "more than a Y", "it isn't about X, it's about Y" (owner, 2026-12-01: "100% AI") | 0 | 0 | 0 |
| Text blocks, card grids, lists or tables offset to an edge nothing else shares, including a list left at the browser's 40 px indent | 0 | 0 | 0 |
| Side-by-side columns ending more than about a line apart, measured as more than 48 px between where the content of two columns ends. The opening row is left out. The fix is to restack the row: since 0.4.13 the skills forbid shrinking a photograph or adding words to make columns match, after both 0.4.12 rebuilds did exactly that. Since 0.4.16 pinning the shorter column counts as a fix only when the longer column is taller than the window, after the tailor build on 0.4.15 pinned a photograph beside a shorter list and left a 218 px hole (owner approved the rule, 2026-12-02) | 0 | 0 | 0 |
| Display text filling under two thirds of a row it has to itself | 0 | 0 | 0 |
| Space from a section's last content to its edge, top and bottom. A picture may touch the edge only when it runs the full width of the container or the window; a vertical picture in one column keeps space above and below it (owner, 2026-12-02) | 100 px or more | n/a | 64 px or more |
| Images taller than 80% of the window at 1440 by 900. The opening image on the first screen (owner's decision, 2026-12-01) and a full-bleed photograph spanning the page width may be as tall as the window | 0 | 0 | 0 |
| Main headline | 8 words or fewer, 3 lines or fewer from 1024 to 1920 px | n/a | 3 lines or fewer |
| Main headline without its web font (0.4.18, after the owner asked on 2026-12-02 why an opening sat in three lines beside a blank half row) | same line count, 3 or fewer | n/a | n/a |
| Neighbouring sections laid out alike, an arrangement used more than twice, or a paragraph beside the heading on more than two sections (0.4.20, owner 2026-12-02; the naming of arrangements is ours, so a warning) | 0 | n/a | n/a |
| A row of pictures directly above or below a row of items (0.4.19, owner 2026-12-02) | one picture for each item, or one picture across the row | same | n/a |
| Section headings (0.4.19, owner 2026-12-02) | all start on the page's left edge; a column line only when another section's heading shares it | same | n/a |
| Opening section's padding (0.4.19, owner 2026-12-02) | the same as every other section, 100 px or more below its last thing | n/a | n/a |
| Photographs far from the set's middle in average brightness or warmth (0.4.19; a rough measure with our limits, 45 of 255 and 40 in red minus blue, so a warning) | 0 | 0 | 0 |
| Blue sky in fewer than half of the photographs and in none of the rest, taken as a fifth or more of a photograph's top half being blue (0.4.21, owner 2026-12-02; a rough measure with our limits, so a warning) | 0 | 0 | 0 |
| Bands or panels below the opening on a ground plainly different from the page's, on a page of four or more sections: dark, a strong colour, or 48 of 255 or more from the page (0.4.21, owner 2026-12-02; what counts as plainly different is ours, so a warning) | 1 or more | n/a | n/a |
| Stretches below the opening with 140 px or more of content, headings not counted, where the right two fifths of the row is blank beside content at the left (0.4.21, owner 2026-12-02; the limits are ours, so a warning) | 0 | n/a | n/a |
| Opening words when the photograph is below them and nothing shares their row | span two thirds of the row or more, with and without the web font | n/a | n/a |
| Photographs that stand out from the page's set in light, warmth or distance, judged by eye with all of them side by side | 0 | n/a | 0 |
| Sections sharing a background with a fixed navigation bar or side rail they touch | 0 | 0 | 0 |
| Main sections with no link in the page's menu; menu links that land in the same place as another; window widths with no menu | 0 | 0 | 0 |
| A folded phone menu that stays open after a link is chosen or after Escape; buttons, menu links or form fields under 44 px tall at 390 px wide (found by `bar.mjs` on 2026-12-01, rule approved by the owner for 0.4.12) | 0 | 0 | 0 |
| Sideways rows of images that cannot be swiped on touch, dragged with a mouse, and moved with arrow keys | 0 | 0 | 0 |
| Marquees that show buttons (owner's decision, 2026-12-01: none are needed when the row moves and can be swiped), that keep moving under a pointer or under reduced motion, or that show a jump at the loop. One pause button, hidden until keyboard focus, is kept for keyboard and screen-reader users | 0 | 0 | 0 |
| First screen | one headline, one line, one action, one image | n/a | lead story and its image |
| The opening's entrance (0.4.22): the time from its start to the end of its last animation, read from the styles. The 3.5 s limit is ours, so a warning | 3.5 s or less | n/a | n/a |
| Under reduced motion, the main headline fully shown and no animation set on the first screen (0.4.22) | shown, 0 | n/a | n/a |
| Words set straight on the opening photograph (0.4.23, owner 2026-12-03): for the headline, the line and the action, the share of the photograph under each and 16 px round it that is not calm, at 1440 and 390 px wide. The 5% limit is ours | 5% or less | n/a | n/a |
| The same words against the worst twentieth of the photograph behind them (0.4.23; a warning) | 4.5:1, or 3:1 at 24 px or more | n/a | n/a |

How borders are counted, since 2026-12-01: a side counts only if it is visible (it has a style, a width and a colour that is not transparent). Round markers of 16 px or less are not borders. A one-sided underline on a link, button or tab is an indicator: it is reported separately and may be 2 px or thicker, as may a focus ring. Border counts in the measured-profile table above were taken before this change and include transparent borders.

These are floors for looking designed, taken from the references. Meeting them does not make a page good. The owner's eye is the final test.

`node benchmarks/bar.mjs <run-dir>` checks a built page against this table and prints one pass or fail line per row, so that a fault the owner has already named is caught before the owner sees it again. Four rows stay with the eye and are printed as such: text over a photograph clear of its subject, photographs as one set, display text filling its row, and a moving row's behaviour under a pointer. TESTING.md lists what each check measures and its limits.

## Approved openings

On 2026-12-02 the owner asked for work on the opening itself. Three first screens for one page were built by hand and shown live: A, a framed photograph whose frame opens like a door; B, one photograph filling the window with the headline in its sky and the page sliding up over it; and C, a very large headline with a photograph under it that widens as the page scrolls. The owner called A and B a tie. D was then built to join them: A's door, standing on the bottom edge of the window, opening onto B's full window.

The owner's answer on D, 2026-12-02: this is not a final decision; add it to the list of good things; keep D and A and B.

So all three are approved and none is chosen over the others. They are options a build may reach for, in the same way the full-window opening is an option and not a default. C was not picked and is not on the list. The pages are kept in `benchmarks/openings/`, and how to build each is in `creative-direction/references/section-effects.md` under "Opening entrances".

What the owner approved is how these look and move in a browser. Whether a build that follows the written recipe produces the same thing was tested once, on 2026-12-03: the architect page was rebuilt on 0.4.22 by Fable 5.1 with opening D asked for in the brief. In frozen frames the build has D's parts in D's order: the doorway on the bottom edge, the headline rising word by word, the page sliding over the photograph, and a finished first screen under reduced motion. Nobody has yet compared the two in motion. A and B have not been built from the recipe.

That build showed what the recipe left out. Its photograph has less calm sky than the one in the study, and on a phone the button lies on the roof, and the line is held to 200 px wide, in four short lines, with a chimney at each side of it. The recipe said where the words go and not what to do when the calm part is too short for them. On 2026-12-03 the owner approved a rule for it (0.4.23): the headline, the line and the action each sit on the calm part at every width, 16 px or more from the subject, and when the calm part is too short the build moves the picture, then sets the words smaller, then moves the line and the action to the foot of the window over a scrim, then changes the photograph. The order, and the foot of the window as the place, are our choices and have not been seen by the owner in a built page.

## The imagery problem

A model writing HTML and CSS cannot produce photographs. The owner's decision on 2026-12-01: when setting up a new page or site, the plugin asks the user where the photographs come from. The user supplies them (option 1), or has the plugin search Unsplash for placeholders that fit the build. When nobody can be asked, the plugin uses placeholder photographs it can already identify and does not search.

Drawn work (option 4) was offered as a third answer for a few hours and then removed, also on 2026-12-01: the owner judged the drawn garden plans and scenes on the landscaping pages "horrible". Every picture is now a photograph from the user or from Unsplash. A product's own interface built in HTML and CSS, and charts of data, are content and stay. The options as first listed:

1. **The user supplies images.** The skill asks for them, or for a folder of them, and designs around what it is given.
2. **Art-directed placeholders.** Where a photograph belongs, the page reserves its space at the right size and crop, with a tonal fill and a written brief for the photograph that should go there, so the layout is designed for imagery and the user drops pictures in.
3. **Generated imagery** from an image model, if the user has one available in the session. Never required.
4. **Richer drawn work** in SVG, CSS or canvas: gradient fields, generative patterns, detailed illustration. This suits dashboards and some products. It does not replace photography for a studio, a store or a news site. Rejected by the owner on 2026-12-01.

The plugin's rules still hold: free, no required service, no network dependency of its own.

## Benchmark briefs

One per reference type, each with its own subject, written when the owner approves the approach. Judged by the owner's eye first, then by the targets above. The model judge is retired as the measure of quality: it scored every page between 2.5 and 3.5 and could not see that none of them was good.
