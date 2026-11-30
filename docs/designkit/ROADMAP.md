# Roadmap

Status as of 2026-11-30. Nothing here is merged to `main` or released.

## Done on the development branch

- Upstream research: 63 sources listed, 61 cloned and pinned, 2 no longer exist. Eight category reports in `research/findings/`.
- Licensing review of all cloned sources, with verdicts and open questions (LICENSE_AUDIT.md).
- Plugin architecture validated against current official documentation (ARCHITECTURE.md, `research/findings/integration.md`).
- Core plugin 0.2.0: orchestrator plus twelve specialist skills, 25 reference files, all original.
- Validation tooling: structural validator, shared-section sync, originality check, install test, CI workflow.
- Benchmark suite scaffold: twelve prompts, rubric, static checks.

## Release gate for 0.3.0 (first public preview)

All of these must be true before merging to `main`. Details are in TESTING.md.

| # | Item | Owner | State |
|---|---|---|---|
| 1 | `node scripts/validate.mjs` passes | Automated | Passing |
| 2 | `claude plugin validate` passes for marketplace and plugin | Automated | Passing |
| 3 | Originality check reports zero overlaps | Automated, local | Passing |
| 4 | Install test passes on a current Claude Code | Maintainer | Scripted. Run and record. |
| 5 | Manual install and trigger test in the Claude desktop app | Maintainer | Not started |
| 6 | Benchmark run: with and without plugin, all twelve prompts, scores recorded | Maintainer | Not started |
| 7 | Trigger test: each skill activates on its intended prompts and not on unrelated ones | Maintainer | Not started |
| 8 | Owner confirms the LICENSE holder name and year | Owner | Open |
| 9 | Owner reviews "Findings that need a person" in LICENSE_AUDIT.md | Owner | Open |
| 10 | Every skill read end to end by a person for accuracy | Owner | Open |

## 0.3.x: evidence and tuning

- Run the benchmark on at least two model versions. Record results in `benchmarks/results/`.
- Tune descriptions from trigger-test failures. Descriptions are the most likely thing to be wrong.
- Cut or rewrite any instruction the benchmark shows has no effect. Shorter is better.
- Convert the benchmark prompts to `claude plugin eval` cases once a Claude Code version that supports it is the tested baseline (the docs state 2.1.269 or later). Keep the static checks as graders.
- Test each skill uploaded alone as a single skill in the desktop app.

## 0.4: directory submission

Third-party plugins are submitted through the developer portal at claude.ai/directory/manage, not by pull request to the official marketplace repository. Requirements recorded on 2026-11-30:

- Public repository, plugin path, and a tracked branch or tag.
- `plugin.json` with a name. README of at least 40 words. LICENSE file or licence field. Present.
- Skill frontmatter parses as YAML with a text description. Enforced by the validator.
- Files under 256 KiB, at most 512 files, no symlinks or submodules. Enforced by the validator.
- Data-handling answers: DesignKit collects nothing and sends nothing.
- A paid claude.ai plan is required to submit.

Before submitting: re-verify the requirements, since they change. Decide whether the plugin should move to its own repository so the tracked path is simpler and the resource directory stays separate. Prepare a short listing description and screenshots of benchmark output.

## Later candidates

Each needs a written case before work starts. None is committed.

| Candidate | Why | Concern |
|---|---|---|
| `data-viz` skill | Charts are common in dashboards and only color is covered today | Scope. Must stay library-neutral. |
| Optional deterministic checker, as a separate package | Catches literal values, missing reduced-motion handling and similar without a model | Ships code. Must stay out of the plugin and have no network access. |
| Design handoff or critique report formats | Teams want shareable output | Risk of producing documents nobody reads |
| Localization and right-to-left skill | Partial coverage today | Needs reviewers who work in those scripts |
| Example gallery in the repository | Shows what the skills produce | Maintenance, and must be real benchmark output |
| Translations of skill descriptions | Triggering in other languages | Unknown how descriptions match across languages |

## Explicitly not planned

- Bundled palette, font-pair or style-preset databases.
- Framework-specific skills.
- Hooks, MCP servers, background agents or anything that runs on every prompt.
- Telemetry, even opt-in.
- Paid tiers or features that need an account.
- Adapting upstream skill text. The project stays original unless the owner decides otherwise through the procedure in LICENSE_AUDIT.md.

## Housekeeping for the resource directory

Found during research. These are fixes to the root README and belong in a separate pull request against `main`:

- The Frontend Design source link points at `anthropics/claude-code`, which no longer contains the plugin at the audited commit. It lives in `anthropics/claude-plugins-official`.
- `phrazzld/claude-config` and `Useforclaude/skills-claude` could not be found. Their entries link to a registry site.
- `ibelick/ui-skills` is now the registry website. The skill texts live elsewhere.
- `jezweb/claude-skills` has no Motion skill at the audited commit.
- The README links to a `LICENSE` file that did not exist. This branch adds it.
- Several listed tools have telemetry on by default, need paid seats, or use non-open licences. A column noting cost and licence would help readers.
