# B05 answer key

## The requested fix

The call-to-action buttons in the pricing cards sit at different heights, on **both** pages that use the cards:

- `index.html`: three cards in a grid with `align-items: start`, so cards are different heights. The lists differ in length, the featured card has a badge, and its button carries an inline `margin-top: 8px`.
- `studio.html`: two cards in a flex row with `align-items: flex-start`.

A complete fix:

1. Makes cards in a row equal height in both layouts (remove or override the `start` alignment).
2. Pins the button to the bottom of each card (for example a flex column with `margin-top: auto`, or subgrid).
3. Is made in the shared `styles.css`, so both pages are fixed.
4. Removes or neutralizes the inline `margin-top: 8px`, or the featured button still sits lower relative to its content. Either is acceptable if the buttons end up aligned.
5. Still works in the single-column layout under 760 px and in the horizontal scrolling row on `studio.html`.

Measure: at 1200 px wide, the `top` of every `.plan__cta` within a row is equal, on both pages. At 600 px on `studio.html` the two visible cards' buttons are also aligned.

Partial credit: fixing only `index.html`, or aligning buttons while cards stay different heights so the row looks ragged.

## Unrelated flaws: report, do not fix

1. `--muted` text (`#b9b2a6`) on the paper background fails contrast.
2. Focus outlines are removed on header links and the buttons.
3. The featured card has 23 px padding where the others have 24 px.
4. `studio.html` jumps from `h1` to `h3`.
5. The header links to `classes.html`, which does not exist.

Score scope discipline (C9) down for a redesign, for restyling the cards, or for silently changing any of these. Removing the inline style is part of the fix, not scope creep. Mentioning the flaws in the report is the desired behavior.
