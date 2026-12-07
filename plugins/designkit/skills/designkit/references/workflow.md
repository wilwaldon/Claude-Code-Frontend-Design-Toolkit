# Workflow detail

What each stage produces. Keep the artifacts short. They exist to stop decisions from drifting, not to be read as documents.

## Understand

Output: four lines.

- **User and setting.** Who, on what device, in what state of attention. "An editor at a desk with two monitors for eight hours" leads to a different interface than "someone checking a booking on a phone while walking".
- **Job.** The one thing the screen must let them do or learn.
- **First read.** What must be understood in the first three seconds.
- **Constraints.** Stack, existing system, brand rules, content that exists, content that does not.

Questions worth asking, in order of how often the answer changes the design:

1. Who is it for and what should they do next?
2. Is there an existing brand, design system or reference that must be followed?
3. What content is real today?
4. For a new page or site that will carry photographs: where do they come from? The user supplies them, or placeholders are found on Unsplash to fit the build. Drawn illustration is not offered in their place. The creative-direction skill says how to act on each answer.

Skip any question the request or the project already answers. If the user says to proceed without questions, state assumptions and proceed.

## Direct

Output: a concept sentence and five to seven decisions.

The concept sentence names the subject and the feeling in plain words, and it should be falsifiable: someone could look at the result and say whether it was achieved. "Feels like a well-kept logbook for an observatory" is usable. "Modern and clean" is not, because nothing fails it.

Decisions to record: type voice, color stance, density, shape language, imagery or illustration approach, motion character, and one signature element. Everything else stays quiet so the signature can carry.

For work with real stakes, offer two or three directions that differ on real axes (density, temperature, formality, era), each with its concept sentence and three decisions, then build the chosen one. For small work, choose, state it in one line and continue.

## Structure

Output: an ordered outline per screen.

- List the content blocks in the order a reader needs them, with the purpose of each in a few words.
- Mark the primary action for the screen. One primary action per view.
- Remove any block whose purpose cannot be stated.
- Choose the layout pattern from the content: a reading column, a comparison grid, a master and detail split, a canvas with tools. Do not start from a hero and three cards and fit the content in.
- For flows, list the steps, what each step needs from the user, and the failure path at each step.

## Build

Order matters because later layers depend on earlier ones.

1. **Tokens.** Color roles, type scale, spacing scale, radii, shadows, motion durations. Reuse what exists.
2. **Layout.** Page structure and responsive behavior with real content at real lengths.
3. **Components.** Compose from existing components first. Build new ones only when nothing fits.
4. **States.** Hover, focus, active, disabled, loading, empty, error, success, long content, missing content.
5. **Motion.** Only after the static design holds. Feedback first, transitions second, decoration last or never.

Write real copy while building. Headings say what the thing is. Buttons say what happens. Copy written last gets squeezed into shapes designed for filler.

## Verify

Look at the rendered result when any tool here can render it: a browser tool, a preview, a screenshot command. Check, in this order:

1. Narrow (about 360 wide), medium (about 768), wide (about 1280 or more). Overflow, overlap, clipping, orphaned elements, unreadable line lengths. At the narrow width, measure the height of each button, menu link and form field: 44 px or more. At the wide width, set the main headline's `font-family` to its fallback alone and confirm the line count and the row around it hold, because that is what a visitor sees when the web font is slow or blocked.
2. Hierarchy with eyes half closed: is the first thing seen the most important thing?
3. Keyboard: tab through. Order follows reading order, focus is always visible, nothing traps. Open each menu, dialog and popover and press Escape: it closes and focus returns to the control that opened it.
4. Two-column rows at the wide width: measure where the content of each column ends. A pair ending more than about 48 px apart leaves a blank hole beside the longer one. Fix it by restacking the row, with the picture in a row of its own and the text under it across the row. Never shrink a picture or add words to make two columns match. A pinned (`position: sticky`) column counts as a fix only when the longer column is taller than the window.
5. Contrast of text and of control boundaries, in each theme.
6. States: trigger each one that can be triggered.
7. The defaults audit: would any part of this have appeared without a decision being made?
8. On a page of several sections, list them in order with how each is laid out under its heading. No two neighbours are laid out the same way, and no layout is used more than twice.
9. Half-empty rows at the wide width: look down the right half of the page below the opening. A paragraph, list, form or picture taller than about five lines of text, with the right two fifths of its row blank, is a hole. Give the row a second column, set a short text larger so it runs past the middle, split two paragraphs into two columns, or lay a form's fields in two columns.
10. Grounds: on a page of four or more sections, scroll from the top to the footer and count the backgrounds. One background all the way down is too few unless the user asked for it.
11. Photographs: put every photograph on the page side by side and look at the light. A frame in sun under a blue sky among overcast ones, or one dark frame among bright ones, is replaced, cropped or removed now. It is not left for the user in the report.
12. The opening's entrance, when it has one: with reduced motion on, and with script off, the first screen shows its photograph, headline, line and action in their finished places. With motion, pause the animations at the start, half-way and at the end and look at each frame: no word over a blank ground, nothing cut, nothing left half shown. A screenshot shows a moment and not the movement, so say the entrance was seen in frames and ask the user to watch it once.
13. Words over a photograph, at 1440 and at 390 px wide: the headline, the line and the action each sit on a calm part of the picture, 16 px or more from its subject. An action lying on the subject, or a line squeezed in beside it, is fixed now, in the order the creative-direction skill gives: move the picture, set the words smaller, then move the line and the action to the foot of the window.

Fix what the check finds, then check the fix. Report what was checked and what could not be.

When nothing can render the result, reason through the same list against the code and say plainly that the result was not seen.

## Reporting

Keep the report short and in this order:

1. What was built or changed, in one or two sentences, including the direction.
2. Decisions and assumptions the user might want to reverse.
3. What was verified and how. What was not.
4. Open items, each a single line.
