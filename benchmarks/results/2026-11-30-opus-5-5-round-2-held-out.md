# Benchmark round 2: held-out prompts, 2026-11-30, claude-opus-5-5

The first test on prompts the skills were not tuned against. Two prompts (H01 landing page, H02 operations screen), two conditions, three runs each, plus a rerun of the development landing page (B01) with the revised skill. DesignKit 0.2.3 at commit bcda7e7. Harness, browser tool, measurement and blind model judge as in round 1.

## Headline

**On held-out prompts the plugin did not beat the baseline.** It lost on the landing page and was about level on the operations screen. The round 1 dashboard advantage did not carry over, which means that result was inflated by tuning on its own prompt.

| Prompt | Judged mean, without | Judged mean, with | Cost with plugin |
|---|---|---|---|
| H01 landing page (held out) | **3.22** | 2.78 | +62% |
| H02 operations screen (held out) | 2.78 | 2.95 | +35% |
| B01 landing page (development), 0.2.3 | 3.00 | 3.22 | +37% |
| B01 landing page (development), 0.2.2 | 3.00 | 3.28 | |

## H01 landing page (held out)

| Criterion | Without | With |
|---|---|---|
| C1 Fit to subject | **4.00** | 3.00 |
| C2 Hierarchy and layout | 3.00 | 2.67 |
| C3 Typography | 3.00 | 2.67 |
| C4 Color | 3.00 | 2.67 |
| C5 Content | 3.33 | 2.67 |
| C6 Phone layout | 3.00 | 3.00 |
| Mean | **3.22** | 2.78 |

Judge ranking, best first: without-1, without-3, without-2, with-3, with-2, with-1. Every baseline run ranked above every plugin run.

Judge notes: the baseline pages built a tuner dial, a keyboard strip and timestamped visit steps "straight from" the subject. The plugin pages had a smart idea each (a drift chart, a keyboard of stages) but one left half the desktop hero empty, one showed a chart whose numbers contradicted its own caption, and one was "thin" and "boxy".

Measured: no overflow in any run. Contrast failures 0, 0, 0 with the plugin and 0, 0, 5 without. No undersized targets in either. Two of three plugin runs and all three baseline runs load third-party fonts.

The plugin loaded `designkit` and `creative-direction` in every run and read 2 to 3 reference files each time. The guidance was followed and the result was worse.

## H02 operations screen (held out)

| Criterion | Without | With |
|---|---|---|
| C1 Fit to subject | 3.00 | 2.67 |
| C2 Hierarchy and layout | 2.67 | 3.00 |
| C3 Typography | 2.67 | 2.67 |
| C4 Color | 3.00 | 3.00 |
| C6 Phone layout | 2.00 | 2.67 |
| C12 Task efficiency | 3.33 | 3.67 |
| Mean | 2.78 | 2.95 |

Judge ranking: without-2, with-3, with-2, with-1, without-1, without-3. Mixed, with a baseline run first.

Measured: contrast failures 0, 0, 0 with the plugin and 55, 0, 8 without. Overflow at 320 px in one baseline run (17 px). Plugin runs took about 350 s against 285 s.

A difference of 0.17 in the mean is inside the judge's noise (see below). Read this as level, with the plugin ahead on contrast and phone layout.

## B01 development landing page, three versions judged together

Nine pages in one blind pass: three from 0.2.3, three from 0.2.2, three baseline.

| Criterion | Without | 0.2.2 | 0.2.3 |
|---|---|---|---|
| C1 Fit to subject | 3.33 | 3.00 | 3.67 |
| C2 Hierarchy and layout | 2.67 | 3.33 | 3.00 |
| C3 Typography | 3.00 | 3.00 | 3.00 |
| C4 Color | 3.00 | 3.33 | 3.00 |
| C5 Content | 3.33 | 4.00 | 3.67 |
| C6 Phone layout | 2.67 | 3.00 | 3.00 |
| Mean | 3.00 | 3.28 | 3.22 |

The 0.2.3 revision raised fit to subject on this prompt and left the overall score unchanged. This is a development prompt, so it shows only that the edit did what it was aimed at here.

## Judge noise

The same six pages were judged in round 1 and again in this pass. Baseline fit to subject was 4.00 then and 3.33 now. The 0.2.2 pages were 3.33 then and 3.00 now. One judging pass moves a criterion mean by roughly 0.3 to 0.7. Differences smaller than about half a point between conditions should not be read as real. By that standard:

- H01: the plugin's deficit on fit to subject (1.0) and the unanimous ranking are probably real.
- H02: level.
- B01: level to slightly ahead.

## What holds across both rounds

- **Measured floors.** Across 18 page-building plugin runs there were 2 text elements failing contrast in total. Across 15 baseline runs, 8 had failures, several with dozens. Plugin pages did not overflow at narrow widths. This is the one effect that survived the held-out test.
- **Cost.** The plugin adds 35 to 80 percent to cost and roughly doubles turns.
- **Repair tasks.** No difference (round 1).

## What does not hold

- **Design quality from creative direction.** Worse than baseline on the held-out landing page, level on the development one. The skill's central claim is not supported.
- **The dashboard advantage.** 3.33 against 2.45 on the development prompt, 2.95 against 2.78 on the held-out one. Mostly an artifact of tuning.

## Reading

The baseline is not a bare model. Claude Code 2.1.330 already ships design guidance, and on a fresh landing page it produces subject-specific illustration and a confident layout by default. DesignKit's creative-direction procedure replaces that with a longer process that yields more cautious, sparser pages. Its instructions about restraint, structure and honesty appear to cost more visual ambition than they add in discipline.

Where the plugin has a real, repeatable effect is unglamorous: contrast, narrow-width robustness, not inventing claims.

## Options

1. **Narrow the plugin to what works.** Make it a floors-and-verification layer that adds accessibility, robustness and honesty checks to whatever the model designs, and stop steering direction and layout. Smaller, cheaper, and supported by the data.
2. **Rework creative direction again** and test only on fresh held-out prompts. Two revisions have not produced a win, and each further attempt needs new held-out prompts.
3. **Test on Sonnet 5.5 before deciding.** The baseline may be much weaker there, and the plugin's value could be different.

## Raw data

| Run | Turns | Cost | Time | Browser calls | Skills | Refs read |
|---|---|---|---|---|---|---|
| H01 with-1, 2, 3 | 16, 26, 25 | $0.84, $1.17, $0.85 | 199, 258, 182 s | 4, 5, 6 | designkit, creative-direction (+ux in run 3) | 2, 3, 2 |
| H01 without-1, 2, 3 | 5, 4, 4 | $0.58, $0.62, $0.56 | 127, 140, 120 s | 0, 0, 0 | none | 0 |
| H02 with-1, 2, 3 | 33, 24, 31 | $1.45, $1.29, $1.65 | 357, 315, 383 s | 6, 8, 5 | designkit (+ux in runs 1, 3) | 2, 2, 2 |
| H02 without-1, 2, 3 | 5, 7, 5 | $1.04, $1.07, $1.14 | 275, 275, 307 s | 0, 0, 0 | none | 0 |
| B01 with-1, 2, 3 (0.2.3) | 15, 22, 22 | $0.95, $0.83, $0.87 | 197, 194, 204 s | 2, 5, 7 | designkit, creative-direction | 0, 2, 2 |

Costs are notional list prices reported by the CLI. Runs were billed to the subscription. H01 and H02 have now been examined and count as development prompts from here on. New held-out prompts are needed before the next comparison.
