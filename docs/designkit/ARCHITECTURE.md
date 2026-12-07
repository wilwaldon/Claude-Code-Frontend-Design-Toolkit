# DesignKit architecture

Version 0.2.0. Validated against official plugin and skill documentation on 2026-11-30. The documentation facts this design relies on are recorded with sources in `research/findings/integration.md`.

## Goals and constraints

| Constraint | Consequence in the design |
|---|---|
| Free, no required subscriptions or cloud | No service dependencies of any kind |
| No telemetry | Nothing executable ships, so nothing can report |
| No unauthorized third-party content | Original content, plus attributed adaptations from permissively licensed sources. Automated overlap check against every upstream, with an allow-list of attributed pairs. |
| Framework-agnostic | Skills teach judgment and web platform features, detect the stack, defer to it |
| Progressive loading | Thirteen small skills with one-hop references instead of one large file |
| Claude Code and Claude desktop | Skill-only plugin using the portable frontmatter subset |
| Preserve the resource directory | Root README untouched. Validator compares it with `origin/main`. |

## Shape: a skill-only plugin

```text
.claude-plugin/marketplace.json        marketplace "frontend-toolkit", lists one plugin by relative path
plugins/designkit/
  .claude-plugin/plugin.json           name, version, description, author, license, keywords
  LICENSE                              copy of the root MIT licence (the plugin directory is what installs)
  README.md
  shared/project-context.md            single source for the section every skill carries
  skills/
    designkit/                         orchestrator
    creative-direction/  ux/  typography/  color/  layout/  components/
    motion/  responsive/  accessibility/  visual-qa/  performance/  design-system/
      SKILL.md                         procedure, at most 150 lines
      references/*.md                  detail, at most 250 lines each, linked from SKILL.md
```

Why skill-only: skills are the one component that loads on every surface (chat, Cowork, Claude Code). Hooks and agents load only in Cowork and Claude Code, and `bin/` cannot be installed in chat or Cowork. Hooks, MCP servers and scripts are also where upstream projects introduced installers, telemetry and auto-updating binaries. Leaving them out removes that whole class of risk and makes the "no telemetry, no network" claim checkable by reading the file list.

## The skills

| Skill | Concern | References |
|---|---|---|
| `designkit` | Orchestration: task sizing, stage order, routing, conflict order, floors, done criteria | workflow, essentials, context-template |
| `creative-direction` | Concept, carrying decisions, signature, defaults audit, the house craft standard, imagery, how sections are laid out | axes, defaults-audit, imagery, section-layouts, section-effects, notices |
| `ux` | Task structure, states, forms, navigation, copy, review method | states, forms-and-copy |
| `typography` | Family choice, scale, measure, hierarchy, loading | scale-and-rhythm, font-loading |
| `color` | Roles, OKLCH ramps, contrast, themes, data color | palettes, themes |
| `layout` | Ranking, grouping, spacing scale, patterns, alignment | spacing-and-grids |
| `components` | Inventory, anatomy, variants, states, interface, a11y contract | contracts |
| `motion` | Animate-or-not gate, timing, choreography, interruption, reduced motion | timing, reduced-motion-and-performance |
| `responsive` | Content breakpoints, container queries, input modes, hard components | patterns |
| `accessibility` | WCAG 2.2 AA build and audit by evidence level | checklist, patterns |
| `visual-qa` | Render, sweep, read, measure, record, fix, re-verify | reading-screenshots, measurements |
| `performance` | Evidence types, targets, budgets, diagnosis by metric | diagnosis |
| `design-system` | Token tiers, naming, audit by search, migration, documentation | tokens, audit |

The set is fixed by `EXPECTED_SKILLS` in `scripts/lib/skills.mjs`. The validator fails on a missing or extra skill.

## Progressive loading

Three levels, matching how Agent Skills load:

1. **Always in context: descriptions.** Thirteen descriptions, each under 1,024 characters. This is the only fixed cost. Descriptions name the user's own words for the task so the right skill triggers.
2. **Loaded on trigger: SKILL.md.** A procedure with decision rules and thresholds, under 150 lines. Enough to do the common case without opening anything else.
3. **Loaded on demand: one reference file.** Worked examples, tables, checklists, snippets. SKILL.md tells the model to read a reference at the step where it is needed, with a concrete trigger ("Before building a form, read ..."), and ends with a "Reference files" table of triggers. This wording was changed in 0.2.1: with passive pointers, no reference was opened in sixteen benchmark runs. Whether the triggers work is not yet measured.

The orchestrator tells the model to load one specialist at the step that needs it and not to load them all up front.

Budgets (enforced): SKILL.md body at most 150 lines, reference at most 250 lines, references one level deep and all reachable from SKILL.md in one hop. Official guidance is under 500 lines per SKILL.md. The tighter budget is deliberate.

## Self-containment and shared knowledge

A skill uploaded alone to the desktop app or claude.ai has only its own directory. Linking between skills, or to a plugin-level directory, is not documented to work across surfaces, and the `${CLAUDE_PLUGIN_ROOT}` variables are Claude Code features. So:

- No skill links outside its own directory. The validator rejects `..` links and Claude Code path variables.
- Knowledge every skill needs is authored once in `shared/project-context.md` and copied into each SKILL.md's "Project context" section by `scripts/sync-shared.mjs`. The validator fails if any copy drifts. The cost is about ten lines per skill.
- The orchestrator names the specialists by skill name and tells the model to use one when installed. It never links to their files. When a specialist is absent, the orchestrator's own `references/essentials.md` carries condensed rules for that concern.
- Specialists never require the orchestrator or each other.

## Project context

Design decisions are stored in the user's project, not in the plugin:

1. An existing `DESIGN.md` or `.designkit/context.md`, then token sources, then existing components, are read first and take precedence over skill defaults.
2. When no record exists and the task is larger than a fix, the skill offers to create `.designkit/context.md` with fixed headings. It asks first.
3. Without file access, the same headings are kept in a block in the reply.

This is what keeps a second session consistent with the first, and it is plain text the user owns.

## Conflict resolution

Stated once in the orchestrator and consistent across skills:

1. The user's explicit instruction.
2. The project's existing system and recorded decisions.
3. Floors: accessibility, legibility, working states, performance.
4. The chosen direction.
5. DesignKit defaults.

Where upstream sources contradict each other (see CAPABILITY_MATRIX.md), each skill states one position and marks it as a choice.

## Portability rules

| Rule | Reason |
|---|---|
| Frontmatter limited to `name`, `description`, `license` | Other keys are a hard error outside Claude Code |
| Single-line frontmatter values | Identical parsing everywhere |
| `name` equals directory name, lowercase kebab-case, no "claude" or "anthropic" | Agent Skills naming rules |
| `version` only in `plugin.json` | `plugin.json` wins over a marketplace entry at install |
| No unknown keys in `plugin.json` | `claude plugin validate --strict` fails on them |
| Files under 256 KiB, fewer than 512 files, no symlinks | Directory submission limits |
| No tool-specific instructions | Skills say "a browser tool if one is available", never a product name |

## What is intentionally absent

- **Hooks, agents, commands, MCP servers, scripts.** See "Shape".
- **Style presets and palette or font databases.** Research found these push output toward a new set of clichés and raise licensing problems. DesignKit derives choices from the subject.
- **Framework-specific skills.** Version-pinned library knowledge goes stale. The components skill detects the stack and follows it.
- **A deterministic detector.** Useful, but it requires shipping code. Tracked in ROADMAP.md as a separate optional package.

## Distribution

- Now: this repository is its own marketplace. `plugins[].source` is a relative path.
- Official directory: third-party plugins are submitted through the developer portal, not by pull request. Requirements are listed in `research/findings/integration.md` and tracked in ROADMAP.md.

## Changing the architecture

Adding, removing or renaming a skill, adding any non-markdown file to the plugin, or adding a component type other than skills requires updating this document, `EXPECTED_SKILLS`, the validator, SECURITY.md and the plugin README in the same pull request.
