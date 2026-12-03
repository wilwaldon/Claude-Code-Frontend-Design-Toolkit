# Development

## Requirements

- Git.
- Node.js 18 or later, for the scripts. No packages to install. There is no `package.json` and no dependency.
- Claude Code, for `claude plugin validate`, local loading and the install test.
- Bash (Git Bash on Windows) for the two shell scripts.

## Getting started

```text
git clone --branch designkit/plugin-foundation https://github.com/wilwaldon/Claude-Code-Frontend-Design-Toolkit.git DesignKit
cd DesignKit
node scripts/validate.mjs
claude --plugin-dir ./plugins/designkit
```

Inside the session, check that the skills are listed and try one, for example `/designkit:designkit` or a plain request such as "review this page's layout".

## Scripts

| Command | What it does | Needs |
|---|---|---|
| `node scripts/validate.mjs` | Structural validation of manifests, skills, links, budgets, content safety, repository rules. `--json` for machine output. | Node |
| `node scripts/sync-shared.mjs` | Copies `plugins/designkit/shared/project-context.md` into every SKILL.md. `--check` fails if any is stale. | Node |
| `claude plugin validate .` and `claude plugin validate ./plugins/designkit` | Official manifest and component validation. | Claude Code |
| `bash scripts/test-install.sh` | Installs the plugin from the local marketplace into a throwaway config directory and checks it is listed. | Claude Code, Bash |
| `bash scripts/research/clone-upstreams.sh [dir]` | Clones every repository in `research/sources.txt` to a directory outside the repository and writes `research/upstreams.tsv`. | Git, Bash, network |
| `node scripts/research/check-originality.mjs [dir]` | Compares plugin prose with every upstream text file. Must report zero overlaps. | Node, research clones |
| `node scripts/research/build-docs.mjs` | Regenerates SOURCE_INVENTORY.md and LICENSE_AUDIT.md from research data. | Node |
| `node benchmarks/checks.mjs <output-dir>` | Static checks on a generated frontend. See TESTING.md. | Node |

## Editing a skill

1. Read AGENTS.md, "Writing skills".
2. Edit `plugins/designkit/skills/<name>/SKILL.md` or a file in its `references/`.
3. Do not edit the "Project context" section in a SKILL.md. Edit `plugins/designkit/shared/project-context.md`, then run `node scripts/sync-shared.mjs`.
4. Run `node scripts/validate.mjs`.
5. Load the plugin with `claude --plugin-dir ./plugins/designkit` and try a prompt that should trigger the skill and one that should not.
6. If the research clones are present, run `node scripts/research/check-originality.mjs`.
7. Bump `version` in `plugins/designkit/.claude-plugin/plugin.json` if users would notice the change.

## Adding a skill

Avoid it unless a concern is clearly missing and does not fit an existing skill. If it is needed:

1. Create `plugins/designkit/skills/<name>/SKILL.md` with frontmatter (`name`, `description`, `license: MIT`), a top-level heading and an empty `## Project context` section.
2. Add the name to `EXPECTED_SKILLS` in `scripts/lib/skills.mjs`.
3. Add it to the routing table in the `designkit` skill and a block in its `references/essentials.md`.
4. Update ARCHITECTURE.md, CAPABILITY_MATRIX.md and the plugin README.
5. Add at least one benchmark prompt that exercises it.

## Research workflow

Upstream repositories are studied, never vendored.

```text
bash scripts/research/clone-upstreams.sh
```

This creates `../DesignKit-research/upstream/` next to the repository checkout. The script refuses a target inside the repository. It clones at depth 1 with hooks disabled, no submodules, no LFS payloads and no symlinks, and it runs nothing from the clones.

To refresh research:

1. Edit `research/sources.txt` if the README gained or lost entries.
2. Delete the research directory and re-run the clone script. `research/upstreams.tsv` is rewritten with new commits.
3. Run research agents by category, each given `research/AGENT_BRIEF.md` plus its repository list. Each writes one file in `research/findings/`. Categories: inventory, licensing, design, UX, engineering, motion, QA, integration.
4. Run `node scripts/research/build-docs.mjs` to regenerate the published audit tables.
5. Run `node scripts/research/check-originality.mjs`.
6. Update CAPABILITY_MATRIX.md and ROADMAP.md by hand from the new findings.

Agents doing research must not execute anything from the clones and must not copy upstream text into findings. The brief spells this out.

## Branches and releases

- Development happens on `designkit/plugin-foundation`. The draft pull request against `main` stays a draft until the release gate in TESTING.md passes.
- `main` is not modified directly.
- A release is a tag on `main` after merge, with `version` in `plugin.json` matching the tag.

## Line endings

`.gitattributes` forces LF. The validator normalizes line endings when reading, so a CRLF working copy on Windows still validates.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Validator: shared section out of sync | Edited a SKILL.md's "Project context" directly or changed the shared file | `node scripts/sync-shared.mjs` |
| Validator: README differs from origin/main | Root README edited on this branch | Restore it. Send directory fixes to `main` separately. |
| `claude plugin validate`: unrecognized key | A `plugin.json` field the installed Claude Code does not know | Remove it. Keep to the allow-list in `scripts/validate.mjs`. |
| Originality check: research directory not found | Clones not present | Run the clone script |
| Skill does not trigger | Description lacks the words users say | Add trigger phrases to the description, keep it under 1,024 characters |
