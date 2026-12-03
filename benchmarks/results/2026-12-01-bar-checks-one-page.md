# Quality-bar checks on the one-page builds, 2026-12-01

First run of `benchmarks/bar.mjs`. Six pages, all built by Fable 5.1 with the plugin and Unsplash placeholders, one build each. The purpose was to see whether the checks report the faults already found by eye, and what else they find.

| Page | Plugin | Passed | Failed | What failed |
|---|---|---|---|---|
| T08 plumber, first build | 0.4.8 | 27 | 7 | words per screen 113; pictures 25%; two buttons on the first screen; four column pairs ending apart (worst 135 px); one section padded 64 px; phone menu links 31 px tall; opening picture 64 px below the bar on a phone |
| T08 plumber, rebuilt | 0.4.11 | 28 | 5 | borders on 3.3% of elements; words per screen 106; pictures 15%; opening columns end 172 px apart; opening section 54 px from content to its lower edge |
| T09 architect, first build | 0.4.8 | 27 | 5 | two pictures and two actions on the first screen; one heading on an edge nothing else shares; one column pair 53 px apart; opening section; phone menu links 36 px tall. Warning: two typeface families |
| T09 architect, rebuilt, as built | 0.4.9 | 29 | 5 | two lines of text on the first screen; headline at 416 px against a page edge of 58; seven column pairs ending apart (worst 423 px); Escape does not close the phone menu; "a conversation, not a pitch" |
| T09 architect, rebuilt, after hand fixes | 0.4.9 | 32 | 2 | the seven column pairs; Escape does not close the phone menu |
| T10 tailor | 0.4.11 | 31 | 3 | pictures 26%; booking columns end 288 px apart; opening picture 64 px below the bar on a phone |

## Known faults, and whether the checks reported them

| Fault found by eye | Reported |
|---|---|
| Architect rebuild: headline block centred at 416 px instead of the page's left edge | Yes, `left-edge` |
| Architect rebuild: "The first visit is a conversation, not a pitch." | Yes, `deny-lines`, and as a second line of text in `first-screen` |
| Plumber rebuild: too many words per screen, too few pictures | Yes |
| Tailor: blank strip between the bar and the photograph on a phone | Yes, `phone-top-strip` |
| Tailor: pictures just under target | Yes |
| Architect rebuild: headline over the building's wall on a phone | No. Left to the eye |

## Faults nobody had noticed

- **Columns ending apart on every page.** The tailor's booking section leaves a 288 px hole under the address beside the form. The architect's four project rows each leave 350 to 420 px of blank under a short text column beside a tall photograph. The skill's rule ("Columns end together") is in `creative-direction/SKILL.md` and was loaded in every build.
- **The architect page's phone menu does not close on Escape.** The page has no key handler at all.
- **Phone menu links under 44 px tall on both 0.4.8 pages** (31 and 36 px). Both 0.4.11 pages pass.

## What the builds read

| Page | Skills opened, of 13 | Reference files read |
|---|---|---|
| T08 0.4.8 | designkit, creative-direction, typography, color | workflow, imagery, section-effects |
| T08 0.4.11 | designkit, creative-direction | workflow, imagery |
| T09 0.4.8 | designkit, creative-direction | workflow, imagery, section-effects |
| T09 0.4.9 | designkit, creative-direction | workflow, imagery, section-effects |
| T10 0.4.11 | designkit, creative-direction | workflow, imagery, section-effects |

Four of five builds opened two skills. None opened ux, layout, responsive, accessibility or visual-qa. Rules that live only in those skills did not reach these builds: the 44 px touch target (accessibility and responsive) and closing a menu on Escape (reference files of accessibility, components and responsive). The rule that a menu reaches every section is in creative-direction, which every build opened, and every page passes it. Every build read `imagery.md`, and every build rendered its own page at phone and desktop widths. No build asked the user a question, which is expected in a run with nobody to ask.

## Limits

One build per page, so nothing here says how much a number moves between builds. The column threshold (48 px) and the empty-band thresholds were chosen from these six pages. Of the column flags, the tailor's booking section and the architect's project rows were confirmed by looking at screenshots; the others were not looked at.

## Rebuilds on 0.4.12

0.4.12 wrote three of the faults above into the skills every build opens: measure where columns end, phone menus close on Escape, touch controls 44 px tall. The tailor and architect pages were then rebuilt, one build each, Fable 5.1.

| | Tailor 0.4.11 | Tailor 0.4.12 | Architect 0.4.9 as built | Architect 0.4.12 |
|---|---|---|---|---|
| Column pairs ending apart, below the opening | 1 (288 px) | 0 | 7 (up to 423 px) | 0 |
| Opening columns ending apart | none (text over a photograph) | 111 px | none (text over a photograph) | 201 px |
| Phone menu closes on Escape | yes | yes | no | yes |
| Buttons, links and fields under 44 px on a phone | 0 | 0 | 0 | 0 |
| Words per screen (target under 90) | 81 | 101 | 61 | 113 |
| Pictures' share of the page (target 30%) | 26% | 19% | 41% | 19% |
| Elements with a border (target under 3%) | 1.9% | 6.3% | under 3% | 23.2% |
| Opening | text over a full-window photograph | headline beside a photograph | text over a full-window photograph | headline beside a photograph |
| Checks passed, failed | 31, 3 | 28, 6 | 29, 5 | 29, 6 |
| Build | 14.7 min, $6.21 | 10.9 min, $5.33 | 15.3 min, $5.99 | 19.3 min, $8.27 |

The three rules were followed. The pages did not get better. Both builds met "columns end together" by cropping photographs short and by filling the text column, the architect page with a table of facts per project, which is where the extra words and hairlines come from. Both also opened with a headline beside a picture where the earlier builds set text over a full-window photograph. That is not a fault: the owner said on 2026-12-02 that the full-window opening is an option and should not be used every time. The architect page's photographs do not look like one set: a cluttered kitchen, an attic under construction and two sheets of drawings sit with two house fronts.

With one build per version this does not show that 0.4.12 caused the losses. Words, pictures and the opening all moved between the two plumber builds as well. The mechanism for the column rule is plain in the pages, though: its suggested fix, crop the photograph to the text, makes pictures smaller.

## Rebuilds on 0.4.14

0.4.13 rewrote the column rule: fix uneven columns by restacking, never by shrinking a photograph or adding words. 0.4.14 made the full-window photograph opening a choice per page. Both pages were rebuilt once more, one build each, Fable 5.1, and checked with the checker as it stood on 2026-12-02 (row lines in tables and lists counted once per row and apart from other borders; the opening row left out of the column check).

| | Tailor 0.4.12 | Tailor 0.4.14 | Architect 0.4.12 | Architect 0.4.14 |
|---|---|---|---|---|
| Column pairs ending apart, below the opening | 0 | 0 | 0 | 0 |
| Words per screen (target under 90) | 101 | 81 | 113 | 57 |
| Pictures' share of the page (target 30%) | 19% | 22% | 19% | 32% |
| Photographs | 8 | 3 | 7 | 7 |
| Borders other than row lines (target under 3%) | 0.0% | 0.0% | 2.4% | 3.4% |
| Row lines in tables and lists | 15 | 13 | 44 | 0 |
| Opening | headline beside a photograph | headline beside a photograph | headline beside a photograph | headline beside a photograph |
| Checks passed, failed | 29, 4 | 31, 2 | 30, 4 | 30, 4 |
| Build | 10.9 min, $5.33 | 14.3 min, $6.00 | 19.3 min, $8.27 | 19.4 min, $7.46 |

The 0.4.12 columns were rechecked with the current checker, so their pass and fail counts differ from the table above.

Both builds restacked: photographs sit in rows of their own with the text under them, and neither padded a column. Words per screen came back under target on both. The architect page is back over the picture target. The tailor page is not, because it carries only three photographs.

What still fails. Tailor: picture share, and the opening photograph ran from the menu bar to the next section in one column with no space above or below. The owner flagged that on 2026-12-02: a picture touches the top and bottom of its section only when it runs the full width of the container, and a vertical picture in one column keeps space above and below. That is the rule in 0.4.15 and the checker now fails it. The copy on the links page was fixed by hand. Architect: its opening photograph does keep space above and below, 58 px against the 100 px floor; borders are at 3.4%; one empty band of 336 px at desktop and one of 232 px on a phone are just over the thresholds.

All four builds on 0.4.12 and 0.4.14 chose a headline beside a photograph. None chose the full-window opening, including the two built after 0.4.14 offered both as equal. Four builds is too few to say the option is never taken.

## Rebuilds on 0.4.15

0.4.15 added one rule: a picture touches the top or bottom of its section only when it runs the full width of the container or the window, and a picture in one column keeps the section's padding above and below it. Both pages were rebuilt once, Fable 5.1, on 2026-12-02.

| | Tailor 0.4.14 | Tailor 0.4.15 | Architect 0.4.14 | Architect 0.4.15 |
|---|---|---|---|---|
| Opening | headline beside a photograph that touched the section's top and bottom | headline beside a photograph with space above and below | headline beside a photograph, 58 px above and below | one photograph filling the window, text over it |
| Words per screen (target under 90) | 81 | 67 | 57 | 63 |
| Pictures' share of the page (target 30%) | 22% | 29% | 32% | 60% |
| Photographs | 3 | 6 | 7 | 8 |
| Column pairs ending apart, below the opening | 0 | 1 | 0 | 0 |
| Borders other than row lines (target under 3%) | 0.0% | 3.6% | 3.4% | 0.8% |
| Row lines in tables and lists | 13 | 13 | 0 | 3 |
| Checks passed, failed | 31, 2 | 31, 3 | 30, 4 | 33, 0 |
| Build | 14.3 min, $6.00 | 16.7 min, $6.31 | 19.4 min, $7.46 | 15.0 min, $7.01 |

The picture-edge rule was followed. The tailor's opening photograph sits in its column with 120 px above and below. The architect build is the first of six since 0.4.12 to choose the full-window photograph, where the rule does not apply; on a phone it stacks the photograph above the text on a solid band.

Architect: no failures, two warnings (two typefaces; three row lines bring borders to 3.0%). By eye, the headline crosses the lower edge of the glass room and the two figures at the left of the opening photograph, and the eight photographs do not read as one shoot: a snapshot with people in it, a dark graded brick wall, a building site and a sheet of drawings sit beside the interiors. The checker leaves both to the eye.

Tailor: picture share is 29% against 30%. Borders are at 3.6% from dashed lines over the three numbered steps and the columns of the address block. The photograph beside the price list ends 218 px above it. The build pinned that photograph with `position: sticky`, which the checker used to skip; the row is shorter than the window, so pinning fills nothing, and the checker now skips a pinned column only when the longer column is taller than the window. As built and checked at build time the page had 32 passed, 2 failed. By eye, the booking form's garment field is stretched taller than the date field beside it and sits lower under its label.

One build per version: the differences between 0.4.14 and 0.4.15 other than the opening picture's spacing are as likely to be chance as cause.

The photograph counts for the 0.4.15 builds were first recorded as 7 and 9. The profile counted a form field's inline arrow icon as a photograph and counted a `picture` wrapper as well as the image inside it. Both are fixed in `benchmarks/profile.mjs` and the table above carries the corrected counts. Counts in earlier tables were not rechecked.

## Tailor rebuilt on 0.4.16

0.4.16 added one rule: pinning the shorter column counts as a fix for uneven columns only when the longer column is taller than the window. The tailor page was rebuilt once, Fable 5.1, on 2026-12-02.

| | Tailor 0.4.15 | Tailor 0.4.16 |
|---|---|---|
| Column pairs ending apart, below the opening | 1 (218 px) | 0 |
| Pinned columns | 1 | 0 |
| Words per screen (target under 90) | 67 | 67 |
| Pictures' share of the page (target 30%) | 29% | 30% |
| Photographs | 6 | 5 |
| Borders other than row lines (target under 3%) | 3.6% | 3.1% |
| Row lines in tables and lists | 13 | 8 |
| Skills opened, of 13 | 2 | 4 |
| Checks passed, failed | 31, 3 | 32, 1 |
| Build | 16.7 min, $6.31 | 11.5 min, $4.79 |

The build did not pin anything. The prices sit in two lists of five rows side by side that end together, with no photograph beside them. The opening photograph keeps space above and below it. The booking form's fields line up. This build opened the typography and layout skills as well as the two every build opens, the first of the seven builds since 0.4.12 to open more than two.

The one failure is borders at 3.1%: five bordered elements of 160, which matches the five outlined fields of the booking form, the only bordered rule in the page's styles apart from table row lines. The checker leaves form fields out of the boxes check and still counts them in the border share. Whether a form's own field outlines should count against the 3% target is the owner's call and the checker was not changed. Two typefaces is a warning: both are from one family, a regular and a condensed cut.

By eye: the three steps under "How it works" are numbered 01, 02, 03 in the accent colour. (This line first said the owner had called that pattern templated. There is no record of that, and the property reference the owner added the same day numbers its four process cards the same way.) The second paragraph under "What it costs" starts one line lower than the first. The five photographs are close in subject and differ in light: a cool daylight opening, a warm lamp over the sewing machine, and a bright studio portrait.

One build. Whether the new rule or chance removed the pinned column cannot be told from it.

On 2026-12-02 the owner decided that form field outlines do not count against the border target. The checker now leaves them out and says how many it left out. Rechecked: tailor 0.4.16 has 32 passed, 0 failed, 2 warnings (two typefaces; eight row lines); tailor 0.4.15 has 31 passed, 2 failed (picture share, the uneven pair); architect 0.4.15 is unchanged at 33 passed, 0 failed. Border figures in the tables above were measured before this change.

## Rebuilds on 0.4.17

0.4.17 added four rules after the owner named a property site as a reference on 2026-12-02: a page always has an accent colour when the brief gives none; section headings are phrases of about five to twelve words; one corner radius on pictures, cards, buttons and fields; and a wide container with 32 to 64 px to the window's edges. Both pages were rebuilt once, Fable 5.1, on 2026-12-02. The checker gained four checks for these rules, reported as warnings, and no longer counts form field outlines as borders, so the totals below are out of 38 and are not comparable with earlier tables. The earlier builds were rechecked with the same checker for the four new lines.

| | Tailor 0.4.16 | Tailor 0.4.17 | Architect 0.4.15 | Architect 0.4.17 |
|---|---|---|---|---|
| Accent colour present | yes (red) | yes (yellow) | yes (green) | yes (green) |
| Corner radius values in use | 3 | 1 (4 px) | 2 | 1 (square) |
| Section headings under four words | 6 of 6 | 0 of 5 | 1 of 5 | 0 of 5 |
| Content to window edge at 1440 px | 144 px | 58 px | 112 px | 56 px |
| Words per screen (target under 90) | 67 | 74 | 63 | 49 |
| Pictures' share of the page (target 30%) | 30% | 30% | 60% | 37% |
| Photographs | 5 | 5 | 8 | 7 |
| Column pairs ending apart, below the opening | 0 | 0 | 0 | 0 |
| Opening | headline beside a photograph | headline beside a photograph | photograph filling the window | headline above a container-wide photograph |
| Checks failed | 0 | 0 | 0 | 1 |
| Build | 11.5 min, $4.79 | 12.6 min, $8.38 | 15.0 min, $7.01 | 16.1 min, $7.03 |

All four rules were followed on both pages. Each build chose an accent without being given one. Neither opened a skill beyond the two every build opens.

Tailor: no failures and no warnings. Architect: one failure, 93 px above the opening headline against the 100 px floor, and one warning for four row lines.

By eye, on the architect page: at 1440 by 900 the opening headline sets in three lines down the left half of the row and the right half is blank, although the checker measured two lines; the second of the three project photographs is two thirds of the container's width where the other two fill it; and the photographs differ in light, with a blue-sky street, a warm lamp-lit bedroom and a pale interior. On the tailor page: three sections open with a heading at the left and a short paragraph at the right, which repeats one arrangement; the three steps are numbered 01 to 03.

The tailor build's transcript reports 4.4 minutes and 36 turns; the run's own start and finish times give 12.6 minutes, which is the figure in the table.

One build per version. The four measured changes are large and match the four new rules on both pages; the other differences may be chance.

## Architect rebuilt on 0.4.18, and a build that hung

The owner asked why the 0.4.17 architect page opened with its headline, line and button at the left above a container-wide photograph, in three lines, with the right half of the row blank. The build had capped the headline in `ch`, so it fit two lines in the web font with 28 px to spare and broke to three in the fallback font. Measured in a browser at 1440 and 1720 px: two lines and 884 px wide with Archivo loaded, three lines and about 495 px with Arial. The checker measured with the font loaded and passed it.

0.4.18 adds two rules: when the photograph sits below the headline the opening's words use the whole row, and the headline's line count must hold in the fallback font. `bar.mjs` gained `opening-row` and `headline-fallback`, which measure the opening at 1440 px with and without web fonts. Run on the 0.4.17 architect page they report 67% of the row with the web font and 3 lines and 43% without it, a failure. The tailor pages and the 0.4.15 architect page pass.

The rebuild (T09 with-7) wrote its page in 12 minutes and then did not finish. In its final checks it sent eight browser tool calls at once. The first was the fallback-font check the new rule asks for, written so that its promise could never settle, and `benchmarks/tools/browser-mcp.mjs` had no time limit on a call. Each queued call then waited out the client's 30 minute idle timeout in turn. The run was stopped by hand after 2 hours 37 minutes. The model was waiting, not generating, for all but the first 12 minutes; the run's cost was not recorded because it never finished. Two fixes: every call in the browser tool now fails after 60 seconds (tested: a script that never settles returns an error at 61 s and the next call works), and `scripts/benchmark-run.sh` stops a run after `MAX_MINUTES`, 40 by default.

The page is the one the build left at the 12 minute mark, with none of the fixes its final checks might have led to.

| | Architect 0.4.17 | Architect 0.4.18 |
|---|---|---|
| Opening | headline above a container-wide photograph | headline beside a photograph |
| Headline lines with and without the web font | 2 and 3 | 2 and 2 |
| Opening words' share of their row without the web font | 43% | not judged, a picture shares the row |
| Accent colour | green | green |
| Corner radius values in use | 1 (square) | 1 (2 px) |
| Section headings under four words | 0 of 5 | 0 of 5 |
| Content to window edge at 1440 px | 56 px | 56 px |
| Words per screen (target under 90) | 49 | 75 |
| Pictures' share of the page (target 30%) | 37% | 31% |
| Photographs | 7 | 10 |
| Checks | 34 passed, 2 failed, 1 warning (with the new checks) | 37 passed, 2 failed, 0 warnings |

The two failures on the 0.4.18 page: the approach section's heading starts at 651 px, an edge no other section shares, and the opening section has 86 px below its photograph against the 100 px floor.

This build set the photograph beside the headline, so the new rule for a photograph below the headline was not exercised. Its effect is untested. By eye: the five numbered stages sit under a row of three photographs, so pictures and steps do not line up; the practice section's photograph is dark and cool where the others are daylight.

## Rules from the 0.4.18 architect page (0.4.19)

The owner asked for the two failures and the two by-eye findings on that page to become rules.

| Finding on the page | Cause in its code | Rule in 0.4.19 | Check |
|---|---|---|---|
| One section heading starts at 651 px | a picture at the left with the heading in the right-hand column | section headings all start on the page's left edge; with a picture at the left the heading goes above the row | `left-edge`, already there |
| 86 px under the opening's photograph | the opening had its own smaller padding, the other sections shared a variable | every section, the opening included, takes its padding from one variable | `section-padding`, already there |
| Five steps under three photographs | two separate rows with different counts | one picture for each item, or one picture across the row | `pictures-match-items`, new |
| One photograph in different light | chosen slot by slot | name the light in the plan and reject candidates outside it; a slot with none gets another subject or no photograph | `photo-light`, new, a warning |

Run on five existing pages, `pictures-match-items` fails only the 0.4.18 architect page. `photo-light` warns on all five, and on the 0.4.18 page it names the darkest photograph (a roof space, 68 against a median of 124.5), not the desk photograph picked out by eye, which measures close to the middle (127). It is a pointer to candidates and no more.

No page has been built on 0.4.19.

## Architect rebuilt on 0.4.19

T09 with-8, one build, 14.8 minutes, 68 turns, $6.89. It finished by itself; the 60 second limit on browser tool calls and the 40 minute limit on a run were both in place.

| | Architect 0.4.18 | Architect 0.4.19 |
|---|---|---|
| Opening | headline beside a photograph | headline at the left, line and button at the right, above a container-wide photograph |
| Opening words' share of their row, with and without the web font | not judged | 95% and 83% |
| Headline lines with and without the web font | 2 and 2 | 2 and 2 |
| Section headings off the page's left edge | 1 (at 651 px) | 0 |
| Pictures against items | 3 photographs over 5 steps | one photograph across 6 steps |
| Opening section's padding | 128 above, 86 below | 75 above, 128 below |
| Corner radius values in use | 1 (2 px) | 2 (square pictures, 2 px buttons, fields and cards) |
| Words per screen (target under 90) | 75 | 80 |
| Pictures' share of the page (target 30%) | 31% | 36% |
| Photographs | 10 | 9 |
| Photographs far from the set's middle in light | 1 of 10 | 2 of 9 |
| Checks at build time | 37 passed, 2 failed, 0 warnings | 36 passed, 2 failed, 2 warnings |

Three of the four 0.4.19 rules were followed: headings on the page edge, pictures matched to items, and the space under the opening. The rule for the opening row from 0.4.18, untested until now, was followed too, and the headline holds its two lines in the fallback font. The fourth is half met: the opening now has 128 px below it and 75 px above its headline, against the 100 px floor.

The two failures: that 75 px, and one section ("Three kinds of work...") that the menu does not link to. The two warnings: pictures are square-cornered where buttons, fields and cards have 2 px, and two photographs are far brighter than the rest, a kitchen and a photograph of a measured drawing used across the steps. The build read `section-effects.md` as well as the two files every build reads; it still opened 2 of 13 skills.

## Five things from the healthcare software reference (0.4.20)

The owner named a ninth reference for its layouts and approved all five proposals from it. See QUALITY_BAR.md for what was taken and what was not.

- `creative-direction/SKILL.md`: the plan gains a line per section naming its arrangement; a new standard, no arrangement twice in a row; a third opening, the framed photograph; framed bands as a second form for dark or accent sections. Three short standards were folded into their neighbours to stay within 150 lines; no rule was dropped.
- `creative-direction/references/section-layouts.md`, new: fourteen arrangements keyed to what a section holds, framed bands, the framed opening, and how to check variety.
- `creative-direction/references/section-effects.md`: the list that swaps a picture, and the pinned heading beside pictures that scroll.
- `bar.mjs`: `section-variety` names each section's arrangement and warns on a repeat; the section padding check leaves out the top of a framed opening.

`section-variety` on six existing pages: it passes three, warns on the 0.4.17 and 0.4.19 architect pages for two neighbouring sections of one kind, and warns on the 0.4.17 tailor page because a paragraph beside the heading opens four of its five sections, which is the repetition noted by eye on that page. Its names are coarse: on the 0.4.19 page it calls three equal picture cards and a four-picture grid in long and short courses the same arrangement.

No page has been built on 0.4.20.

## Architect rebuilt on 0.4.20

T09 with-9, one build, 19.2 minutes, 91 turns, $9.08. It finished by itself. It cost about a third more than the 0.4.19 build and took four minutes longer.

| | Architect 0.4.19 | Architect 0.4.20 |
|---|---|---|
| Opening | headline at the left, line and button at the right, above a container-wide photograph | a framed photograph one page margin below the bar, the headline over its lower left corner, the line and button over its lower right |
| Sections below the opening | 5, the first two both picture cards | 6, each laid out differently: three picture cards, a wide picture with text under it, four numbered steps, a pinned heading beside four project photographs, a statement alone, a form |
| Headline lines with and without the web font | 2 and 2 | 2 and 2 |
| Section headings off the page's left edge | 0 | 0 |
| Corner radius values in use | 1 (2 px), reported as 2 at the time | 1 (4 px) |
| Words per screen (target under 90) | 80 | 47 |
| Pictures' share of the page (target 30%) | 36% | 30% |
| Photographs | 9 | 9 |
| Reference files read | workflow, imagery, section-effects | workflow, imagery, section-layouts, section-effects |
| Checks at build time | 36 passed, 2 failed, 2 warnings | 39 passed, 2 failed, 2 warnings |
| Checks after the checker was corrected | not rerun | 43 passed, 0 failed, 0 warnings |

Three of the five additions were exercised: the sections vary, the opening is framed, and the pinned heading beside pictures that scroll was built and holds its place. Two were not: the page has no dark or accent band, so framed bands were not tried, and no list swaps a picture. The build read `section-layouts.md` as its sixth tool call, before it wrote any file, which is what the trigger asks for. It still opened 2 of 13 skills.

### Four flags that were the checker's, not the page's

Both failures and both warnings came from the checker not knowing the framed opening, or from a limit of ours set too tight. Each was confirmed on the page before the checker was changed.

| Flag at build time | What the page does | Checker change |
|---|---|---|
| `left-edge` failed: headline at 91 px, logo at 48 | the frame starts at 48 px, on the logo's edge, and the headline sits 43 px inside it | a headline over a framed photograph is judged by the frame's edge, up to 96 px of inset |
| `phone-top-strip` failed: picture 20 px below the bar at 390 px | the photograph is framed on a phone too, with 20 px of page at each side | a picture with page at both sides may sit that far below the bar, plus 8 px |
| `one-corner` warned: square pictures beside 4 px | the opening photograph has square corners but fills a 4 px box that clips it | a square picture takes the radius of a rounded box it fills |
| `has-colour` warned: no colour on the page | the buttons are a muted green, (56, 114, 95), a spread of 58 against a limit of 60 | coloured means a spread of 40 or more that is at least 35% of the strongest channel |

`section-shapes` also named the four numbered steps "one figure per card". It now says "numbered steps".

The corrected checker was run again on five older pages (architect 0.4.17, 0.4.18 and 0.4.19, and two of the tailor's). On the four changed checks one verdict moved: the 0.4.19 architect page's corner warning became a pass, because its pictures fill 2 px boxes that clip them. The warning recorded for that page above was this same mistake. Nothing else changed.

### By eye

- Three of the nine photographs are in sun under a blue sky, the opening, the first picture card and one project, among frames in flat light and interiors. The build named two of them in its own report as the first to replace and kept them, where the 0.4.19 rule says to reject a candidate outside the plan's light. `photo-light` passed all nine.
- The page keeps one ground from top to bottom. Colour is on the buttons, the logo mark and the current menu link, and nowhere else.
- The form fills the left half of its row and the right half is empty. The text under the wide photograph is one column at the left with the rest of the row empty.

## Three rules from that page (0.4.21)

The owner approved a rule for each of the three faults on 2026-12-02. Each has a check in `bar.mjs`, reported as a warning because its limits are ours.

| Fault on the 0.4.20 page | Rule in 0.4.21 | Check |
|---|---|---|
| Three sunny frames among overcast ones, two of them named in the build's report and kept | The set's light is taken from the opening photograph, candidates are looked at before use, blue sky is the tell, and no frame the build can name as outside the set is left for the user | `photo-sky`: a fifth or more of a photograph's top half blue, in fewer than half the set |
| One ground from the menu bar to the footer | A page of four or more sections has one band or panel on a dark or coloured ground, on a section with no photograph | `ground-change`: a fill three fifths of the window wide and 200 px tall that is dark, a strong colour, or 48 of 255 from the page |
| A form and a column of text in the left half of their rows | Below the opening, nothing taller than about five lines sits at the left with the right two fifths of the row blank | `half-empty-rows`: 140 px or more of content, headings not counted, ending within the left three fifths |

Why the build kept the sunny frames, read from its transcript: it planned for overcast light, then chose from search results that give a description and not the light. It saw the mismatch only once the page was built, replaced one frame, and wrote the other two into its report as the first for the user to replace. Both the form and the text under the wide photograph followed the skill as it read in 0.4.20, so those two were the skill's faults and not the build's.

The three checks on six pages, none of them built on 0.4.21:

| Page | `photo-sky` | `ground-change` | `half-empty-rows` |
|---|---|---|---|
| Architect 0.4.20 | warn: 4 of 9 | warn: no band | warn: 2, the text under the wide photograph (160 px) and the form (510 px) |
| Architect 0.4.19 | pass: 0 of 9 | pass: dark contact band | pass |
| Architect 0.4.18 | warn: 3 of 10, one of them a blue drawing on a desk | pass: dark process band | pass |
| Architect 0.4.17 | warn: 2 of 7 | pass: dark band | warn: 3, a heading's five-line paragraph, a stack of steps down the left, and the form |
| Tailor, with-5 | pass: 0 of 5 | pass: dark band | warn: 1, the form |
| Tailor, with-6 | pass: 0 of 5 | pass: dark band | warn: 1, the form |

Three of the older pages' stretches were looked at in screenshots, and each is a real hole: the form on the first tailor page, and the steps and the paragraph on the 0.4.17 architect page. The other two forms were not looked at. On the 0.4.20 page `photo-sky` names four frames where the eye picked three: the fourth is a stone roof under broken cloud with blue showing. No other check changed its verdict on the five older pages.

On every one of the six pages the largest thing in a strong colour is a button. The check reports that and gives no verdict on it.

No page has been built on 0.4.21, so whether the rules change what a build does is not known.
