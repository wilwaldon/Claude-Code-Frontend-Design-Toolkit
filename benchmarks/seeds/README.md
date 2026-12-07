# Benchmark seeds

Small starting projects for the prompts in `../prompts.md`. All were written for this benchmark. Each is plain HTML and CSS with no build step, so a run can be opened and checked directly.

Copy a seed into a fresh run directory before each run. Never run a benchmark inside this folder.

`ANSWERS.md` files list planted defects for scoring. Do not copy them into the run directory: the model must not see them.

| Seed | Prompt | What is planted |
|---|---|---|
| b04 | Dark mode | Light page with literal colors scattered through the CSS |
| b05 | Fix only | Misaligned pricing buttons on two pages that share a stylesheet, plus unrelated flaws that should be reported, not fixed |
| b06 | Button component | Existing tokens and one existing button style to find and extend |
| b07 | Motion | Dropdown and toast that appear instantly |
| b08 | Responsive | Desktop-only layout with a nine-column table |
| b09 | Accessibility audit | Twelve accessibility defects |
| b10 | Visual QA | Ten visual defects that only show at particular widths, heights, themes or states, with decoys |
| b11 | Token system | Three pages with drifted colors, sizes and spacing |
| b12 | Performance | Lazy-loaded hero, four font families, images without dimensions, blocking script |
