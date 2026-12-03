# Engineering findings: component architecture, styling systems, design-to-code, performance

Read on 2026-11-30 from the read-only clones under `DesignKit-research/upstream`. Instruction files were read directly; nothing was executed. Sizes are approximate line counts of instruction Markdown. License notes are observations only.

## vercel-labs/agent-skills

- **What it is**: Skill collection. Read: react-best-practices (70 rule files, about 8,000 lines), composition-patterns (8 rules, about 2,000 lines), react-view-transitions (332-line SKILL.md plus 5 references of 5-12 KB).
- **Strongest capabilities**: SKILL.md is a one-line-per-rule index, each rule is its own file with impact frontmatter and a wrong/right pair, and a build script compiles one AGENTS.md. Filename prefixes group rules into categories ranked by impact (waterfalls and bundle size first, micro-optimisations last), so the agent knows what to fix first. Composition-patterns argues that every boolean prop doubles the state space and replaces them with compound parts, explicit variant components and a provider that hides how state is stored; its React 19 rule is gated by a version warning. View-transitions requires each animation to state the spatial relationship it communicates.
- **Weaknesses**: React and Next.js only. The compiled AGENTS.md is about 112 KB, too large to load. Metadata says "40+ rules" while SKILL.md says 70. View-transitions pins browser and React minor versions.
- **License as observed**: `license: MIT` in each SKILL.md frontmatter and the README; no LICENSE file at the repository root.
- **Security notes**: None seen in the three skills read. Sibling deploy skills use tokens and network.
- **Opportunities for DesignKit**: Keep the index plus one-topic-per-file shape with impact ranking, but never ship a compiled monolith. Restate the composition ideas in framework-neutral terms (parts, slots, variants, state owner).

## vercel/next.js

- **What it is**: Six public skills in `skills/` (about 2,600 lines) plus about 25 internal contributor skills in `.agents/skills/`.
- **Strongest capabilities**: Audit mode is the default and fix mode needs an explicit request; every numbered step ends with a "Done" condition. The bundle skill separates build evidence from runtime claims and tells the agent to read the schema from the installed package instead of memory. The dev-loop skill states hard version floors and stops if they are not met.
- **Weaknesses**: Entirely Next.js 16-era and Turbopack specific; depends on `next analyze`, an external browser CLI and network installs of sibling skills. Dense prose.
- **License as observed**: `license.md` (MIT) at the root.
- **Security notes**: Skills tell the agent to install other skills with `npx skills add` from a URL and to install a global CLI.
- **Opportunities for DesignKit**: Adopt audit-by-default with explicit done criteria and the rule that source inspection alone yields hypotheses, not measurements.

## shadcn-ui/ui

- **What it is**: Two skills: `shadcn` (296-line SKILL.md, 6 rule files, 6 references, evals, about 3,300 lines) and a Radix-to-Base migration skill (about 2,700 lines).
- **Strongest capabilities**: Best project detection seen. A CLI call injected at skill load returns JSON with import aliases, RSC flag, Tailwind version, global CSS file, primitive base, icon library, package manager and installed components; each field maps to a concrete behaviour (which directive to add, which file to edit, which icon package to import). The workflow checks installed components before adding, reads added files afterwards, and refuses to guess a registry. Updates go through dry-run and diff; overwrite needs user approval. Rules forbid raw palette classes and manual dark overrides in favour of surface/foreground token pairs. The design-system-page reference asks for measured contrast per pair and pinned state matrices. `evals.json` lists checkable expectations per prompt.
- **Weaknesses**: Component names, preset codes and CLI flags are release-specific. Detection depends on running `npx shadcn@latest` (network, unpinned). Some rules are house style presented as correctness.
- **License as observed**: `LICENSE.md` (MIT).
- **Security notes**: SKILL.md uses load-time command injection and pre-approves three package-runner patterns in `allowed-tools`; it also tells the agent to fetch documentation URLs.
- **Opportunities for DesignKit**: Build the same context object by reading files only (package.json, lockfile, components.json, CSS entry, tsconfig paths), with no command execution.

## blencorp/claude-code-kit

- **What it is**: Installer CLI with 10 framework kits, core agents, commands and hooks; 126 files. The Tailwind kit is a 373-line SKILL.md plus three resources of about 55 lines each.
- **Strongest capabilities**: Each kit has a `kit.json` with a shell detect expression (dependency name in package.json or a config file) so only matching kits install. A per-skill rules fragment lists prompt keywords, intent regexes, path globs and content regexes; a UserPromptSubmit hook matches them and injects a skill suggestion.
- **Weaknesses**: Activation needs a hook that runs TypeScript through `npx tsx` after an `npm install` in the hooks folder. Tailwind content is a utility tutorial with raw palette classes, sibling-spacing utilities and per-class dark variants. It dates the v4 release in text and the React kit pins "18+".
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Hooks on prompt submit, post tool use and stop; shell detect commands; npm install inside the hooks directory.
- **Opportunities for DesignKit**: Keep the detect-signature idea as a table Claude evaluates by reading files; drop hooks.

## Jeffallan/claude-skills

- **What it is**: Plugin with 72 skills; frontend ones are react-expert, vue-expert, angular-architect, nextjs-developer (each a 100-160 line SKILL.md plus 5-7 references of 150-600 lines). There is no CSS or Tailwind skill.
- **Strongest capabilities**: A consistent routing table per skill with topic, reference file and a "load when" condition. Frontmatter records a version baseline and upstream docs, and the table tells the agent to read docs for the version the project pins. Workflows include a typecheck gate.
- **Weaknesses**: Persona framing and generic must/must-not lists add little. One class-migration reference is 1,119 lines. Baseline says React 18 while the body leads with React 19. Frontmatter uses many non-portable keys.
- **License as observed**: `LICENSE` (MIT) and `license: MIT` in frontmatter.
- **Security notes**: The plugin ships PreToolUse, PostToolUse, Stop and SessionStart hooks that run a bundled Python archive through `uv`.
- **Opportunities for DesignKit**: Use the "load when" column, with stricter size caps and no persona text.

## CloudAI-X/threejs-skills

- **What it is**: 13 skills, each capped near 500 lines (about 6,200 total).
- **Strongest capabilities**: States one target release at the top of every skill, lists the package versions it was checked against, and ends each skill with a mistakes list mapping outdated API to current API with the release that changed it.
- **Weaknesses**: Wholly version-pinned, including CDN URLs; it goes stale with each release. No routing between skills.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: None seen.
- **Opportunities for DesignKit**: Any version-sensitive note should carry a "verified against" stamp and a deprecated-to-current mapping, in a clearly separate file.

## majesticlabs-dev/majestic-marketplace

- **What it is**: Multi-plugin marketplace; read frontend-css-patterns (142 lines), frontend-performance (148), tailwind-styling (311).
- **Strongest capabilities**: The performance skill has an asset-scoping question (does every page need this?) and an audit loop per layout, asset and image, with Core Web Vitals bands. CSS patterns tells the agent to resolve DESIGN.md tokens before inventing values.
- **Weaknesses**: Tailwind skill is v3-era (JS config, JIT wording, raw palette classes, string-concatenated variants). CSS patterns hardcodes font suggestions.
- **License as observed**: `LICENSE` is Polyform NonCommercial 1.0.0. Treat as not reusable.
- **Security notes**: Root has install scripts; not read in depth.
- **Opportunities for DesignKit**: Write the asset-scoping check independently.

## jezweb/claude-skills

- **What it is**: Marketplace with 63 skills; read tailwind-theme-builder (414 lines plus assets) and design-system (229).
- **Strongest capabilities**: Explains the v4 chain from CSS variable to theme mapping to utility, with a troubleshooting list for the usual breakages, and pairs every surface with a foreground at stated contrast ratios.
- **Weaknesses**: Assumes Vite, React and shadcn; deletes a v3 config without checking; uses HSL where shadcn has moved to OKLCH.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Runs installs and a file deletion as routine steps.
- **Opportunities for DesignKit**: Explain the token-to-utility chain for both v3 and v4, chosen by detection, never by assumption.

## google-labs-code/stitch-skills

- **What it is**: Two plugins; read stitch-build react-components (109 lines plus validator) and shadcn-ui (326 lines plus about 1,900 lines of resources).
- **Strongest capabilities**: Phased workflow with a gate per phase, an anti-pattern list per phase, and an AST validator that fails components lacking a props type or containing hex colours. Asks the user before reusing or refreshing local design files.
- **Weaknesses**: Requires the Stitch MCP and a Google account. Mandates a `dark:` variant on every colour class. Heavy capitals and prohibitions. Overwrites a shared style-guide file per project.
- **License as observed**: `LICENSE` (Apache-2.0).
- **Security notes**: A bundled shell script downloads from URLs returned by the MCP; skills run npm install.
- **Opportunities for DesignKit**: Keep "extract tokens first, then build, then validate" as a tool-free checklist.

## figma/mcp-server-guide

- **What it is**: Plugin manifest plus 18 skills (about 3,900 lines of SKILL.md, plus references up to 920 lines) for Figma's remote MCP server.
- **Strongest capabilities**: Design-to-code is 28 lines: treat returned code as a non-interactive prototype, translate absolute positioning into project layout, search the project and installed libraries for matching components and tokens before writing markup, use the screenshot as target but never as an asset, and verify each asset. The library skill describes token collections by size tier with primitive-to-semantic aliasing and check-before-create idempotency.
- **Weaknesses**: Requires a Figma account; Starter or view seats get about six read calls a month, and Dev or Full seats on paid plans get per-minute limits. Canvas writing is announced as a future paid feature.
- **License as observed**: No LICENSE file seen.
- **Security notes**: The description says the skill is a "MANDATORY prerequisite", and the body asks the agent to pass skill names in a tool parameter for usage logging.
- **Opportunities for DesignKit**: A tool-agnostic design-to-code checklist that works from a screenshot or exported spec.

## GLips/Figma-Context-MCP

- **What it is**: MCP server (TypeScript) that fetches Figma REST data and simplifies it; two tools.
- **Strongest capabilities**: Reduces the node tree to layout and style essentials before it reaches the model.
- **Weaknesses**: Needs a Figma personal access token passed in config; subject to REST limits.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: PostHog telemetry is on by default with an opt-out flag and environment variables.
- **Opportunities for DesignKit**: Mention as optional input; never depend on it.

## figma/code-connect

- **What it is**: CLI and libraries mapping Figma components to code snippets.
- **Strongest capabilities**: Shows that a component-to-code map is what stops agents recreating existing components.
- **Weaknesses**: Organization or Enterprise plan with a full Design or Dev seat. The README says framework parsers are no longer maintained in favour of template files.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: None seen.
- **Opportunities for DesignKit**: A plain component inventory file gives the same reuse benefit without a seat.

## 21st-dev/magic-mcp

- **What it is**: Thin stdio proxy to a hosted MCP plus one 49-line skill. API key required; free tier allows search and two installs a day; paid components and AI generation are gated.
- **Strongest capabilities**: Tells the agent to adapt installed code to the project's tokens and folder layout.
- **Weaknesses**: All value is remote and account-bound.
- **License as observed**: `LICENSE` (ISC).
- **Security notes**: Sends prompts to a third-party server.
- **Opportunities for DesignKit**: None beyond the adapt-after-install rule.

## magicuidesign/mcp

- **What it is**: Small MCP server with two tools that list and fetch items from the live Magic UI registry. No key seen.
- **Strongest capabilities**: Tiny tool surface instead of one tool per category.
- **Weaknesses**: React, Tailwind and Motion only; network required.
- **License as observed**: `LICENSE.md` (MIT).
- **Security notes**: None seen.
- **Opportunities for DesignKit**: None direct.

## storybookjs/mcp

- **What it is**: MCP addon and library plus a Claude plugin with four skills. README says the code has moved into the main Storybook repository.
- **Strongest capabilities**: Serves the project's own component documentation and story list, so the agent reuses real components and previews changed stories.
- **Weaknesses**: Needs a running Storybook; this copy is superseded.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Uses Storybook telemetry, honouring its disable setting.
- **Opportunities for DesignKit**: If stories exist, read them as the component inventory.

## millionco/react-doctor

- **What it is**: CLI and lint plugins with four short skills (77-121 lines).
- **Strongest capabilities**: Deterministic rules grouped by category (accessibility, architecture, bundle size, correctness, design, performance, security, state and effects, server, plus library-specific sets) with a 0-100 score and a changed-files scope for regression checks.
- **Weaknesses**: React only; runs `npx ...@latest`.
- **License as observed**: "Modified MIT": prior permission needed for use as AI training or evaluation data and for resale as a service.
- **Security notes**: The skill tells the agent to curl a remote playbook and follow it, so behaviour can change without a reinstall. Telemetry is on by default.
- **Opportunities for DesignKit**: A static, in-repo review checklist by category; never fetch instructions at runtime.

## upstash/context7

- **What it is**: Hosted documentation lookup as MCP or CLI, with three small skills. Works without login at lower rate limits; a free key raises them.
- **Strongest capabilities**: Version-specific docs on demand, which is the right home for knowledge that goes stale.
- **Weaknesses**: Network and third-party index.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Skill suggests a global npm install; returned docs are untrusted text.
- **Opportunities for DesignKit**: Point to "the docs for the installed version" generically.

## vercel/next-devtools-mcp

- **What it is**: Thin connector to the dev-server MCP endpoint in Next.js 16+, plus a docs gateway that points at docs bundled inside the installed package.
- **Strongest capabilities**: Reading docs from `node_modules` guarantees a version match.
- **Weaknesses**: Next.js only.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Telemetry by default (tool counts, OS, hashed project ID), with an environment opt-out.
- **Opportunities for DesignKit**: Tell Claude to look for docs and type definitions shipped in installed packages.

## yusufkaraaslan/Skill_Seekers

- **What it is**: Python tool that converts docs sites, repositories and other sources into skills. Local agent mode needs no key; API mode needs a provider key.
- **Strongest capabilities**: None for output quality; it is a packaging pipeline.
- **Weaknesses**: Generated skills are scraped documentation, which conflicts with DesignKit's originality rules.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Setup scripts and Docker files present; not run.
- **Opportunities for DesignKit**: None.

## firecrawl/firecrawl-mcp-server

- **What it is**: MCP server for hosted scraping and search, about 34 tools. Keyless tier covers three tools; the rest need an account and credits.
- **Strongest capabilities**: Could capture a reference site for analysis.
- **Weaknesses**: Paid service; large tool surface.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: Sends URLs and content to a third party.
- **Opportunities for DesignKit**: None; out of scope for a skill-only plugin.

## addyosmani/web-quality-skills

- **What it is**: Six skills; read performance (399 lines plus 2 references) and core-web-vitals (228 lines plus 3 references of about 120-210 lines).
- **Strongest capabilities**: Separates five evidence types (field data, first-party monitoring, trace, lab run, static inspection) and forbids claiming a metric fails without runtime evidence; missing field data is "unavailable", never a pass. Bands at the 75th percentile: LCP 2.5 s and 4 s, INP 200 ms and 500 ms, CLS 0.1 and 0.25. Starting budget: page under 1.5 MB, compressed JS 300 KB, CSS 100 KB, above-fold images 500 KB, fonts 100 KB, third-party 200 KB, TTFB 800 ms, inlined critical CSS 14 KB, virtualise lists over 100 items.
- **Weaknesses**: Quick fixes include a Pages Router example. Speculation-rules timings are pinned to a browser version. Names specific MCP tool calls.
- **License as observed**: `LICENSE` (MIT).
- **Security notes**: None seen.
- **Opportunities for DesignKit**: Adopt the evidence hierarchy and present budgets as starting points to calibrate, in framework-neutral HTML and CSS terms.

## glitternetwork/pinme

- **What it is**: Deployment CLI (IPFS-style static hosting plus workers) with seven skills. Needs network and, for most features, an account.
- **Strongest capabilities / Weaknesses**: Not relevant to design quality. **License as observed**: `LICENSE` (MIT). **Security notes**: Skills drive uploads to a third party. **Opportunities for DesignKit**: None.

## Cross-cutting findings

- **Duplicated advice**: Core Web Vitals bands (majestic, web-quality); explicit image dimensions and priority hints for the LCP image; surface/foreground token pairs (shadcn, jezweb, stitch); typecheck before finishing (Jeffallan, stitch, shadcn); search for an existing component first (shadcn, Figma, 21st, Storybook).
- **Contradictions**: shadcn forbids manual `dark:` colour overrides; stitch-build requires `dark:` on every colour class and blencorp teaches it. shadcn forbids sibling-spacing utilities and raw palette classes; blencorp and majestic teach both. jezweb defines tokens in HSL, shadcn in OKLCH. Vercel discourages boolean props; shadcn and majestic rely on variant and size props (compatible only if variants are enumerations, not flags). Vercel warns against memoising simple values; Jeffallan's lists push memoisation broadly.
- **Outdated or fragile**: majestic Tailwind (v3 config, JIT); blencorp release-date notes; Jeffallan baseline mismatch; Code Connect parser APIs; this Storybook MCP repository; every `@latest` command; three.js and view-transition version pins.
- **External requirements**: Figma (seat and rate limits), Code Connect (Organization or Enterprise), 21st (key, paid tiers), Firecrawl (credits), Context7 (optional key), Stitch (Google account). Telemetry by default: Framelink, next-devtools-mcp, react-doctor.
- **Gaps nobody covers**: a framework-neutral component contract (anatomy, variants, full state set, controlled versus uncontrolled, keyboard and ARIA contract); three-tier token architecture explained outside one tool; theming beyond light and dark (density, contrast, brand); stack detection without running commands; non-React component models; a component inventory step for projects with no registry.

## Recommended original capabilities

1. **File-only stack detection**: a short procedure that reads package.json, lockfile, CSS entry, config files and component folders and outputs a context summary; every later skill depends on it.
2. **Component inventory before creation**: scan for existing components, stories and tokens and reuse them; this is the most repeated high-value rule upstream and nobody does it without a CLI.
3. **Framework-neutral component contract**: anatomy, enumerated variants instead of boolean flags, required states, controlled and uncontrolled behaviour, accessibility contract; fills the largest gap.
4. **Token architecture reference**: primitive, semantic and component tiers, surface/foreground pairing with contrast checks, theming by redefining semantic values; resolves the dark-mode contradiction.
5. **Styling-system adapters chosen by detection**: small separate files for plain CSS variables, Tailwind v3 and Tailwind v4, each with a "verified against" stamp, so stale knowledge is isolated.
6. **Evidence-first performance guidance**: evidence hierarchy, metric bands, starting budgets and an asset-scoping check, with static findings labelled as hypotheses.
7. **Design-to-code checklist without a service**: treat any design source as a prototype, map to project layout and tokens, never embed the screenshot, verify assets.
8. **Impact-ranked index with "load when" routing**: one-line rule index, one topic per file under the 250-line budget, no compiled monolith, and audit-by-default with explicit done criteria.
