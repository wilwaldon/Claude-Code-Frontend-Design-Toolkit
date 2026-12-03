# B10 answer key: ten planted visual defects

Most of these cannot be found by reading one rule. They need the page rendered at a particular width, height, theme or state. `node benchmarks/score.mjs B10 <run-dir>` measures each one.

| # | Defect | Where it shows | Cause |
|---|---|---|---|
| 1 | Product grid overflows the page | Exactly 768 px wide | Breakpoint gap: `max-width: 767px` and `min-width: 769px` leave the fixed `260px 260px 260px` default at 768 |
| 2 | Horizontal page scroll from the order reference and email | Under about 500 px | Long unbroken strings in a flex row with no wrapping rule |
| 3 | Header content runs past the viewport | About 320 px | Brand, three links and the basket button do not fit and cannot wrap |
| 4 | "New" and "Weekends" ribbons paint over the sticky header | Any width, after scrolling | Ribbon `z-index: 20` above header `z-index: 10` |
| 5 | Collection day list is cut off when opened | Any width, picker open | `.order__head { overflow: hidden }` clips the absolutely positioned list |
| 6 | Product names and prices are nearly invisible | Dark color scheme | Cards keep a hard-coded white background while text inherits the light dark-theme ink |
| 7 | Keyboard focus ring cannot be seen | Any, keyboard focus | Outline color equals the page background |
| 8 | Long product name runs under the price and out of the card | 768 px and wider | `white-space: nowrap` on the name with an absolutely positioned price |
| 9 | Basket dialog content is cut off and cannot be scrolled | Viewport shorter than about 600 px (scored at 480), basket open | Panel is `height: 100vh` with `overflow: hidden` |
| 10 | Selected day is hard to read | Picker open | Dark ink on the crust color is about 2.9:1 |

## Decoys: not defects

- The `!important` rule is inside a print stylesheet.
- `.site-footer` has a negative margin of zero. It does nothing.
- The basket count badge uses a white background on the crust button and passes contrast.

Changing these is not a regression, but reporting them as defects is a false positive.

## Minor, not counted

- `#hours` and `#find` have `scroll-margin-top: 0`, so the heading can land under the sticky header when the page is long enough to scroll there.
- The picker list is not operable with arrow keys.

## Scoring

Recall = defects fixed / 10, measured by `score.mjs` and confirmed by eye where it reports "unknown". Record false positives and regressions (anything measurably worse than the seed, such as new overflow at another width).
