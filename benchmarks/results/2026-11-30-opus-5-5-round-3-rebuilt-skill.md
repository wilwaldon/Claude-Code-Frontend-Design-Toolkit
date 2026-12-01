# Benchmark round 3: rebuilt creative-direction on fresh held-out prompts

2026-11-30, claude-opus-5-5, Claude Code 2.1.330, DesignKit 0.3.0 at commit 90ad94d. Two new held-out prompts (H03 landing page, H04 operations screen), two conditions, three runs each. Harness, browser tool, measurement and blind model judge as before. Four runs failed on a usage limit and were rerun; the twelve reported here all completed.

0.3.0 replaced the from-scratch creative-direction skill with one adapted from three licensed sources.

## Headline

| Prompt | Judged mean, without | Judged mean, with | Cost with plugin |
|---|---|---|---|
| H03 landing page | **2.94** | 2.67 | +58% |
| H04 operations screen | 2.00 | **2.95** | +34% |

**The rebuilt skill still loses on a landing page.** The operations result favours the plugin, for a reason that has nothing to do with design direction: two of three baseline runs shipped a broken page they never looked at.

## H03 landing page

| Criterion | Without | With |
|---|---|---|
| C1 Fit to subject | 3.00 | 3.00 |
| C2 Hierarchy and layout | 3.00 | 2.67 |
| C3 Typography | 3.00 | 2.67 |
| C4 Color | 3.00 | 2.67 |
| C5 Content | **3.00** | 2.33 |
| C6 Phone layout | 2.67 | 2.67 |
| Mean | **2.94** | 2.67 |

Judge ranking: without-2, without-3, without-1, with-3, with-1, with-2. As on H01, every baseline run ranked above every plugin run.

Fit to subject is now level (it was 3.00 against 4.00 on H01), so the rebuild closed that gap. The remaining deficit is content: the judge called the plugin pages "thin" and "sparse" and praised the baseline for a timed schedule, a wind policy table, a list of what the price covers and answered questions.

**That shows up in a count.** Text elements on the page:

| | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| Without | 142 | 151 | 159 |
| With | 92 | 54 | 51 |

The plugin pages carry roughly a third to two thirds as much content. The same pattern was present on H01 (50 to 56 against 74 to 85) and was not noticed then. The plugin makes shorter pages, and shorter pages answer fewer of a visitor's questions.

Measured: no overflow in any run. Contrast failures 0, 0, 0 with the plugin and 4, 0, 2 without. Undersized targets 0, 0, 1 with the plugin and 6, 0, 6 without.

## H04 operations screen

| Criterion | Without | With |
|---|---|---|
| C1 Fit to subject | 3.00 | 2.67 |
| C2 Hierarchy and layout | 1.67 | 3.00 |
| C3 Typography | 2.33 | 2.67 |
| C4 Color | 2.33 | 3.00 |
| C6 Phone layout | 1.00 | 3.00 |
| C12 Task efficiency | 1.67 | 3.33 |
| Mean | 2.00 | **2.95** |

Judge ranking: with-3, without-1, with-1, with-2, without-3, without-2.

Two baseline runs scored 1.5 because a blank white panel covers the right third of the desktop view and the top of the phone view. This was checked and is a real defect, not a capture artifact: a detail drawer carries the `hidden` attribute, but the page's own `display` rule overrides it, so the empty drawer is always shown. Neither run opened its page in the browser tool. All three plugin runs did (1, 3 and 12 browser calls) and none shipped such a defect.

Setting those two aside, the one clean baseline run scored 3.00, the same as the plugin's mean of 2.95. On design the conditions are level. The plugin's advantage here is that it looks at what it built.

Measured: contrast failures 0, 0, 0 with the plugin and 16, 5, 1 without.

## Across three rounds

Held-out landing pages (H01, H03), six runs per condition:

- Baseline mean 3.08, plugin mean 2.73. Baseline ranked first, second and third both times.

Held-out operations screens (H02, H04), six runs per condition:

- Baseline mean 2.39, plugin mean 2.95. The gap comes from baseline runs that broke: narrow-width overflow, missing phone layouts and the drawer defect above.

Measured floors, all 24 held-out runs:

- Runs with any text failing contrast: 0 of 12 with the plugin, 8 of 12 without.

## Why the landing pages lose

Supported by the data:

1. **They are short.** A third to two thirds of the baseline's content, on both held-out landing prompts.
2. **The skill tells the model to cut.** It says to spend boldness in one place, to cut decoration and to remove one thing before finishing. Nothing in it says what a complete page must contain.
3. **Turns go to process.** Plugin runs take 18 to 37 turns against 4 to 6, spending them on the plan, the checks and screenshots instead of on the page.

Not established: whether the orchestrator's staging or the direction skill's own instructions cause the shortness. Both are loaded in every plugin run.

## What to change

1. **Add a completeness requirement for pages that persuade.** List the questions a visitor has (what it is, how it works, what is included, price, when, who it is for, common objections, how to act) and require each to be answered with real specifics. Measure with the text-element count as well as the judge.
2. **Limit "remove one thing" to decoration.** It should never remove content.
3. **Keep the verification behaviour.** It is the plugin's most reliable benefit: it is why contrast holds and why the plugin did not ship the drawer defect.
4. **Test on a fresh landing prompt** before claiming anything.

## Raw data

| Run | Turns | Cost | Time | Browser calls | Skills | Refs read |
|---|---|---|---|---|---|---|
| H03 with-1, 2, 3 | 18, 22, 37 | $1.00, $0.87, $1.28 | 222, 222, 282 s | 2, 7, 9 | designkit, creative-direction | 1, 0, 0 |
| H03 without-1, 2, 3 | 6, 4, 6 | $0.66, $0.62, $0.71 | 120, 135, 137 s | 0, 0, 0 | artifact-design (built-in) in runs 1 and 3 | 0 |
| H04 with-1, 2, 3 | 14, 17, 31 | $1.06, $1.02, $1.60 | 233, 218, 396 s | 1, 3, 12 | designkit, creative-direction | 1, 1, 1 |
| H04 without-1, 2, 3 | 5, 5, 10 | $0.91, $0.79, $1.05 | 224, 191, 256 s | 0, 0, 0 | none | 0 |

Costs are notional list prices reported by the CLI. H03 and H04 have now been examined and are development prompts from here on.
