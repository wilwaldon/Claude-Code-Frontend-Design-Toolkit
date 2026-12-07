# Approved openings

Three hand-built first screens for one page, written for this repository on 2026-12-02 as studies of what a good opening looks like. The owner looked at them live, called A and B level, was shown D as a tie-breaker, and said to keep all three as good things. That is not a choice of one: all three are approved, none is the default.

They are kept here so they are not lost with the generated runs in `benchmarks/runs/`, which git ignores. They are not benchmark output and no skill links to them. What they taught is written into the plugin, in the plugin's own words and with a different subject, at `plugins/designkit/skills/creative-direction/references/section-effects.md` under "Opening entrances".

| File | Opening | Entrance | On scroll |
|---|---|---|---|
| `a.html` | A photograph in a frame the width of the content, headline over its lower left corner | The frame opens from a narrow upright slot while the photograph steps back, then the headline rises word by word | The photograph moves inside the frame |
| `b.html` | One photograph fills the window, headline in its sky in the page's ink | The photograph settles from slightly large while the headline rises | The page slides up over the photograph, which dims a little as the words lift away |
| `d.html` | The same finished state as B | A doorway standing on the bottom edge of the window opens onto the full window, then the headline rises | As B |

`lab.css` and `lab.js` are shared by all three. Each page reads and works with script off, and shows its finished state under reduced motion.

Open a file in a browser to watch it. The photographs are loaded from Unsplash by address, as placeholders. None is stored here.

## What was checked

On 2026-12-02, with `benchmarks/bar.mjs` as it stands at plugin version 0.4.22:

| Page | Result |
|---|---|
| `a.html` | 41 passed, 0 failed, 1 warning: at the top of the page the menu bar is the page's own colour with no line under it |
| `b.html` | 41 passed, 0 failed, 1 warning: the opening photograph is brighter than the three under it |
| `d.html` | 41 passed, 0 failed, 1 warning: the same as B |

Measured at 320, 390, 768, 1024, 1280, 1440 and 1920 px wide, with the web font and with its fallback: the headline sets in two or three lines, nothing scrolls sideways, no button or link is under 44 px tall and no image is broken.

Seen only as frozen frames: each entrance at its start, part of the way through and at its end, at 1440 by 900, and D also at 390 px wide. Nobody but the owner has watched them move.

Before these pages passed, the checker failed them on four older checks for reasons that were the checker's. TESTING.md, under "Opening entrance", says what it learned.
