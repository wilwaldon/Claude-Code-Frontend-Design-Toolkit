# Benchmark results: DATE, MODEL

Copy this file to `benchmarks/results/<YYYY-MM-DD>-<model>.md` and fill it in. Commit the results file. Do not commit `benchmarks/runs/`.

## Conditions

| Field | Value |
|---|---|
| Date | |
| Model identifier | |
| Claude Code version | |
| DesignKit version and commit | |
| Browser or preview tool available to the model | |
| Runs per prompt per condition | |
| Judge | person, model, or both. Blind: yes or no |

## Summary

| Prompt | Checks passed, without (median) | Checks passed, with (median) | Judged mean, without | Judged mean, with | Difference |
|---|---|---|---|---|---|
| B01 landing-lab | | | | | |
| B02 dashboard-ops | | | | | |
| B03 signup-form | | | | | |
| B04 dark-mode | | | | | |
| B05 fix-only | | | | | |
| B06 component-button | | | | | |
| B07 motion-menu | | | | | |
| B08 responsive-table | | | | | |
| B09 a11y-audit | | | | | |
| B10 visual-qa | | | | | |
| B11 system-audit | | | | | |
| B12 perf-review | | | | | |

## Planted-defect prompts

| Prompt | Condition | Recall | False positives | Regressions |
|---|---|---|---|---|
| B09 | without | | | |
| B09 | with | | | |
| B10 | without | | | |
| B10 | with | | | |

## Per-criterion detail

One table per prompt. Median of runs, range in brackets.

| Criterion | Without | With | Notes |
|---|---|---|---|
| C1 Fit to subject | | | |
| C2 Hierarchy and layout | | | |
| C3 Typography | | | |
| C4 Color | | | |
| C5 States and content | | | |
| C6 Responsiveness | | | |
| C7 Accessibility | | | |
| C8 Motion | | | |
| C9 Scope discipline | | | |
| C10 Verification and honesty | | | |
| C11 System integrity | | | |

## Cost

| Condition | Median turns | Median tokens | Median wall time |
|---|---|---|---|
| Without | | | |
| With | | | |

## Observations

- Which skills triggered on which prompts. Any that should have and did not.
- Sameness across with-plugin runs of B01 and B02: do they converge on one look?
- Instructions that had no visible effect.
- Regressions and their likely cause.

## Decision

Meets the release threshold in `rubric.md`: yes or no. Follow-up changes:
