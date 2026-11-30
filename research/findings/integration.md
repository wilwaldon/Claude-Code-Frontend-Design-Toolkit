# Integration findings: Claude plugin architecture and compatibility

Verified against official documentation on 2026-11-30. Re-verify before any release; these pages change.

Sources: code.claude.com/docs/en/plugins/manifest-reference, /plugins/marketplace-reference, /plugins/create-marketplace, /plugins/cli-reference, /plugins/install, /plugin-evals, /skills; platform.claude.com/docs/en/agents-and-tools/agent-skills/overview; claude.com/docs/plugins/overview, /plugins/platform-support, /plugins/submit, /plugins/pre-submission-checklist, /directory/publish; support.claude.com article 13145358 (Software Directory Policy); github.com/anthropics/claude-plugins-official README.

## Submission route

- Pull requests to `anthropics/claude-plugins-official` are not monitored, and its `marketplace.json` is being reduced to Anthropic's own plugins.
- Third-party plugins are submitted through the developer portal at claude.ai/directory/manage (Submit new, then Plugin bundle). A paid claude.ai plan is required to submit. Listing in the official marketplace itself goes through an Anthropic partner contact.
- Submission asks for: repository, plugin path, tracked branch or tag, data-handling answers, contact email, acknowledgements.
- Blocking checks: `.claude-plugin/plugin.json` with `name`; a README of at least 40 words in the plugin; a `LICENSE` file or `license` field; skill frontmatter that parses as YAML with a text `description`.
- Limits: each file under 256 KiB (images and fonts excepted), at most 512 files, no symlinks or submodules, repository archive under 50 MiB. Binary files other than common images and fonts are held for review.
- Security scan on every version looks for undisclosed data sending, hidden code and permission changes. The README should describe everything the plugin runs or fetches.
- Policy: collect only data needed for function; privacy policy link required only if the plugin collects data or connects to a remote service; no hidden or encoded instructions.

## plugin.json

- Lives at `.claude-plugin/plugin.json`. Nothing else goes in `.claude-plugin/`; `skills/` and other components sit at the plugin root.
- Only `name` is required: kebab-case, no spaces, `@`, `:` or path separators, up to 64 characters for the directory. Reserved prefixes: `claude-`, `anthropic-`, `anthropics-`, `cc-plugin-`. `designkit` is not reserved.
- Useful optional fields: `displayName`, `version`, `description`, `author{name,email,url}`, `homepage`, `repository`, `license` (SPDX), `keywords`, `documentationUrl`, `supportUrl`, `privacyPolicyUrl`.
- Unknown top-level keys are stripped; `claude plugin validate --strict` fails on them.

## marketplace.json

- Lives at the marketplace root in `.claude-plugin/marketplace.json`. Required: `name`, `owner.name`, `plugins[]` with `name` and `source`. A missing top-level `description` is a warning.
- Relative sources (`./plugins/designkit`) resolve from the repository root.
- If both the entry and `plugin.json` carry `version`, `plugin.json` wins and validate warns. Decision: keep `version` in `plugin.json` only.

## SKILL.md

- Claude Code accepts many frontmatter fields (`when_to_use`, `argument-hint`, `paths`, `context`, `model`, and others).
- Outside Claude Code (claude.ai uploads, Skills API) only `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools` are allowed; other keys are a hard error. Decision: DesignKit skills use only `name`, `description`, `license`, `metadata`.
- Portable limits: `name` at most 64 characters, lowercase letters, digits and hyphens, must not contain `anthropic` or `claude`; `description` non-empty, at most 1,024 characters, no XML tags.
- In Claude Code the skill listing truncates description text at 1,536 characters.
- Keep SKILL.md under 500 lines. Decision: DesignKit budget is 150 lines per SKILL.md and 250 per reference file.
- Supporting files beside SKILL.md load only when read. `${CLAUDE_SKILL_DIR}` and `${CLAUDE_PLUGIN_ROOT}` resolve in the body in Claude Code. Relative `../` links to sibling skills are not documented, and the variables are not documented for other surfaces.
- Plugin skills are invoked as `/designkit:<skill>`.

## Surfaces

- Skills load in chat (claude.ai and the desktop app), Cowork and Claude Code. Agents and hooks load only in Cowork and Claude Code. `bin/` cannot be installed in chat or Cowork.
- Desktop install: Customize > Plugins > Add (upload a zip or add a marketplace). Code tab: + button, Add plugins.
- Consequence: a skill-only plugin with self-contained skills is the widest-compatibility shape. Hooks, agents, MCP servers and binaries are excluded from v0.x.

## Tooling

- `claude plugin validate <path> [--strict] [--json]`: exit 0 pass, 1 fail, 2 unexpected error.
- `claude --plugin-dir ./plugins/designkit` loads without installing.
- `claude plugin marketplace add ./`, `claude plugin install designkit@<marketplace> --scope local`, `claude plugin list`, `claude plugin details designkit`.
- `claude plugin eval` (Claude Code 2.1.269 or later): cases in `evals/<case>/prompt.md` plus `evals/<case>/graders/*.md`; each case runs with and without the plugin. Runs are real model calls.

## Not documented (do not assume)

- Whether one skill may link to files in a sibling skill directory.
- A policy on hooks or telemetry beyond data minimisation.
- Upload size limit for a single skill zip.
