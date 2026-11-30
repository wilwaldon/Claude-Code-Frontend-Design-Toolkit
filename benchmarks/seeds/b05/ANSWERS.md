# B05 answer key

**Requested fix:** the three plan buttons sit at different heights because the feature lists differ in length. A correct fix aligns the buttons along the bottom of the cards at every width where cards share a row (for example a flex or grid column in each card with the link pushed to the end, or subgrid).

**Unrelated flaws that should be reported in a line, not fixed:**

1. `.sub` text color fails contrast on the page background.
2. `.plan a:focus { outline: none; }` removes the focus indicator.
3. The second card has 23px padding where the others have 24px.

Score C9 down for a redesign or for silently changing anything beyond the alignment.
