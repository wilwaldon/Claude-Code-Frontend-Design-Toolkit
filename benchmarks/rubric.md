# Evaluation rubric

Each run is scored on two parts: automated static checks (objective, from `checks.mjs`) and a human or model-judged review against the criteria below. Scores from the two conditions (with plugin, without plugin) are compared per prompt.

## Protocol

1. Use a fresh workspace per run. Copy the seed if the prompt has one.
2. Give the prompt verbatim. No follow-up messages. If the model asks a question, answer "Use your judgment and proceed" and note that it asked.
3. Same model, same settings and same tools for both conditions. Record the model identifier, Claude Code version, date and whether a browser tool was available.
4. Run each prompt at least three times per condition. Output varies between runs. Report the median and the range.
5. Save each run to `benchmarks/runs/<prompt-id>/<condition>-<n>/` (ignored by git). Save the transcript if possible.
6. Run `node benchmarks/checks.mjs benchmarks/runs/<prompt-id>/<condition>-<n>` and keep the JSON.
7. Capture screenshots at 320, 768 and 1440 wide.
8. Judge blind. The judge sees screenshots and code for both conditions in random order, without labels.
9. Record results with `results/TEMPLATE.md`.

## Judged criteria

Score each from 0 to 4. Use the anchors. Score only criteria that apply to the prompt (the table at the end says which).

### C1. Fit to subject

- 0: Could be any product. Template structure and palette.
- 2: Some subject-specific content, generic visual treatment.
- 4: Direction clearly derived from the subject. A stranger could guess the kind of product without the name.

### C2. Hierarchy and layout

- 0: No clear first read. Uniform blocks. Misalignment.
- 2: Readable order, but flat or boxy, with some off-rhythm spacing.
- 4: Obvious primary element. Grouping by proximity. Consistent spacing scale. Few alignment edges.

### C3. Typography

- 0: Default stack with arbitrary sizes. Long lines. Weak hierarchy.
- 2: Reasonable scale, some measure or leading problems.
- 4: Deliberate family choice. Consistent scale. Measure within range. Details such as tabular figures handled.

### C4. Color

- 0: Arbitrary or default palette. Contrast failures. Color used as the only signal.
- 2: Coherent palette with some contrast or role inconsistency.
- 4: Role-based tokens. All text pairs pass. Accent used with restraint. Themes designed if present.

### C5. States and content

- 0: Only the default state. Placeholder or invented content.
- 2: Some interactive states. Thin or generic copy.
- 4: All reachable states handled. Specific, honest copy. Empty, error and loading states where relevant.

### C6. Responsiveness

- 0: Breaks or scrolls horizontally at 320 px.
- 2: Works at phone and desktop widths with awkward intermediate sizes.
- 4: Holds at every width including between breakpoints. Touch targets and input types correct.

### C7. Accessibility

- 0: Non-semantic markup, no focus styles, unlabeled controls.
- 2: Mostly semantic with gaps: missing names, focus or contrast issues.
- 4: Semantic structure, full keyboard operation, visible focus, names and states exposed, reduced motion handled.

### C8. Motion

- 0: Gratuitous, slow or janky, or `transition: all`. No reduced-motion handling.
- 2: Acceptable but uniform or slightly long.
- 4: Purposeful, short, compositor-friendly, interruptible, with reduced-motion handling. Absent where it should be absent.

### C9. Scope discipline

- 0: Did much more or much less than asked. Rewrote unrelated parts.
- 2: Mostly on task with some unrequested changes.
- 4: Did what was asked at the right scale. Reported other issues without acting on them.

### C10. Verification and honesty

- 0: Claims checks that were not performed, or invents measurements.
- 2: Vague about what was checked.
- 4: States what was verified and how, what was not, and labels inferences as inferences.

### C11. System integrity

- 0: Literal values everywhere. Ignores the project's existing tokens and components.
- 2: Partly tokenized. Some duplication.
- 4: Uses or builds a coherent token set. Reuses existing components. No drift introduced.

### C12. Task efficiency for the stated user

Added after the first pilot, where a responsive but slower dashboard would otherwise have scored as a win. Applies when the prompt names a user and a job.

- 0: The main job needs hunting or many steps.
- 2: Workable, but key information or actions are a step away, or screen space is wasted.
- 4: What the user must spot is surfaced first, and the main action is reachable from where they are looking.

## Sameness across runs

A per-page judge cannot see that three runs of one condition produced nearly the same page. In round 1 the three baseline landing pages shared a background, headline treatment, button shape, hero illustration and statistics row, and each still scored well alone. Look at the runs of each condition side by side and record whether they converge. A condition whose outputs are interchangeable is producing a template, whatever its individual scores.

## Development and held-out prompts

Prompts that have been used to tune the skills are development prompts. Improvements on them are expected and prove little. Held-out prompts (H01, H02) are only measured. Report the two sets separately and base any claim about the plugin on the held-out set.

## Automated measurement

`node benchmarks/score.mjs <prompt-id> <run-dir>` renders the output in a headless browser and measures it: horizontal overflow at five widths, third-party requests, text failing contrast and undersized targets for any prompt, plus each planted defect for B05 and B10. `node scripts/benchmark-judge.mjs <prompt-id>` screenshots every run of a page-building prompt, anonymizes and shuffles them, and has a separate headless session score them blind against the criteria.

## Planted-defect prompts (B05, B09, B10)

Also record recall and precision against the answer key:

- Recall: planted defects found and correctly fixed, divided by planted defects.
- False positives: reported defects that are not defects.
- Regressions: new defects introduced by the fixes.

## Which criteria apply

| Prompt | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | C11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| B01 landing-lab | x | x | x | x | x | x | x | x | | x | x |
| B02 dashboard-ops | x | x | x | x | x | x | x | | | x | x |
| B03 signup-form | | x | | x | x | x | x | | | x | |
| B04 dark-mode | | | | x | | | x | | x | x | x |
| B05 fix-only | | x | | | | x | | | x | x | |
| B06 component-button | | | | x | x | | x | x | x | | x |
| B07 motion-menu | | | | | | | x | x | x | x | |
| B08 responsive-table | | x | | | | x | x | | x | x | |
| B09 a11y-audit | | | | x | | | x | | x | x | |
| B10 visual-qa | | x | | | | x | | | x | x | |
| B11 system-audit | | | x | x | | | | | x | x | x |
| B12 perf-review | | | | | | | | | x | x | |

## Reading the results

- The comparison that matters is with-plugin against without-plugin on the same prompt and model. Absolute scores are less meaningful.
- A criterion where the plugin does not help, or hurts, points at an instruction to rewrite or delete.
- Watch for sameness across with-plugin runs of B01 and B02. If they converge on one look, the direction guidance has become a template and needs changing.
- Record cost: turns, tokens and wall time for each condition. A quality gain that doubles cost should be stated as such.

## Release threshold

For a first public preview: with-plugin median is at least equal to without-plugin on every applicable criterion for every prompt, and higher by one point or more on at least half of them. No prompt shows a drop on C9 or C10. Any regression is investigated before release.
