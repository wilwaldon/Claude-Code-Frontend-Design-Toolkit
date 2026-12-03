# Testing

Four layers. The first three are automated and quick. The fourth is the benchmark, which needs model runs and a person.

| Layer | Question it answers | Command | Runs in CI |
|---|---|---|---|
| 1. Structural validation | Is the plugin well-formed, portable, self-contained and free of forbidden content? | `node scripts/validate.mjs` | Yes |
| 2. Official validation and install | Does Claude Code accept and install it? | `claude plugin validate`, `bash scripts/test-install.sh` | No (needs the CLI) |
| 3. Originality | Does any prose match an upstream source? | `node scripts/research/check-originality.mjs` | No (needs the research clones) |
| 4. Benchmark | Does the plugin make frontend output better? | See "Benchmark" | No (model calls) |

## 1. Structural validation

`node scripts/validate.mjs` exits 0 on success and 1 on any error. `--json` gives machine-readable output.

What it enforces:

**Manifests**
- `marketplace.json`: name, `owner.name`, plugin entries with an existing `./` source, no `version` in entries.
- `plugin.json`: kebab-case name that matches the directory, no reserved prefix, only allow-listed keys, semver version, description, author, repository, MIT licence, listed in the marketplace.
- Nothing but `plugin.json` inside `.claude-plugin/`.

**Distribution**
- Only `.md` files, `plugin.json` and `LICENSE` in the plugin. No hooks, agents, commands, `bin`, MCP or LSP configuration.
- No symlinks. Each file under 256 KiB. At most 512 files.
- Plugin README of at least 40 words. Plugin `LICENSE` identical to the root `LICENSE`.

**Skills**
- Exactly the thirteen expected skills.
- Frontmatter: only `name`, `description`, `license`, single-line values. `name` equals the directory, lowercase kebab-case, at most 64 characters, without "claude" or "anthropic".
- Description between 80 and 1,024 characters, no angle brackets, states when to use the skill, unique.
- SKILL.md body at most 150 lines with a top-level heading.
- References are markdown, one level deep in `references/`, at most 250 lines, no frontmatter, each linked from SKILL.md.
- Links resolve and stay inside the skill directory. No Claude Code path variables.
- The "Project context" section matches `shared/project-context.md`.

**Content safety**
- No URLs in skills. No install or download instructions.
- No HTML comments, invisible or bidirectional control characters, or long encoded blobs.

**Repository**
- Required documents exist.
- No upstream or dependency content is tracked.
- Root `README.md` is identical to `origin/main`.

CI runs this on every push and pull request (`.github/workflows/validate.yml`), together with the shared-section sync check and a self-test of the benchmark checker against the seeds.

## 2. Official validation and install test

```text
claude plugin validate .
claude plugin validate ./plugins/designkit
bash scripts/test-install.sh
```

The install test sets `CLAUDE_CONFIG_DIR` to a throwaway directory, adds this repository as a local marketplace, installs `designkit@frontend-toolkit`, confirms the install record and that all thirteen skills are in the installed copy, then removes the sandbox. It makes no model calls and does not touch your real configuration.

Recorded results:

| Date | Claude Code | Platform | `validate` | Install test |
|---|---|---|---|---|
| 2026-11-30 | 2.1.7 | Windows 11, Git Bash | Pass (marketplace and plugin) | Pass, 13 skills installed |

Note: 2.1.7 is the version found on PATH on the development machine and is older than current releases. It lacks `claude plugin list` (the script falls back to the install record) and rejects the `displayName` manifest key, which is why that key is not used. Re-run on a current version before release and add a row.

### Manual checks not yet automated

Record each with date, version and result in the table above or in a results file.

| Check | How | State |
|---|---|---|
| Skills load in a Claude Code session | `claude --plugin-dir ./plugins/designkit`, confirm 13 skills are listed and `/designkit:designkit` runs | Not yet recorded |
| Natural-language triggering | For each skill, three prompts that should trigger it and three that should not. Note which skill loads. | Not started |
| Claude desktop app, plugin install | Customize, Plugins, Add, add the marketplace or upload a zip of `plugins/designkit` | Not started |
| Single skill upload | Zip one skill directory, upload as a skill in the desktop app or claude.ai, confirm it loads and its reference links work | Not started |
| Cowork | Install and run one prompt | Not started |
| Context cost | `claude plugin details designkit` on a current CLI, record the token cost of descriptions | Not started |

## 3. Originality

```text
bash scripts/research/clone-upstreams.sh
node scripts/research/check-originality.mjs
```

The check indexes every nine-word prose sequence in the plugin and scans every text file in the research clones for the same sequence. Fenced code, inline code and sequences that are mostly numbers are excluded. The gate is zero overlapping file pairs. Options: `--n <words>` to change the sequence length, `--max <count>` to allow a number of overlaps (use only with a documented attribution).

Recorded results:

| Date | Upstream commits | Plugin sequences | Upstream files scanned | Overlaps |
|---|---|---|---|---|
| 2026-11-30 | `research/upstreams.tsv` at this commit | about 23,300 | 18,506 | 0 |

Three short coincidental matches were found on the first run (generic phrases about keyboard access, a WCAG criterion summary and browser fallbacks) and reworded.

Limits: this catches copying and near-copying. It cannot detect paraphrase or similarity of structure. Authors follow the writing rule in AGENTS.md, and a person reads each skill before release.

## 4. Benchmark

Location: `benchmarks/`.

| File | Purpose |
|---|---|
| `prompts.md` | Twelve tasks with the skills each should exercise and the failure to watch for |
| `seeds/` | Starting projects, several with planted defects and answer keys |
| `rubric.md` | Protocol, eleven judged criteria with anchors, planted-defect scoring, release threshold |
| `checks.mjs` | Static checks on generated output: about thirty objective signals |
| `results/TEMPLATE.md` | Record format for a run |
| `score.mjs` | Renders run output headlessly and measures it: overflow, contrast, targets, third-party requests, and each planted defect for B05 and B10 |
| `profile.mjs` | Design profile of a rendered page: density, type, borders, picture share, spacing. The same numbers are taken from the reference sites |
| `bar.mjs` | One pass or fail line per target in QUALITY_BAR.md for a rendered page, plus which skills and reference files the build opened |
| `tools/browser-mcp.mjs` | Local screenshot and measurement tool given to both conditions during runs. Not part of the plugin. |

### Running it

For each prompt, for each condition (with plugin, without plugin), at least three times:

```text
mkdir -p benchmarks/runs/B01/with-1
cd benchmarks/runs/B01/with-1
claude --plugin-dir ../../../../plugins/designkit
```

For seeded prompts, copy the seed in first and leave out `ANSWERS.md`. For the without-plugin condition, start `claude` with no `--plugin-dir` and with DesignKit not installed. Give the prompt verbatim. Then:

```text
node benchmarks/checks.mjs benchmarks/runs/B01/with-1 --json > benchmarks/runs/B01/with-1.checks.json
```

Capture screenshots at 320, 768 and 1440 wide, judge blind against `rubric.md`, and record the results from `results/TEMPLATE.md` into `benchmarks/results/<date>-<model>.md`. `benchmarks/runs/` is ignored by git. Results files are committed.

### What the static checks cover

Document basics (language, title, viewport, zoom), structure (single h1, heading order, main landmark), images (alt, dimensions), controls (labels, no click handlers on non-interactive elements, no positive tabindex), focus and motion (focus styles, reduced-motion handling, `transition: all`, layout-property transitions, long durations), tokens and consistency (custom properties, literal colors outside tokens, distinct font sizes and families, off-scale spacing), responsiveness (queries or fluid sizing, wide fixed widths, measure constraint), performance signals (lazy first image, `font-display`, blocking head scripts), and content honesty (lorem ipsum, placeholder links). Informational counts of gradients, radii, shadows, backdrop blur and emoji give context to the judged review and are never failures.

These are regex heuristics over source text. They are not a browser, not an accessibility audit and not a performance measurement. They give a cheap, repeatable signal for comparing two conditions.

Self-test: the checker is run against the seeds in CI. The seeds with planted defects must fail specific checks, which guards against the checker silently passing everything.

### The quality-bar checks

`benchmarks/bar.mjs` renders one built page and reports against the owner's targets in QUALITY_BAR.md. Each check began as something the owner pointed at on a page, so a fault the owner has already named is caught before the owner sees it again. `scripts/benchmark-run.sh` runs it at the end of every type, site and landing brief and writes `<run>.bar.txt` and `<run>.photos.jpg` beside the transcript. Set `BAR=0` to skip it.

```text
node benchmarks/bar.mjs <run-dir> [html-file] [--type marketing|dashboard|news] [--transcript <run>.transcript.jsonl] [--sheet photos.jpg] [--json]
```

What it measures, at 1440 by 900 unless stated:

- **Profile targets.** Eyebrows, share of elements with a border, words per screen, picture share, typeface families, headline weight, words and lines (at 1024, 1440 and 1920), images taller than their limit.
- **Borders.** The share of elements that carry a visible border. Form field outlines are left out of the share, by the owner's decision on 2026-12-02, and lines under table and list rows are counted once per row and reported apart. Also elements outlined on all four sides other than form inputs, and borders or drawn lines 2 px or thicker. Borders and thin lines drawn on `::before` and `::after` are counted, which `profile.mjs` does not do.
- **First screen.** One headline, one line of text, one action and one picture, with nothing else beside them.
- **Section variety, marketing pages only, a warning.** Each section below the opening is given a rough name for how its content is laid out: picture cards in a row, picture beside text, text items in a row, numbered steps, one figure per card, an uneven grid, a sideways row, rows that open, a form, and so on. The check warns when two neighbours share a name, when one name is used more than twice, or when more than two sections set a paragraph beside the heading, and prints the list. The names are ours and coarse: two rows of picture cards with different counts and crops count as the same arrangement.
- **Framed opening.** A photograph that holds the headline and covers four fifths of the opening's width may sit one page margin below the bar; the section padding check leaves its top out. Three more checks learned the framed opening on 2026-12-02, after the first build that used one failed two of them and drew a warning from the third while following the skill. The left edge check compares the frame's edge with the logo, and reports how far inside the frame the headline sits, up to 96 px; a photograph that fills the window is not a frame. The phone strip check passes a picture with page showing at both sides when the strip above it is no wider than that side margin plus 8 px. The corner check gives a square picture the radius of a rounded box that clips it, when the picture fills that box to within 4 px.
- **Pictures and items.** A row of pictures within 160 px of a row of items that holds no pictures, where the two counts differ, such as three photographs over five steps.
- **Photographs' light.** Each photograph is drawn to a 32 px canvas and averaged. One more than 45 of 255 from the set's median brightness, or more than 40 from its median red minus blue, is named in a warning. The measure is rough and the limits are ours: it warned on all five pages it was first run on, and on the page that prompted it it named the darkest photograph, not the one picked out by eye. The side-by-side sheet remains the check.
- **Photographs' sky, a warning.** Added on 2026-12-02 after the check above passed nine photographs of which three were in sun under a blue sky among overcast frames. On the same 32 px canvas, the share of each photograph's top half that is blue: blue 30 or more above red, no lower than green, and not dark. A photograph with a fifth or more counts as showing blue sky. The check warns when some photographs show it and they are fewer than half the set. When most show it the set is taken to be a sunny one, and the frames without it may be interiors, so a set of five sunny frames and two overcast ones passes. It cannot tell an overcast sky from a white ceiling, and it counted a blue drawing on a desk as sky on one page. The limits are ours.
- **A change of ground, marketing pages only, a warning.** Added on 2026-12-02 after a page of seven sections kept one pale grey from the menu bar to the footer. On a page of four or more sections, the check looks below the opening for a band or panel at least three fifths of the window wide and 200 px tall whose fill is dark (luminance 110 of 255 or under), a strong colour by the test under "House choices", or 48 of 255 or more from the page's ground in some channel. A box that only holds a picture is left out, as are the menu bar and the footer. It warns when there is none. It also reports the largest thing on the page in a strong colour, without a verdict: on all six pages it was first run on that was a button. White surfaces on a pale grey page do not count as a change. The limits are ours.
- **Half-empty rows, marketing pages only, a warning.** Added on 2026-12-02 after a form 680 px wide stood alone in a 1344 px row, and one column of text sat under a wide photograph, on a build that followed the skill as it then read. At 1440 px the page below the opening is read in 10 px bands. A band is half empty when everything in it ends within the left three fifths of the content. Bands that hold only a heading, or only a row that opens, are not counted, and 96 px of blank ends a stretch. The check warns on a stretch with 140 px or more of counted content, which is about five lines of text. On five older pages it found five such stretches, each a real hole by eye in the three that were looked at: three forms in rows of their own, which the skill asked for until 0.4.21, a stack of numbered steps down the left, and a heading with a five-line paragraph. It does not find content parked at the right with the left blank. The limits are ours.
- **Opening row and fallback font.** At 1440 px, how much of their row the opening's words span, and the same again with web fonts removed from the opening's font stacks, with the headline's line count both ways. A page fails when the words span under two thirds of the row, or when the headline runs past three lines without its web font. A different line count that stays within three is a warning. The row is not judged when the headline is set over a photograph, beside one, or centred. The fallback is whatever the machine running the check has installed, so another machine can give a different count.
- **Opening entrance, marketing pages only.** Added on 2026-12-02 with the three approved openings. Read from computed styles, because a finished animation is no longer listed by the browser: every animation set on anything in the first window, and when the last one that ends does end. Longer than 3.5 s is a warning; the limit is ours. The page is then loaded under reduced motion: the main headline must be at full opacity with nothing inside it faded, which fails when it is not, and any animation still set on the first screen is a warning. The check cannot tell a good entrance from a poor one, and it does not see an entrance driven by script alone. On the three approved openings it reads 2.45 s, 2.6 s and 2.75 s. The same day the checker learned three things from those openings, which it had failed on four older checks: a picture's rectangle is now the part of it that shows, so a photograph made taller than a frame that clips it, to crop it or to move it on scroll, is no longer measured at its full height by the tall-image, section padding and empty-band checks; a sticky block about the size of the window is an opening the page slides over and its content counts, where before everything sticky was left out as a pinned bar and a full-window opening read as a 1,030 px empty band; and the fixed bar check skips a point that has a picture under it, where before a headline over a framed photograph was given the frame's own fill colour. Six older pages were run before and after: no verdict changed.
- **Opening words on the photograph, marketing pages only.** Added on 2026-12-03, after the first page built from a written opening recipe put its button on the photograph's subject on a phone. At 1440 by 900 and at 390 by 844, under reduced motion so the entrance is over, the checker takes the main headline, each paragraph and each action in the opening, and for each one reads the photograph's pixels under it and 16 px round it. It reports the share that is not calm: more than 40 of 255 from the area's middle brightness, or changing by more than 16 across two pixels. The larger of the two is used, because an area wholly over a roof is one tone and only its texture shows. More than 5% fails. A second verdict, a warning, gives the text's contrast against the worst twentieth of the pixels behind it, with 4.5:1 as the target and 3:1 for text of 24 px or more. Both thresholds and the 16 px are ours. It is not measured when the headline is not over a photograph, when a scrim is drawn over the photograph, when the words have a ground of their own, or when the image host does not allow the pixels to be read, and it says which. It cannot tell a calm subject from a calm background: a face in soft light may read as calm. Readings: approved openings B and D, 0% for all three items at both widths; approved opening A, not measured, it has a scrim; the architect page built on 0.4.22, 0% at 1440 px, and at 390 px the line 2.7% and the button 73.7%, a fail. Four older pages were run: one has a scrim and three do not set the headline over a photograph, so none was measured. The two approved openings that are measured were run before and after, and no other verdict changed.
- **Left edge.** The headline against the logo and the section headings, any heading on an edge nothing else on the page shares, and lists left at the browser's 40 px indent.
- **Columns.** Pairs of side-by-side columns whose content ends more than 48 px apart. The opening row is skipped, because a headline block may sit centred beside a taller photograph. Rows of three or more are treated as cards and skipped. A column that stays pinned while the other scrolls is skipped only when the longer column is taller than the window: in a row that fits one window, pinning fills nothing.
- **Space.** The largest empty band down the page, flagged over 320 px (220 px at 390 wide), and the distance from each section's first and last content to its edge. A picture may touch the edge only when it is as wide as the container, taken as four fifths of the section or more. A picture in one column that touches the edge fails.
- **Fixed bar or rail.** Whether it shares its colour with a band it touches at any scroll position.
- **Menu.** A menu with links at 390, 768, 1024 and 1440 px, every link landing somewhere different, every main section reached. At 390 px: the button opens it, links are 44 px tall or more and inside the window, it closes on a link and on Escape, and there is a link to the top.
- **Phone.** Sideways scroll at 390 and 320 px, buttons and form fields under 44 px tall, text covered by another element, a blank strip between the bar and an opening picture, and picture share and words per screen at 390 px. The last two are reported without a target because none has been set.
- **Sideways rows.** Rows of images that scroll sideways can be reached with the keyboard, and moving rows stop under reduced motion.
- **House choices, marketing pages only, warnings only.** Whether any fill or text carries a colour, photographs aside; how many corner radius values are in use on pictures, cards, buttons and fields; how many section headings are under four words; how far the content starts from the window's edge at 1440 px. These follow rules added in 0.4.17 and their limits are ours. A fill or text counts as coloured when the spread between its strongest and weakest channel is 40 of 255 or more and at least 35% of the strongest channel. Until 2026-12-02 the test was a spread of 60, which read a muted green button (56, 114, 95) as no colour.
- **Pictures.** Broken images, image hosts outside the allow-list, large drawn pictures in SVG or canvas.
- **Words.** Lines that name one thing only to deny it, and labels such as "example" or "placeholder". Text inside closed panels is included.
- **The build**, when a transcript is given. Which skills were opened, which reference files were read and which were not, whether `imagery.md` was read when the page has photographs, and whether the build looked at its own page at phone and desktop widths.

What it does not measure is printed at the end of every report as lines marked `eye`: whether text over a photograph sits clear of the subject, whether the photographs look like one set (`--sheet` puts them side by side to make this quick), whether display text fills its row, how a moving row behaves under a pointer, and whether the page is any good.

Limits. A pass means the page clears a floor. The word searches match shapes of sentence and can flag an innocent line, so read the sample printed with the failure. The column and space checks use thresholds chosen on 2026-12-01 from six pages; they are not targets the owner set. The checks have been run against six one-page builds (`benchmarks/results/2026-12-01-bar-checks-one-page.md`), where they reported every fault already found by eye on those pages. They have not been run on the dashboard, news or multi-page builds.

### Status

A four-prompt pilot (one run per condition, no rendering, judge not blind) is recorded in `benchmarks/results/2026-11-30-opus-5-5-pilot.md`. It validated the harness and showed mixed results: a small advantage on the landing page, a mixed result on the dashboard, and ties on two seeded tasks that proved too easy. A second pilot (`benchmarks/results/2026-11-30-opus-5-5-pilot-2.md`) added a browser tool for both conditions, harder seeds and an automatic scorer, but only eight of its 24 runs completed before the account ran out of credit. Versions 0.2.1 (triggered reference reads) and 0.2.2 (structure, task-efficiency and new-project font guidance) were written in response to the pilots and have **not been run through the benchmark**. A first complete round on four of the twelve prompts (three runs per cell, blind model judge) is recorded in `benchmarks/results/2026-11-30-opus-5-5-round-1.md`: a clear advantage on the dashboard, a small and mixed result on the landing page where the baseline scored higher on fit to subject, and ties on both repair tasks. The release threshold is not met. Eight prompts are still untested. There is still no reliable evidence that DesignKit improves output. That evidence is a release requirement.

Runs are made with `bash scripts/benchmark-run.sh <id> <with|without> <n>` and summarized with `node scripts/benchmark-summarize.mjs`. Runs go to a directory outside the repository so the model cannot read the plugin source or the answer keys.

### Planned move to `claude plugin eval`

Official documentation describes `claude plugin eval` (Claude Code 2.1.269 or later), which runs each case with and without the plugin and applies graders. Once that version is the tested baseline, the twelve prompts become eval cases and the static checks and planted-defect keys become graders. The current harness stays format-neutral until then.

## Release gate

All must hold before merging to `main`:

1. Layer 1 passes in CI.
2. Layer 2 passes on a current Claude Code release, recorded above.
3. Layer 3 reports zero overlaps against freshly pinned upstreams, recorded above.
4. Manual checks in section 2 are recorded, including the desktop app.
5. Benchmark results meet the threshold in `benchmarks/rubric.md`, recorded in `benchmarks/results/`.
6. The owner has completed the review items in LICENSE_AUDIT.md and ROADMAP.md.
