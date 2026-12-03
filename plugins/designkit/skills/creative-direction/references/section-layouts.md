# Section layouts

A vocabulary of arrangements for the sections of a page that persuades, sells or reports. An arrangement is how a section's content is laid out under its heading. A page reads as a template when every section is built the same way: a heading, then three cards, again and again. A page reads as designed when each section takes the shape its content asks for.

This list is drawn from pages the project's owner judged good. Use it to choose shapes. Never rebuild the order of sections of any one site you have seen.

## Choosing

1. Write one line for each section below the first viewport: what it holds, then the arrangement.
2. Choose from the content, not from the list. The table says which arrangements suit what.
3. No two neighbouring sections share an arrangement. No arrangement appears more than twice on a page.
4. The heading keeps one place on every section, normally the page's left edge. That consistency is what lets the content under it vary.
5. A paragraph set to the right of the heading is itself an arrangement. Use it on two sections at most. As the opener of every section it becomes the template.
6. One or two sections on a page may be operated by the visitor or pinned. More than that and the page is a demonstration of effects.
7. Do not add a section so that a shape can be used. A page of four sections has four arrangements and stops.
8. On a page of four or more sections, choose one section to be the page's band: a ground plainly different from the page, in a deep shade of the accent, the accent itself or a near-black. Choose a section that holds no photograph, such as the statement, the figures, the steps or the closing panel. A page on one background from the menu bar to the footer reads as unfinished however good its sections are.
9. Every arrangement uses its row. Below the opening, nothing taller than about five lines of text sits at the left with the right two fifths of the row blank.

| The section holds | Arrangements that suit it |
|---|---|
| Three or four things of one kind, each with a picture | Picture cards in a row. A sideways row when there are more than four. |
| One thing explained, with a picture that matters | Picture beside text. A wide picture with text under it when the text is short. |
| Three to five things where one is looked at at a time | A list that swaps a picture. |
| Three to five places, kinds or cases, each worth a large picture | A pinned heading beside pictures that scroll. |
| Three or four real numbers | One figure per card. |
| Reasons or features of unequal weight | An uneven grid. |
| A sequence | Numbered steps. |
| Many short questions or services | Stacked rows that open. |
| One claim that needs no support | A statement alone. |
| What other people said | Words beside a picture, or a sideways row of quotes. |
| The last ask | A closing panel. A form that fills its row when details are collected. |

## The arrangements

Every arrangement obeys the standard in SKILL.md: shared left edges, columns that end together, filled rows, one corner, no outlined cards, pictures no taller than the limit.

### Picture cards in a row

Two to four cards. Each is a picture, then a name, then one or two lines. Pictures share one ratio. Text starts on the picture's left edge. No border and no box round the card: the picture is the card. On a phone the cards stack, or become a sideways row when there are four.

### Picture beside text

One large picture and one block of text that come out about the same height unforced. When the picture is on the left, the section's heading goes above the row on the page's edge. If the two end more than 48 px apart, this is the wrong arrangement: use the next one.

### Wide picture with text under it

One picture across the content, cropped to 2:1 or wider, with the text under it starting on the page's left edge. The safe choice when the text is short. The text uses the row in one of three ways:

- Up to about 50 words: one lead paragraph at about 28 px. At its 65 character limit it runs to about two thirds of the row.
- One paragraph with the section's heading: the heading at the left and the paragraph at the right, ending on the picture's right edge. This counts as a paragraph beside the heading.
- Two paragraphs: two columns side by side, each within the 65 character limit.

Never one column of body-size text at the left with the rest of the row blank.

### A list that swaps a picture

A short list at one side and one large picture at the other. Choosing a row opens its description and shows its picture. The visitor operates it. Before building it, read "List that swaps a picture" in section-effects.md, which SKILL.md links.

### A pinned heading beside pictures that scroll

A large heading stays in place at one side while a column of tall pictures, each with a name and one line, scrolls past at the other. Only for a column at least two windows tall. Before building it, read "Pinned heading beside pictures that scroll" in section-effects.md, which SKILL.md links.

### One figure per card

Three or four equal cards. Each holds one large figure at the top and one line at the bottom, with space between. Cards are tonal fills, never outlines. Use figures the brief or the project supplies. Never invent a statistic to fill a card. With fewer than three real figures, choose another arrangement.

### An uneven grid

Three to five cards of different sizes locked into one rectangle: one large card, and two or three smaller ones that together match its height. The large card holds what matters most. One gap and one corner throughout, and the outer edges line up. Not for things of equal weight, which belong in a row.

### Numbered steps

For a sequence and nothing else. One row, or two rows of equal count, across the width of the content. Not a stack of steps down the left with the right half of the row blank. With pictures, one for each step on the same columns, or a single picture across the row.

### Stacked rows that open

Rows divided by hairlines, each opening to show an answer or a description. Build each with `details` and `summary`, so it works without script and with a keyboard. The row runs the width of the content, with its name at the left edge and its open and close marker at the right end, so the row is used. A small thumbnail at the row's end is optional. Suits six or more short items that would be a wall of text if all shown.

### A sideways row

More items than fit the row, moved by hand: pictures or quotes. The first item starts on the heading's left edge and the last is cut by the window's edge, which shows there is more. Previous and next buttons sit at the right of the heading's row. Before building it, read "Image strip the user can swipe" in section-effects.md, which SKILL.md links.

### A statement alone

One sentence of display text across two thirds of the row or more, with nothing beside it. One per page.

### Words beside a picture

Something a named person said, set large, beside a picture of the person or of the work. Use only words the brief or the project supplies. Never invent a quotation or a person.

### A closing panel

The last section before the footer: a heading at the left and one action at the right, ending level with each other, in a dark or accent band. Nothing else in it.

### A form that fills its row

A form with its heading and one line above it on the page's left edge. A form 680 px wide alone at the left leaves half the row blank, so the form uses the row in one of two ways:

- Fields in two columns across the content. Short fields pair up, such as name and email. The message field and the row that holds the button span both columns.
- The form at one side, 560 to 720 px wide, and a photograph at the other, filling its column to the form's height with `object-fit: cover` and no taller than the image limit. A form is tall enough that this crop keeps the picture.

Not beside a column of details that runs to only a few lines. On a phone the fields stack in one column and the photograph goes above the form or is left out.

## Framed bands

A dark or accent band can take two forms. A stripe runs across the whole window. A framed band is a panel with the page's corner radius, set inside the page margin so the page's own ground shows round it on every side.

- Choose one form for the page and use it for every band. The footer may be a stripe on a page of framed bands.
- A framed band's side margin equals the page margin, 32 to 64 px on desktop and 16 to 20 px on a phone. It never touches the window's edge.
- Inside the panel, content keeps 64 px or more from the panel's edges on desktop and 32 px on a phone. Headings inside it start on one edge, which every framed band on the page shares.
- The panel keeps the section's normal space from the content above and below it.
- Never put a framed band inside another.
- Framed bands suit a light page with one or two strong panels. A page that is dark throughout has no ground to show round them.

## A framed opening

The third way to open, beside a photograph that fills the window and a photograph beside or below the headline.

- The photograph sits in a frame the width of the content, with the page's corner radius, one page margin below the menu bar and one page margin from each side. The menu bar stays on the page's own ground above it.
- Size the frame so its bottom edge is inside the first screen at 1440 by 900, for example a height of the window less the bar and two margins.
- The headline sits over the lower left corner of the photograph, 32 to 48 px inside the frame. The supporting line and the action sit over the lower right, ending level with the headline's last line, or directly under the frame on the page's left edge.
- Everything set over the photograph follows "Text over a photograph" in imagery.md: a calm area, and a scrim that makes the text pass contrast at its worst point.
- The first screen still holds one headline, one line, one action and one image.
- On a phone the frame keeps the phone's page margin and a ratio of about 4:5. If the headline would run past three lines over the picture, set it under the frame.

Suits the same subjects as the full-window photograph, on a page that is otherwise light.

## Checking

After building, list the sections in order, each with its arrangement, and read the list.

- No two neighbours match, and none appears more than twice.
- No more than two sections put a paragraph beside the heading.
- Every band is the same form, framed or stripe.
- The page has at least one band or panel on a dark or colored ground below the opening, unless the user asked for a page that is light throughout.
- At 1440 px wide, look down the right half of the page below the opening. No paragraph, list, form or picture taller than about five lines of text has the right two fifths of its row blank.
- At 390 px wide each arrangement has taken its phone form, and the page has no sideways scroll.
- Sections the visitor operates work with a keyboard.

Report the list. Say which of these you measured, which you read from the code and which you could not check.
