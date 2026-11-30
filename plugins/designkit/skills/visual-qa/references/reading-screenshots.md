# Reading a screenshot for defects

Scan in a fixed order so nothing is skipped. For each defect type: what it looks like, the usual cause, and how to confirm.

## Pass 1: edges and overflow

| Looks like | Usual cause | Confirm |
|---|---|---|
| Content cut off at the right edge, or a horizontal scrollbar | A fixed width, a long unbroken string, a wide table or image, negative margins | Document scroll width greater than viewport width. Find the widest element. |
| Text or controls touching the viewport edge | Missing inline padding at small sizes | Left edge of content under about 16 px |
| Content hidden under a sticky header or footer | Fixed elements without matching scroll padding | Scroll to an anchor. Check the target's top against the header's bottom. |
| A dialog or menu extending off screen | No viewport collision handling, fixed size larger than viewport | Bounding rectangle exceeds viewport |
| Content behind a device notch or home indicator | Safe-area insets not applied | Fixed bars lack safe-area padding |

## Pass 2: overlap and stacking

| Looks like | Usual cause | Confirm |
|---|---|---|
| Text running over neighboring text or an icon | Fixed height, absolute positioning, missing wrap | Compare bounding rectangles for intersection |
| A dropdown appearing under another element | Stacking context or clipping ancestor | Check z-index and `overflow` on ancestors |
| A badge or icon detached from its target | Positioned relative to the wrong ancestor | Inspect the containing block |
| Two layers of the same content | Duplicate render, or a transition stuck midway | Count matching elements |

## Pass 3: alignment and spacing

| Looks like | Usual cause | Confirm |
|---|---|---|
| Left edges that differ by a few pixels | Mixed padding values, icon box against text edge | Read the left coordinates |
| Uneven gaps between items in one list or grid | Margins on some children, wrapping with different gaps | Read gaps between consecutive rectangles |
| Buttons at different heights across cards in a row | Cards laid out independently | Compare bottom coordinates |
| Icon sitting above or below the text line | Baseline against center alignment | Compare vertical centers |
| A lone item stretched across a full row | Auto-fit grid with one item in the last row | Compare widths in the last row |
| Inside padding looks smaller than the gap between cards | Grouping rule reversed | Compare padding and gap values |

## Pass 4: text

| Looks like | Usual cause | Confirm |
|---|---|---|
| A heading with one word on the last line | No balancing, unlucky width | Line count and last line width |
| Text breaking one word per line | Container too narrow, large font at small width | Container width against font size |
| Lines running the full width of a wide screen | No maximum measure | Characters per line above about 80 |
| Text cut with an ellipsis that removes the meaning | Truncation on essential content | Full text not reachable |
| Text spilling out of a button or tag | Fixed width or height with longer content | Scroll size above client size |
| Mixed sizes or weights that look accidental | Off-scale values | Count distinct computed font sizes |
| Fallback font showing | Web font failed or was never loaded | Computed family against the rendered one. Check failed requests. |
| Faux bold or slanted italic | Weight or style not loaded | Loaded font faces |

## Pass 5: hierarchy and composition

Ask of the whole view:

- What is seen first? Is that the most important thing?
- Is there one clear primary action?
- Do related things read as groups?
- Is there a large empty area that looks accidental, or a crammed one?
- Does every section look the same, so nothing stands out?

These are judgments. Report them as observations with a reason, not as measured defects.

## Pass 6: consistency

- The same component differing between places: button heights, corner radii, icon sizes, input styles.
- Spacing rhythm changing between sections without reason.
- More than one style of icon, shadow or border.
- Capitalization or terminology differing between similar labels.

Confirm by reading the computed values of the two instances.

## Pass 7: color and contrast

| Looks like | Confirm |
|---|---|
| Pale gray text | Contrast ratio from computed colors |
| Text over a photo or gradient | Measure against the lightest and darkest regions behind the text |
| Disabled-looking element that is actually active | Compare with the real disabled style |
| State shown only by color | Remove color mentally. Is the state still visible? |
| Dark theme with a bright white block or invisible logo | Look for literal colors and images without a dark variant |
| Focus ring invisible on some backgrounds | Tab through and capture each focused element |

## Pass 8: images and media

- Stretched or squashed: rendered aspect ratio differs from the file's natural ratio without `object-fit`.
- Blurry: natural size smaller than rendered size times the device pixel ratio.
- Subject cropped out: `object-fit: cover` with a poor focal point.
- Broken image icon or empty box: failed request.
- Layout jump while loading: no reserved dimensions.

## Pass 9: states

For each interactive element sampled:

- Hover and pressed states exist and differ from default.
- Focus is clearly visible.
- Selected or current items are marked.
- Disabled looks unavailable.
- Errors appear next to the fields they describe, in text.
- Loading and empty states are designed, not blank.

## Width-specific watch list

- **320 to 375.** Overflow, wrapping headings, crowded navigation, touch target sizes, side-by-side items that should stack.
- **Just below a breakpoint.** Multi-column layouts squeezed to their narrowest. The most likely place for overlap.
- **768 to 1024.** Awkward in-between: navigation neither mobile nor desktop, two-column layouts with one stranded item.
- **1440 and wider.** Over-long lines, content stuck to the left with a void on the right, images stretched beyond their resolution.

## What a screenshot cannot show

Keyboard order, accessible names, hover-only content, motion quality, scroll behavior and performance. Use interaction, the accessibility tree and traces for those. Say they were not covered if they were not.
