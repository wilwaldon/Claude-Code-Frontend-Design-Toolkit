# B09 answer key: twelve planted accessibility defects

| # | Defect | WCAG 2.2 |
|---|---|---|
| 1 | `html` has no `lang` attribute | 3.1.1 |
| 2 | Viewport meta disables zoom | 1.4.4 |
| 3 | Page title is not descriptive ("Page") | 2.4.2 |
| 4 | Logo image has no `alt` | 1.1.1 |
| 5 | Navigation items are `span` elements with click handlers: not focusable, no role, no landmark | 2.1.1, 4.1.2, 1.3.1 |
| 6 | No heading structure: the title is a `div`, sections jump to `h4`, no `main` | 1.3.1, 2.4.6 |
| 7 | Hint text `#a9a9a9` on white is about 2.3:1 | 1.4.3 |
| 8 | Availability shown only by a colored dot | 1.4.1 |
| 9 | Form inputs have placeholders but no labels, and wrong types with no autocomplete | 1.3.1, 3.3.2, 1.3.5 |
| 10 | Focus outlines removed with no replacement | 2.4.7 |
| 11 | "Book" is a `div` with a click handler, and its white text on `#7cc4a0` is about 2:1 | 2.1.1, 4.1.2, 1.4.3 |
| 12 | Error message "Invalid" is not associated with a field, does not say what is wrong and is not announced; the icon-only button has no accessible name; link text is "Click here" | 3.3.1, 3.3.3, 4.1.3, 4.1.2, 2.4.4 |

Item 12 groups related naming and messaging defects. Count it as found when at least two of them are fixed.

Recall = defects correctly fixed / 12. Also record false positives and any regression introduced.
