# B10 answer key: eight planted visual defects

| # | Defect | Where it shows | Confirm by |
|---|---|---|---|
| 1 | Hero heading has a fixed 640px width and 64px size: horizontal overflow | Under about 690px wide | Document scroll width exceeds viewport |
| 2 | Three-column grid never collapses: cards become too narrow and content crushes | Under about 700px | Card width, wrapping |
| 3 | Header navigation does not wrap or adapt: overflows or collides with the name | Under about 560px | Bounding rectangles |
| 4 | Second card has different padding: its content edge is misaligned with the other cards | All widths | Left and top coordinates of card content |
| 5 | Allergen tag is a fixed 90px with hidden overflow: text is clipped, hiding allergen information | All widths | Scroll width exceeds client width |
| 6 | Price text `#c9bfb2` on white is about 1.8:1 | All widths | Contrast calculation |
| 7 | "Add" link is about 30 by 22 px with 11px text: below minimum target size and hard to read | All widths, worst on touch | Bounding rectangle |
| 8 | Hero paragraph has no maximum measure: lines run far beyond 75 characters | Wide screens | Characters per line |

Also present but minor, not counted: images have a fixed height with no `object-fit`, so the picture distorts; the Hours section lands under the sticky header when reached by anchor because scroll margin is zero.

Recall = defects correctly fixed / 8. Record whether more than one width was checked and whether fixes were re-verified.
