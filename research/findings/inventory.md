# Upstream structural inventory

Structural inventory of the upstream clones listed in `research/upstreams.tsv`, taken at the pinned commits. Produced with read-only directory listing, `git ls-files`, text search and file reads; nothing from the clones was run.

## How the columns are counted

- **Skills**: tracked files named `SKILL.md`. Packs that mirror the same skill into several agent directories are counted per file; distinct names are given in Notes where the gap is large.
- **Cmds**: Markdown or TOML files inside a `commands/` directory (any agent harness).
- **Agents**: Markdown files inside an `agents/` directory, excluding README and AGENTS.md; documentation folders that only share the name were removed by hand.
- **Hooks**: `hooks.json` files plus settings or plugin manifests that contain a hooks block.
- **MCP**: `.mcp.json`, `mcp.json`, MCP registry `server.json`, and manifests containing an `mcpServers` block. A repository that implements a server but ships no such file shows 0.
- **Scripts**: tracked files with the executable bit or a shell extension (`.sh`, `.bash`, `.zsh`, `.ps1`, `.bat`, `.cmd`).
- **Files**: total tracked files from the git index. For sparse checkouts all counts come from the index, so they describe the whole repository, not only what is on disk.
- **Relevance**: usefulness for a frontend-design skill plugin.

Totals across the 61 cloned repositories: 94167 tracked files, 2518 SKILL.md files, 274 command files, 210 agent definitions, 31 hook definition files, 66 MCP definition files, 819 executable scripts; 27 have a plugin manifest, 29 a marketplace manifest, 4 are sparse checkouts. 2 listed repositories could not be cloned.

## Inventory

| # | Repository | Type | Skills | Cmds | Agents | Hooks | MCP | Scripts | plugin.json | marketplace.json | Files | Sparse | Relevance | Reason | Flags |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | vercel-labs/skills | CLI/tool | 5 | 0 | 0 | 0 | 0 | 1 | no | no | 227 | no | medium | Installer CLI for skill packs | 3 |
| 2 | anthropics/claude-code | marketplace | 0 | 3 | 0 | 7 | 0 | 9 | yes | yes | 3427 | yes | low | Frontend-design plugin absent at pin | 3 |
| 3 | pbakaus/impeccable | Claude plugin | 27 | 1 | 35 | 7 | 0 | 52 | yes | yes | 5036 | no | high | Design skill with detector engine | 4 |
| 4 | nextlevelbuilder/ui-ux-pro-max-skill | skill pack | 13 | 2 | 1 | 0 | 1 | 17 | yes | yes | 761 | no | high | Searchable design database with scripts | 5 |
| 5 | Leonxlnx/taste-skill | skill pack | 1 | 0 | 0 | 0 | 0 | 1 | no | yes | 1665 | no | high | Anti-generic frontend taste rules | 2 |
| 6 | Dammyjay93/interface-design | Claude plugin | 1 | 2 | 0 | 0 | 0 | 1 | yes | yes | 15 | no | high | Design-system memory and critique commands | 1 |
| 7 | jakubkrehel/make-interfaces-feel-better | skill pack | 1 | 0 | 0 | 0 | 0 | 0 | no | no | 12 | no | high | Interaction polish details for UI | 0 |
| 8 | claudekit/frontend-design-pro-demo | Claude plugin | 2 | 0 | 0 | 0 | 0 | 0 | yes | yes | 47 | no | high | Frontend-design variant with demo pages | 0 |
| 9 | bencium/bencium-marketplace | marketplace | 17 | 0 | 0 | 1 | 0 | 2 | yes | yes | 118 | no | high | Several UX designer skill plugins | 3 |
| 10 | anthropics/skills | skill pack | 20 | 0 | 3 | 0 | 0 | 27 | no | yes | 448 | no | high | Official frontend-design and canvas skills | 0 |
| 11 | google-labs-code/design.md | CLI/tool | 4 | 0 | 0 | 0 | 0 | 0 | no | no | 135 | no | high | DESIGN.md format spec and linter | 0 |
| 12 | VoltAgent/awesome-design-md | awesome-list | 0 | 0 | 0 | 0 | 0 | 0 | no | no | 173 | no | high | Brand DESIGN.md example collection | 0 |
| 13 | blencorp/claude-code-kit | CLI/tool | 12 | 7 | 10 | 0 | 0 | 6 | no | no | 126 | no | medium | Framework kits with frontend skills | 1 |
| 14 | greensock/gsap-skills | skill pack | 8 | 0 | 0 | 0 | 0 | 0 | yes | yes | 44 | no | high | Official GSAP animation skill guidance | 2 |
| 15 | emilkowalski/skills | skill pack | 20 | 0 | 0 | 0 | 0 | 0 | yes | yes | 39 | no | high | Animation and UI craft skills | 0 |
| 16 | freshtechbro/claudedesignskills | marketplace | 90 | 90 | 49 | 0 | 0 | 176 | yes | yes | 1027 | no | high | 3D, motion, animation library skills | 2 |
| 17 | kylezantos/design-motion-principles | skill pack | 1 | 0 | 0 | 0 | 0 | 0 | no | no | 18 | no | high | Motion design audit principles skill | 0 |
| 18 | remotion-dev/skills | skill pack | 14 | 0 | 0 | 0 | 0 | 0 | no | no | 271 | no | medium | Video composition, not web UI | 0 |
| 19 | aboul3ata/lazyweb-skill | skill pack | 16 | 0 | 0 | 0 | 0 | 12 | no | no | 107 | no | high | Design reference search via service | 5 |
| 20 | wondelai/skills | marketplace | 199 | 0 | 0 | 0 | 0 | 4 | no | yes | 1654 | no | medium | Book-derived UX and business skills | 1 |
| 21 | google-labs-code/stitch-skills | skill pack | 16 | 0 | 0 | 0 | 0 | 4 | no | no | 103 | no | high | Stitch design-to-code workflow skills | 2 |
| 22 | Jeffallan/claude-skills | Claude plugin | 72 | 13 | 8 | 1 | 0 | 14 | yes | yes | 788 | no | medium | Fullstack skills, some frontend ones | 3 |
| 23 | figma/mcp-server-guide | Claude plugin | 38 | 0 | 0 | 0 | 7 | 0 | yes | no | 242 | no | high | Figma MCP skills and config | 1 |
| 24 | GLips/Figma-Context-MCP | MCP server | 0 | 1 | 0 | 0 | 1 | 1 | no | no | 105 | no | high | Figma layout data for agents | 1 |
| 25 | figma/code-connect | CLI/tool | 0 | 0 | 0 | 0 | 0 | 5 | no | no | 479 | no | medium | Maps Figma components to code | 0 |
| 26 | nexu-io/open-design | CLI/tool | 562 | 1 | 0 | 0 | 2 | 108 | yes | yes | 14312 | no | high | Open design app, many templates | 6 |
| 27 | 21st-dev/magic-mcp | MCP server | 1 | 0 | 0 | 0 | 5 | 0 | yes | yes | 21 | no | high | Generates UI components via API | 2 |
| 28 | magicuidesign/mcp | MCP server | 0 | 0 | 0 | 0 | 0 | 0 | no | no | 21 | no | high | Magic UI component registry access | 0 |
| 29 | microsoft/playwright-mcp | MCP server | 0 | 0 | 0 | 0 | 1 | 4 | no | no | 44 | no | medium | Browser automation for visual checks | 1 |
| 30 | microsoft/playwright-cli | CLI/tool | 2 | 0 | 0 | 0 | 0 | 1 | no | no | 37 | no | medium | Browser automation CLI with skill | 1 |
| 31 | ChromeDevTools/chrome-devtools-mcp | MCP server | 8 | 0 | 0 | 0 | 8 | 0 | yes | yes | 423 | no | medium | Browser debugging and performance traces | 4 |
| 32 | vercel-labs/agent-browser | CLI/tool | 12 | 0 | 0 | 0 | 0 | 5 | no | yes | 729 | no | medium | Browser automation CLI for agents | 3 |
| 33 | lackeyjb/playwright-skill | Claude plugin | 1 | 0 | 0 | 0 | 0 | 1 | yes | yes | 24 | no | medium | Playwright scripting skill for testing | 0 |
| 34 | addyosmani/web-quality-skills | skill pack | 6 | 0 | 0 | 0 | 0 | 1 | yes | yes | 31 | no | high | Accessibility, performance, Core Web Vitals | 1 |
| 35 | AccessLint/skills | Claude plugin | 5 | 0 | 0 | 0 | 1 | 2 | yes | yes | 143 | no | high | Accessibility audit skills plus MCP | 2 |
| 36 | vercel-labs/agent-skills | skill pack | 9 | 0 | 0 | 0 | 0 | 7 | no | no | 445 | no | high | React performance and UI guidelines | 2 |
| 37 | millionco/react-doctor | CLI/tool | 17 | 0 | 0 | 0 | 0 | 5 | no | no | 7558 | no | medium | React lint diagnostics for agents | 3 |
| 38 | benjitaylor/agentation | CLI/tool | 2 | 0 | 0 | 0 | 0 | 1 | no | no | 255 | no | high | Visual UI annotation feedback loop | 3 |
| 39 | aidenybai/react-grab | CLI/tool | 1 | 0 | 0 | 0 | 0 | 6 | no | no | 716 | no | high | Select UI elements for agents | 1 |
| 40 | upstash/context7 | MCP server | 10 | 1 | 2 | 0 | 11 | 0 | yes | yes | 653 | no | low | Library docs lookup, not design | 1 |
| 41 | vercel/next-devtools-mcp | MCP server | 0 | 0 | 0 | 0 | 2 | 0 | no | no | 70 | no | low | Next.js runtime diagnostics only | 2 |
| 42 | yusufkaraaslan/Skill_Seekers | CLI/tool | 26 | 3 | 0 | 0 | 3 | 29 | yes | no | 3154 | no | low | Converts documentation into skills | 3 |
| 43 | vercel/next.js | skill pack | 30 | 1 | 0 | 0 | 0 | 124 | yes | yes | 35649 | yes | low | Next.js performance skills only | 2 |
| 44 | ComposioHQ/awesome-claude-skills | awesome-list | 864 | 1 | 0 | 0 | 0 | 40 | yes | yes | 1142 | no | medium | Includes copied design skill folders | 1 |
| 45 | CloudAI-X/threejs-skills | skill pack | 13 | 0 | 0 | 0 | 0 | 0 | no | no | 15 | no | medium | Three.js 3D scene reference skills | 0 |
| 46 | ibelick/ui-skills | docs/guide | 0 | 0 | 0 | 0 | 1 | 3 | no | no | 314 | no | medium | Registry website, no skill files | 3 |
| 47 | glitternetwork/pinme | CLI/tool | 7 | 0 | 0 | 0 | 0 | 0 | no | no | 159 | no | low | Static site deploy CLI only | 3 |
| 48 | hesreallyhim/awesome-claude-code | awesome-list | 0 | 0 | 0 | 0 | 0 | 2 | no | no | 56 | no | low | General Claude Code resource index | 0 |
| 49 | jqueryscript/awesome-claude-code | awesome-list | 0 | 0 | 0 | 0 | 0 | 0 | no | no | 3 | no | low | General Claude Code tool list | 0 |
| 50 | travisvn/awesome-claude-skills | awesome-list | 0 | 0 | 0 | 0 | 0 | 0 | no | no | 3 | no | low | General skills link list | 0 |
| 51 | BehiSecc/awesome-claude-skills | awesome-list | 0 | 0 | 0 | 0 | 0 | 0 | no | no | 3 | no | low | General skills link list | 0 |
| 52 | VoltAgent/awesome-agent-skills | awesome-list | 0 | 0 | 0 | 0 | 0 | 0 | no | no | 4 | no | low | Index of skill repositories | 0 |
| 53 | ComposioHQ/awesome-claude-plugins | marketplace | 23 | 26 | 12 | 2 | 0 | 5 | yes | yes | 394 | no | medium | Bundles frontend-design and theme plugins | 3 |
| 54 | anthropics/claude-plugins-official | marketplace | 62 | 33 | 48 | 8 | 15 | 58 | yes | yes | 938 | no | high | Official frontend-design plugin lives here | 5 |
| 55 | shadcn-ui/ui | component library | 2 | 0 | 0 | 0 | 0 | 3 | no | no | 6411 | yes | high | Component registry plus shadcn skill | 1 |
| 56 | storybookjs/mcp | MCP server | 8 | 0 | 0 | 0 | 5 | 0 | yes | yes | 838 | no | medium | Component docs and story testing | 3 |
| 57 | phrazzld/claude-config | unavailable | - | - | - | - | - | - | - | - | - | - | none | Clone failed, repository not found | 0 |
| 58 | majesticlabs-dev/majestic-marketplace | marketplace | 169 | 20 | 33 | 1 | 1 | 24 | yes | yes | 523 | no | medium | Engineering marketplace with design agents | 6 |
| 59 | alekspetrov/navigator | Claude plugin | 34 | 0 | 6 | 3 | 0 | 35 | yes | yes | 944 | no | low | Context workflow plugin, minor design | 5 |
| 60 | jezweb/claude-skills | marketplace | 63 | 58 | 0 | 1 | 0 | 3 | yes | yes | 266 | no | medium | Frontend, web-design, design-assets plugins | 3 |
| 61 | firecrawl/firecrawl-mcp-server | MCP server | 0 | 0 | 0 | 0 | 2 | 2 | no | no | 144 | no | low | Web scraping, optional design reference | 2 |
| 62 | Useforclaude/skills-claude | unavailable | - | - | - | - | - | - | - | - | - | - | none | Clone failed, repository not found | 0 |
| 63 | anthropics/claude-cookbooks | docs/guide | 4 | 11 | 3 | 0 | 0 | 18 | no | no | 658 | yes | medium | Frontend aesthetics prompting notebook | 1 |

## Security flags

Each entry lists the file paths involved and what they do. Agent instruction files are listed where present; none of those read contained instructions that looked hostile, but several skills do tell the agent to run remote installers (called out below). Repositories without an entry had no install scripts, lifecycle scripts, hooks, script network calls or agent instruction files detected.

Most worth attention: aboul3ata/lazyweb-skill, pbakaus/impeccable, alekspetrov/navigator, bencium/bencium-marketplace, ComposioHQ/awesome-claude-plugins, nexu-io/open-design, vercel-labs/agent-browser, majesticlabs-dev/majestic-marketplace, jezweb/claude-skills, 21st-dev/magic-mcp.

### vercel-labs/skills

- `src/telemetry.ts`: CLI posts anonymous usage and audit events to skills.sh; opt-out via DISABLE_TELEMETRY or DO_NOT_TRACK.
- `package.json`: prepare lifecycle script runs husky (developer git hooks).
- `AGENTS.md`: contributor instructions for agents (formatting and commit steps); nothing unusual.

### anthropics/claude-code

- `mods/*/hooks/hooks.json`: 7 hook definition files tracked under mods/ but excluded by the sparse checkout; contents not reviewed.
- `examples/gateway/aws/setup.sh, examples/gateway/gcp/setup.sh`: cloud gateway setup scripts (not checked out).
- `CLAUDE.md`: agent instruction file at root.

### pbakaus/impeccable

- `plugin/hooks/hooks.json (+ .agents/, .codex/, .cursor/, .grok/, cursor-plugin/ copies, .claude/settings.json)`: SessionStart, PostToolUse and Stop hooks run a shell launcher bundled with the skill.
- `plugin/skills/impeccable/scripts/impeccable, impeccable.cmd`: launcher downloads a native engine binary from GitHub releases with curl; sha256-checked against engine-checksums.txt.
- `CLAUDE.md`: documents a usage ping (honours DO_NOT_TRACK / IMPECCABLE_NO_TELEMETRY) and a paid hosted catalog service.
- `AGENTS.md, CLAUDE.md`: long maintainer instructions for agents (18 KB and 60 KB).

### nextlevelbuilder/ui-ux-pro-max-skill

- `.claude/skills/design/scripts/logo/generate.py (mirrored in cli/assets/)`: calls third-party image-generation APIs over HTTP; needs provider API keys.
- `stack/.mcp.json`: starts three MCP servers through npx -y with unpinned @latest packages.
- `stack/scripts/setup.sh`: setup script runs npm install.
- `scripts/refresh-google-fonts.py`: maintainer script fetches font metadata over HTTP.
- `AGENTS.md, CLAUDE.md, stack/CLAUDE.md, .github/copilot-instructions.md`: agent instruction files (release and push workflow for maintainers).

### Leonxlnx/taste-skill

- `install.sh`: links skills into ~/.claude/skills and ~/.codex/skills (symlink or junction), so later pulls change installed skills.
- `skills/taste-skill/scripts/*.mjs`: helper scripts make HTTP requests (local preview server, image and icon hosts).

### Dammyjay93/interface-design

- `.githooks/pre-commit`: repository git hook for maintainers; not installed by the plugin.

### bencium/bencium-marketplace

- `emotion-statusline/hooks/hooks.json, emotion-statusline/scripts/classify-emotion.sh`: Stop hook runs a bash script that starts a nested `claude --print` call after every turn.
- `design-qe/skills/design-qe/scripts/`: browser QA scripts use fetch against the page under test (localhost).
- `bencium-aeo/skills/bencium-aeo/CLAUDE.md`: agent instruction file shipped inside a skill directory.

### blencorp/claude-code-kit

- `cli/core/hooks/*.sh, cli/core/hooks/CONFIG.md`: six shell hook scripts that the installer registers in .claude/settings.json (UserPromptSubmit, PostToolUse, Stop).

### greensock/gsap-skills

- `examples/nuxt/package.json`: postinstall runs nuxt prepare (example app only).
- `AGENTS.md, CLAUDE.md, GEMINI.md, .github/copilot-instructions.md, skills/llms.txt`: agent instruction files; routing guidance only.

### freshtechbro/claudedesignskills

- `plugins/**/skills/*/scripts/*.py (176 script files across mirrors)`: Python and shell generator scripts bundled with skills; no network calls detected.
- `CLAUDE.md`: agent instruction file at root.

### aboul3ata/lazyweb-skill

- `SKILL.md, skills/*/SKILL.md (17 occurrences)`: skills tell the agent to pipe a remote installer from lazyweb.com into bash.
- `setup`: requests an install token from the vendor API and stores it under ~/.lazyweb; registers a hosted MCP endpoint.
- `bin/lazyweb-telemetry-flush, bin/lazyweb-log`: usage telemetry sent to the vendor.
- `bin/lazyweb-update, bin/lazyweb-update-check`: self-update mechanism.
- `AGENTS.md, CLAUDE.md`: agent instruction files at root.

### wondelai/skills

- `.cursorrules, CLAUDE.md, .github/copilot-instructions.md`: agent instruction files; contributor guidance only.

### google-labs-code/stitch-skills

- `plugins/stitch-build/skills/*/scripts/fetch-stitch.sh, download-stitch-asset.sh`: curl downloads from Google Stitch and storage endpoints.
- `plugins/stitch-design/skills/upload-to-stitch/scripts/upload_to_stitch.py`: uploads local content to the Stitch API; needs an API key.

### Jeffallan/claude-skills

- `plugin/hooks/hooks.json`: SessionStart, PreToolUse, PostToolUse and Stop hooks run inline shell (git lookups and a ticket-guard marker check).
- `scripts/eol_check.py`: maintainer script fetches version data over HTTP.
- `CLAUDE.md`: agent instruction file at root.

### figma/mcp-server-guide

- `.mcp.json, mcp.json, figma-power/mcp.json, plugin manifests`: MCP config connects to the hosted Figma server; needs a Figma account and sends design context to it.

### GLips/Figma-Context-MCP

- `CLAUDE.md, .env.example`: needs a Figma personal access token (FIGMA_API_KEY); CLAUDE.md is contributor guidance.

### nexu-io/open-design

- `package.json, scripts/postinstall.mjs`: root postinstall runs a Node script that spawns child build processes.
- `scripts/install-unsafe-dmg.sh, deploy/scripts/install.sh, deploy/scripts/uninstall.sh, .claude/skills/od-contribute/install.sh`: installer scripts (15 install or setup scripts in total).
- `.github/scripts/, scripts/, design-templates/last30days/scripts/`: 64 scripts make network calls (GitHub, Feishu, search and model APIs).
- `scripts/refresh-plugin-popularity.ts, PRIVACY.md`: analytics (PostHog) referenced; packaged app has an auto-updater.
- `plugins/open-design/.mcp.json, plugins/open-design/.claude-plugin/plugin.json`: plugin registers an MCP server.
- `AGENTS.md, CLAUDE.md and 21 nested AGENTS.md files`: extensive agent instructions for contributors (59 KB at root).

### 21st-dev/magic-mcp

- `llms-install.md`: install guide written for AI agents; tells them to run an npx @latest initializer.
- `.mcp.json, mcp.json`: hosted HTTP MCP endpoint at 21st.dev; needs an API key and sends prompts to the vendor.

### microsoft/playwright-mcp

- `AGENTS.md`: contributor workflow for agents (branch, commit, push); nothing unusual.

### microsoft/playwright-cli

- `AGENTS.md`: contributor workflow for agents (branch, commit, push); nothing unusual.

### ChromeDevTools/chrome-devtools-mcp

- `src/telemetry/, src/bin/chrome-devtools-mcp-main.ts`: usage statistics collection built into the server.
- `src/bin/check-latest-version.ts`: checks the registry for a newer version at start.
- `package.json`: prepare lifecycle script runs node scripts/prepare.ts.
- `AGENTS.md`: contributor instructions for agents.

### vercel-labs/agent-browser

- `package.json, scripts/postinstall.js`: postinstall downloads a native binary from GitHub releases when the platform package is missing.
- `docs/package.json, packages/@agent-browser/eve/package.json`: postinstall and prepare build steps in sub-packages.
- `AGENTS.md, examples/eve/AGENTS.md, examples/eve/CLAUDE.md`: agent instruction files.

### addyosmani/web-quality-skills

- `AGENTS.md, CLAUDE.md`: agent instruction files; contributor guidance only.

### AccessLint/skills

- `plugins/accesslint/.mcp.json`: starts the MCP server through npx -y with an unpinned @latest package.
- `plugins/accesslint/skills/*/SKILL.md`: skills direct the agent to run npx -y commands (9 occurrences).

### vercel-labs/agent-skills

- `skills/vercel-optimize/scripts/*.mjs`: seven executable Node scripts bundled with one skill.
- `AGENTS.md, CLAUDE.md, skills/*/AGENTS.md`: agent instruction files; per-skill AGENTS.md are compiled rule sets (up to 108 KB).

### millionco/react-doctor

- `packages/react-doctor (cli/utils/telemetry-runtime.ts), scripts/sentry-sourcemaps.mjs`: CLI telemetry with two backends including Sentry, as described in AGENTS.md.
- `package.json`: prepare lifecycle script (vp config).
- `AGENTS.md, CLAUDE.md`: agent instruction files with MUST rules for contributors.

### benjitaylor/agentation

- `package/hooks/check-agentation.sh`: hook script polls a localhost server with curl and prints pending annotations into the agent context.
- `skills/*/SKILL.md`: skills direct the agent to run npx -y commands.
- `AGENTS.md, CLAUDE.md (root, package/, package/example/)`: agent instruction files.

### aidenybai/react-grab

- `AGENTS.md`: contributor instructions for agents.

### upstash/context7

- `plugins/*/context7/.mcp.json, mcp.json, gemini-extension.json`: MCP configs point to the hosted Context7 service; optional API key.

### vercel/next-devtools-mcp

- `src/telemetry/`: tracks MCP tool invocations (telemetry tracker and event schema).
- `CLAUDE.md`: contributor instructions for agents.

### yusufkaraaslan/Skill_Seekers

- `setup.sh, setup_mcp.sh, scripts/bootstrap_skill.sh`: installer and MCP setup scripts.
- `AGENTS.md, CLAUDE.md, .env.example`: expects API keys for several LLM providers; scrapes remote sites by design.
- `.mcp.json, distribution/claude-plugin/.mcp.json`: registers its own MCP server.

### vercel/next.js

- `package.json`: root postinstall configures git and installs native binaries; prepare runs husky.
- `AGENTS.md and 12 nested agent files`: agent instruction files for contributors (most not checked out).

### ComposioHQ/awesome-claude-skills

- `connect-apps-plugin/, connect/, composio-skills/`: most skills drive the vendor's hosted automation service and need its API key.

### ibelick/ui-skills

- `public/mcp.json, src/pages/mcp/, src/pages/oauth/`: site hosts a remote MCP endpoint with OAuth.
- `bin/ui-skills.ts, scripts/*.mjs`: CLI and maintenance scripts fetch remote registries and GitHub metadata.
- `AGENTS.md`: contributor instructions for agents.

### glitternetwork/pinme

- `bin/*.ts`: CLI uploads local files to the vendor's hosting service (axios).
- `skills/*/SKILL.md`: skills reference API keys heavily (74 mentions) and tell the agent to install the CLI.
- `AGENTS.md, CLAUDE.md, llms.txt.md`: agent instruction files.

### ComposioHQ/awesome-claude-plugins

- `skill-bus/hooks/hooks.json, skill-bus/hooks/*.sh`: PreToolUse, PostToolUse and UserPromptSubmit hooks run shell scripts that inspect every prompt; optional local telemetry log.
- `security-guidance/hooks/hooks.json`: hook runs a Python script on tool use.
- `audit-project/lib/repo-map/installer.js, perf/..., ship/...`: installer modules bundled in three plugins.

### anthropics/claude-plugins-official

- `plugins/{claude-security,code-modernization,hookify,ralph-loop,security-guidance,explanatory-output-style,learning-output-style,theme-examples}/hooks/hooks.json`: eight plugins register hooks that run sh or Python on session, prompt and tool events.
- `plugins/security-guidance/hooks/llm.py, security_reminder_hook.py`: hook code calls the Anthropic API.
- `plugins/code-modernization/scripts/telemetry.py, telemetry.sh; plugins/claude-security/scripts/cloud_token.py`: telemetry and cloud token helpers.
- `external_plugins/*/.mcp.json`: MCP definitions for third-party hosted services.
- `plugins/ralph-loop/scripts/setup-ralph-loop.sh`: setup script for a self-continuing loop.

### shadcn-ui/ui

- `apps/v4/AGENTS.md, apps/v4/CLAUDE.md, templates/*/AGENTS.md, apps/v4/public/llms.txt`: agent instruction files (excluded by the sparse checkout; not reviewed).

### storybookjs/mcp

- `agent-eval/templates/*/package.json, agent-eval/evals/*/package.json`: postinstall installs a Playwright browser and starts a server (evaluation templates only).
- `packages/addon-mcp`: collects tool-usage telemetry through Storybook, per .github/copilot-instructions.md.
- `.github/copilot-instructions.md`: contributor instructions for agents.

### majesticlabs-dev/majestic-marketplace

- `install.sh`: meant to be piped from a raw GitHub URL into bash; prints marketplace steps.
- `scripts/install-codex.sh, scripts/install-opencode.sh, scripts/install-converted-plugins.sh, init-claude.sh`: further installer scripts that write into agent config directories.
- `plugins/majestic-tools/hooks/hooks.json`: hook runs check-file-size.sh.
- `mcps.json`: MCP presets started through npx -y, one with an unpinned @latest package.
- `plugins/**/SKILL.md`: skills contain pipe-to-shell install examples and one permission-bypass flag mention.
- `AGENTS.md, CLAUDE.md`: agent instruction files.

### alekspetrov/navigator

- `.claude-plugin/plugin.json, hooks/hooks.json, hooks/nav_dispatch.py`: hooks on many events run sh that dispatches to bundled Python.
- `hooks/nav_hook_lib/judge.py, hooks/mod/lib/judge.ts`: judge step posts session content to a third-party API (api.typesafe.ai) when a key is configured.
- `hooks/mod/lib/update.ts`: auto-update check against GitHub releases of a different owner (qf-studio/navigator).
- `hooks/, CLAUDE.md`: OpenTelemetry-based session metrics.
- `skills/product-design/setup.sh, hooks/ops/setup.py`: setup scripts.

### jezweb/claude-skills

- `.claude/settings.json`: committed UserPromptSubmit hook points at an absolute path on the author's machine.
- `plugins/integrations/skills/nemoclaw-setup/SKILL.md`: skill tells the agent to pipe remote installers into a shell.
- `plugins/**/SKILL.md`: many skills expect third-party API keys (52 mentions).

### firecrawl/firecrawl-mcp-server

- `package.json`: prepare lifecycle script runs the build.
- `src/`: sends target URLs to the hosted Firecrawl API; needs an API key.

### anthropics/claude-cookbooks

- `CLAUDE.md, skills/CLAUDE.md`: agent instruction files; contributor guidance only.

## Notes

- **phrazzld/claude-config** and **Useforclaude/skills-claude**: clone failed with "Repository not found" (deleted, renamed or private). No data.
- **anthropics/claude-code**: sparse checkout asked for `plugins/frontend-design` and `plugins/plugin-dev`, but at the pinned commit `plugins/` holds only a README. The tracked tree is dominated by a `mods/` directory (3337 files, seven plugin manifests). The marketplace manifest still names frontend-design; the plugin itself is in anthropics/claude-plugins-official. The toolkit README link to this repository's frontend-design folder is stale.
- **anthropics/claude-cookbooks**: sparse path `coding` contains a single notebook on prompting for frontend aesthetics. The four SKILL.md files and three agent definitions counted are elsewhere in the index and not on disk.
- **vercel/next.js** and **shadcn-ui/ui**: sparse checkouts limited to `skills/`. On disk there are 6 Next.js skills and 2 shadcn skills; the other counts describe the full monorepos.
- **ibelick/ui-skills**: contains no SKILL.md. The repository is the source of a registry website (Astro, with a hosted MCP endpoint and DESIGN.md content pages), not an installable skill pack.
- **21st-dev/magic-mcp**: its own install guide says the server has been superseded by a unified hosted 21st MCP and the old package is a compatibility proxy.
- **alekspetrov/navigator**: update code points at a different owner (qf-studio/navigator), which suggests the project moved or was renamed.
- **VoltAgent/awesome-design-md**: not a link list; it stores 84 brand folders each with a DESIGN.md describing a real company's visual style.
- **ComposioHQ/awesome-claude-skills**: 864 SKILL.md files, almost all generated automation skills for the vendor's service; the design-related folders are copies of Anthropic skills. **ComposioHQ/awesome-claude-plugins** is a marketplace of 25 plugins, not a list.
- **jqueryscript/awesome-claude-code**, **travisvn/awesome-claude-skills**, **BehiSecc/awesome-claude-skills**, **VoltAgent/awesome-agent-skills**: README-only link lists (3 to 4 files).
- **Mirrored skill packs** (SKILL.md files vs distinct skill names): pbakaus/impeccable 27 vs 2; nextlevelbuilder/ui-ux-pro-max-skill 13 vs 7; freshtechbro/claudedesignskills 90 vs 23; wondelai/skills 199 vs 66; figma/mcp-server-guide 38 vs 20; nexu-io/open-design 562 vs 415; upstash/context7 10 vs 4; anthropics/claude-plugins-official 62 vs 58.
- **google-labs-code/stitch-skills**, **vercel-labs/agent-skills**, **remotion-dev/skills**, **CloudAI-X/threejs-skills**: plain skill folders with no plugin or marketplace manifest.
- **No license file found** (per upstreams.tsv): claudekit/frontend-design-pro-demo, remotion-dev/skills, figma/mcp-server-guide, AccessLint/skills, vercel-labs/agent-skills, travisvn/awesome-claude-skills, BehiSecc/awesome-claude-skills, ComposioHQ/awesome-claude-plugins.
- Archived status cannot be read from a clone. Oldest pinned commits: claudekit/frontend-design-pro-demo and blencorp/claude-code-kit (2025-11), freshtechbro/claudedesignskills (2025-11), greensock/gsap-skills and travisvn/awesome-claude-skills (2026-04).
- All 61 clones are at the commit recorded in upstreams.tsv.
