# Licensing review B (upstreams.tsv data rows 32-63)

This is an engineering review of license files and metadata as found in the pinned clones. It is not legal advice. Anything DesignKit actually ships that derives from an upstream should be checked by a person, and by a lawyer where flagged.

Method: read-only inspection of the clones under `D:\Projects\DesignKit-research\upstream\`. For every repo I read the root license file header and copyright line, searched all `package.json` / `plugin.json` / `marketplace.json` / `pyproject.toml` files for a license field, read the first 25 lines of every `SKILL.md` for a `license:` key, and searched the root README and CONTRIBUTING for license statements. Non-standard license files were read in full. Standard MIT files were identified from the title, copyright line, the opening of the grant and a byte size in the usual 1080-1100 range; they were not diffed word for word against the SPDX text. Apache-2.0 files were identified from the title block and size (about 11.1-11.5 kB). Paths below are relative to each clone.

Verdict meanings: `REUSE-OK` permissive and clean; `REUSE-WITH-CONDITIONS` usable if the stated conditions are met; `IDEAS-ONLY` do not copy or closely paraphrase; `LINK-ONLY` a tool, MCP server or list with nothing to incorporate (the license is still recorded).

## Summary table

| Repo | Commit | License as found | License file path(s) | Copyright holder | Conflicts | Verdict |
|---|---|---|---|---|---|---|
| vercel-labs/agent-browser | f70fe8d918 | Apache-2.0 | `LICENSE` (+ third-party: MPL-2.0 axe-core, MIT SVGL, MIT Stageshow) | Vercel Inc., 2025 | None; bundled third-party code, logos and fonts | LINK-ONLY |
| lackeyjb/playwright-skill | dd47a6a023 | MIT | `LICENSE` | lackeyjb, 2025 | None | REUSE-OK |
| addyosmani/web-quality-skills | afa8da9421 | MIT | `LICENSE` | Addy Osmani, 2026 | None | REUSE-OK |
| AccessLint/skills | 87d9349f42 | No license file; "MIT" claimed in README and manifests | none | not stated | Claim without license text | IDEAS-ONLY |
| vercel-labs/agent-skills | 5a37a6329f | No license file; "MIT" claimed in README, 4 of 9 skills, 2 sub-packages | none | not stated | Claim without license text; 5 skills carry no claim at all | IDEAS-ONLY |
| millionco/react-doctor | b6ba66ef42 | Custom "Modified MIT" (no SPDX id; `SEE LICENSE IN LICENSE`) | `LICENSE`, 3 identical package copies | Million Software, Inc., 2026 | Not open source: AI-training/eval use and paid hosting need written permission | IDEAS-ONLY |
| benjitaylor/agentation | 0e3236eb1a | Labelled PolyForm-Shield-1.0.0; file text is a short custom non-compete licence, not the canonical PolyForm text | `LICENSE`, `mcp/LICENSE`, `package/LICENSE` (identical) | Benji Taylor, 2026 | Label and text disagree; source-available | IDEAS-ONLY |
| aidenybai/react-grab | c695bdbaea | MIT | `LICENSE`, 2 identical package copies | Aiden Bai, 2025 | None | LINK-ONLY |
| upstash/context7 | 4bd22b292a | MIT | `LICENSE` + 8 per-package copies | Upstash, Inc., 2021 (one example: 2026) | None | LINK-ONLY |
| vercel/next-devtools-mcp | 1b212fcfcd | MIT | `LICENSE` | Vercel, Inc., 2025 | None | LINK-ONLY |
| yusufkaraaslan/Skill_Seekers | 4aed91194d | MIT | `LICENSE` | Yusuf Karaaslan, 2025 | None in repo; its output is scraped third-party docs | LINK-ONLY |
| vercel/next.js (sparse: `skills/`) | 3266b88b4e | MIT | `license.md` | Vercel, Inc., 2025 | None | REUSE-OK |
| ComposioHQ/awesome-claude-skills | be2a406907 | No root license file; README says Apache-2.0; per-skill mix of Apache-2.0, Anthropic proprietary, an "AGPL-3.0" label, and nothing | 9 x `<skill>/LICENSE.txt` (Apache-2.0), 4 x `document-skills/*/LICENSE.txt` (proprietary) | Anthropic for the 13 licensed skills; otherwise not stated | Multiple | IDEAS-ONLY |
| CloudAI-X/threejs-skills | 0e181866f0 | MIT | `LICENSE` | CloudAI-X, 2026 | None | REUSE-OK |
| ibelick/ui-skills | 995847c9bd | MIT | `LICENSE` | Julien Thibeaut, 2026 | None; contains third-party brand design write-ups and digests of other publishers' skills | REUSE-WITH-CONDITIONS |
| glitternetwork/pinme | 7822b05016 | MIT | `LICENSE` | PINME, 2025 | None | LINK-ONLY |
| hesreallyhim/awesome-claude-code | ef0e930f58 | CC-BY-NC-ND-4.0 (one-paragraph statement, not the full legal code) | `LICENSE` | hesreallyhim, 2026 | Non-commercial, no derivatives | LINK-ONLY |
| jqueryscript/awesome-claude-code | 5f425db139 | CC0-1.0 | `LICENSE` | dedication, no holder | Bundled Claude Code logo image is not the list author's to dedicate | LINK-ONLY |
| travisvn/awesome-claude-skills | 1da55aa810 | No license file, no statement | none | not stated | All rights reserved | LINK-ONLY |
| BehiSecc/awesome-claude-skills | adf99015a0 | No license file, no statement | none | not stated | All rights reserved | LINK-ONLY |
| VoltAgent/awesome-agent-skills | e299ea59df | MIT | `LICENSE` | VoltAgent, 2025 | None | LINK-ONLY |
| ComposioHQ/awesome-claude-plugins | c511c77b6e | No license file anywhere; README says MIT; 4 plugin manifests say MIT | none | not stated | Claim without text; redistributes Anthropic-authored skills without their license files | IDEAS-ONLY |
| anthropics/claude-plugins-official | 0fbfda5a91 | Apache-2.0 at root and in 46 plugin folders; one proprietary plugin; 10 external plugin stubs with no license | `LICENSE`, `plugins/*/LICENSE`, `external_plugins/{discord,fakechat,imessage,telegram}/LICENSE`, `plugins/claude-security/LICENSE` (proprietary) | Not filled in (Apache appendix placeholder); Anthropic named as author in manifests | Per-plugin differences | REUSE-WITH-CONDITIONS |
| shadcn-ui/ui (sparse: `skills/`) | c1ead5c925 | MIT | `LICENSE.md` | shadcn, 2023 | None | REUSE-OK |
| storybookjs/mcp | 4589b69a08 | MIT | `LICENSE` | Storybook contributors, 2023 | None | LINK-ONLY |
| phrazzld/claude-config | FAILED | not reviewed | - | - | - | see Open questions |
| majesticlabs-dev/majestic-marketplace | 04e97708c2 | PolyForm-Noncommercial-1.0.0 by reference (9-line stub, full terms only by URL) | `LICENSE` | Majestic Labs LLC, 2025 | Non-commercial; stub narrower than the licence it names | IDEAS-ONLY |
| alekspetrov/navigator | 540fcc7a87 | MIT | `LICENSE` | Aleks Petrov, 2025-2026 | None | REUSE-OK |
| jezweb/claude-skills | 1260fa7439 | MIT | `LICENSE` | Jeremy Dawes (Jezweb), 2025 | None | REUSE-OK |
| firecrawl/firecrawl-mcp-server | 7782a1ef0c | MIT | `LICENSE` | vrknetha, 2025 | None | LINK-ONLY |
| Useforclaude/skills-claude | FAILED | not reviewed | - | - | - | see Open questions |
| anthropics/claude-cookbooks (sparse: `coding/`) | 8ad5de647d | MIT | `LICENSE` | Anthropic, 2023 | None | REUSE-OK |

Counts: REUSE-OK 8, REUSE-WITH-CONDITIONS 2, IDEAS-ONLY 7, LINK-ONLY 13, not reviewed 2.

Standard obligations referred to below:

- MIT: may modify, redistribute and use commercially. Keep the copyright notice and the permission notice in all copies or substantial portions. No copyleft, no express patent grant, no trademark grant.
- Apache-2.0: may modify, redistribute and use commercially. Give recipients a copy of the license, mark modified files as changed, keep existing copyright/patent/trademark/attribution notices, and carry forward any NOTICE file. Express patent grant with termination on patent suit. Section 6 gives no trademark rights. No copyleft.

## vercel-labs/agent-browser

- `LICENSE` is Apache-2.0; the appendix line reads "Copyright 2025 Vercel Inc.". No root NOTICE file. `package.json` and nine platform packages declare `Apache-2.0`; README badge and License section agree. None of the 12 `SKILL.md` files carries a license key, so the root license governs them.
- Third-party material: `cli/src/native/a11y/` ships axe-core under MPL-2.0 (file-level copyleft) plus its own third-party list; `docs/src/components/landing/compat/assets/` has vendor logo SVGs (OpenAI, Claude, Cursor, Gemini) taken from SVGL under MIT, which covers the files and not the trademarks; `docs/src/components/stageshow/vendor/` is an adapted MIT kit (Benji Taylor, 2026) whose NOTICE says third-party marks are not licensed; Geist `.ttf` files in `docs/` with no font license file next to them.
- Rights: modify yes, redistribute yes, commercial yes, under the Apache-2.0 obligations above.
- Verdict LINK-ONLY: it is a CLI. If any skill text were ever adapted, Apache-2.0 conditions apply and none of the third-party folders should be touched.

## lackeyjb/playwright-skill

- `LICENSE`: MIT, "Copyright (c) 2025 lackeyjb". `license: MIT` in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `skills/playwright-skill/package.json` and the skill frontmatter. README and CONTRIBUTING agree.
- No third-party material found. MIT obligations. Verdict REUSE-OK.

## addyosmani/web-quality-skills

- `LICENSE`: MIT, "Copyright (c) 2026 Addy Osmani". `license: MIT` in all 6 skill frontmatters and both plugin manifests. README agrees.
- Content is guidance built on public web standards and metrics; no bundled assets. MIT obligations. Verdict REUSE-OK.

## AccessLint/skills

- No LICENSE, COPYING or NOTICE file anywhere in 143 files. The README License section is the single word MIT; `.claude-plugin/marketplace.json` and `plugins/accesslint/.claude-plugin/plugin.json` declare `"license": "MIT"`. No copyright line anywhere, so the MIT notice requirement cannot even be satisfied as written. `.gitmodules` exists but is empty.
- Rights: modify, redistribute, commercial all unclear. A manifest field signals intent but there is no license text and no named holder.
- Verdict IDEAS-ONLY until upstream adds a license file.

## vercel-labs/agent-skills

- No license file in 445 files. README License section says MIT. Frontmatter `license: MIT` appears in 4 of 9 skills (composition-patterns, react-best-practices, react-native-skills, react-view-transitions). The other five, including `web-design-guidelines` and `writing-guidelines`, have no license key. Root `package.json` is private with no license field; two sub-packages declare MIT.
- Third-party material: `skills/web-design-guidelines/references/command.md` is a pinned snapshot from a different repository (vercel-labs/web-interface-guidelines), whose license was not reviewed here. Five `.zip` skill bundles were not opened.
- Rights: unclear for the same reason as AccessLint, and weaker for the five unmarked skills.
- Verdict IDEAS-ONLY. This is the repo most relevant to DesignKit in this batch that has no license text.

## millionco/react-doctor

- `LICENSE` is titled "Modified MIT License", Copyright (c) 2026 Million Software, Inc.; the three package copies are byte-identical. It is the MIT text followed by a rider requiring prior written permission for (1) using the software, source or derivatives as training, fine-tuning or evaluation data or as input to any automated pipeline that improves an ML or AI system, and (2) selling it or offering it as a paid, hosted or managed product whose value comes substantially from it. Seven `package.json` files say `SEE LICENSE IN LICENSE`. No SPDX identifier fits. README has no license statement.
- Rights: modify yes, redistribute yes with notice, commercial restricted, AI-related use restricted. Not OSI-style open source and not compatible with relicensing text under plain MIT.
- Verdict IDEAS-ONLY. It is a linter and can be linked, but none of its 17 skills or rule text should be reused. See Open questions on the AI-input clause.

## benjitaylor/agentation

- `LICENSE` (identical in `mcp/` and `package/`) is headed "PolyForm Shield License 1.0.0", Copyright (c) 2026 Benji Taylor, and both published `package.json` files declare `PolyForm-Shield-1.0.0`. The body is not the canonical PolyForm Shield text: it is an MIT-shaped grant (use, copy, modify, distribute) with three conditions (no competing product or service, keep notices, include the license) and a pointer to the PolyForm site. No patent clause.
- Rights: modify yes, redistribute yes with the license attached, commercial yes except competing uses, where "competes" is undefined in the file. Which text governs, the short file or the licence it names, is unclear.
- Verdict IDEAS-ONLY. Source-available; a free design plugin could plausibly be argued to compete with a design-feedback tool.

## aidenybai/react-grab

- `LICENSE` MIT, "Copyright (c) 2025 Aiden Bai"; identical copies in `packages/grab` and `packages/react-grab`; three packages declare MIT; README and CONTRIBUTING agree. Geist font files in `apps/website/public/fonts/` have no font license beside them.
- MIT obligations. Verdict LINK-ONLY (browser tool; one small skill, nothing to incorporate).

## upstash/context7

- Root `LICENSE` MIT, "Copyright (c) 2021 Upstash, Inc."; eight further copies, all MIT with the same holder (one example dated 2026, two differ by whitespace only). 15 `package.json` files declare MIT; one of 10 skills has `license: MIT`. README agrees.
- The service returns third-party library documentation at runtime; that content is not covered by this license. Verdict LINK-ONLY.

## vercel/next-devtools-mcp

- `LICENSE` MIT, "Copyright (c) 2025 Vercel, Inc."; `package.json` MIT; README agrees. Geist `.woff` files appear only in a test fixture.
- Verdict LINK-ONLY (MCP server).

## yusufkaraaslan/Skill_Seekers

- `LICENSE` MIT, "Copyright (c) 2025 Yusuf Karaaslan"; `pyproject.toml` has `license = {text = "MIT"}` and the MIT classifier; the Claude plugin manifest says MIT; README badge and section agree. `.gitmodules` points `api/configs_repo` at a separate configs repository (not cloned, not reviewed).
- The tool's purpose is converting third-party documentation sites and repositories into skills. Its own code is MIT; anything it generates inherits the source site's terms, and `configs/` names specific third-party products as scrape targets.
- Verdict LINK-ONLY. Do not use it to generate DesignKit content from sites whose terms have not been checked.

## vercel/next.js

- Sparse checkout. Root `license.md` is MIT, "Copyright (c) 2025 Vercel, Inc.". `skills/.claude-plugin/plugin.json` declares `"license": "MIT"` with author "Next.js Team". None of the 30 `SKILL.md` files (six skills under `skills/`, the rest under `.agents/` and `.claude/`) has a license key, so the root license applies. The readme has no separate license statement.
- The many other license paths in the TSV belong to parts of the monorepo that are not checked out. Next.js and Vercel names and logos are trademarks and are not licensed by MIT.
- Verdict REUSE-OK for `skills/` content, with the MIT notice.

## ComposioHQ/awesome-claude-skills

- No root license file. The README carries an Apache-2.0 badge and states the repository is Apache-2.0 while adding that individual skills may differ. A README statement is not a grant for the roughly 850 skills that have no license of their own.
- Per-skill files: nine top-level skills (artifacts-builder, brand-guidelines, canvas-design, internal-comms, mcp-builder, skill-creator, slack-gif-creator, theme-factory, webapp-testing) each carry an identical Apache-2.0 `LICENSE.txt`; these are copies of Anthropic's example skills. Four `document-skills/*/LICENSE.txt` files are Anthropic's proprietary terms, opening "© 2025 Anthropic, PBC. All rights reserved.", and their frontmatter says `Proprietary`. `twitter-algorithm-optimizer/SKILL.md` declares `AGPL-3.0` in frontmatter with no license file. 22 other top-level folders, including `composio-skills/` with 833 generated skill folders, have no license at all.
- Third-party material: `canvas-design/canvas-fonts/` holds 54 `.ttf` files with per-family OFL texts (27 OFL files present). `brand-guidelines` describes a real company's brand.
- Rights: clear only for the nine Apache-2.0 folders, which are better taken from their original source; no for the document skills (redistribution outside Anthropic's service terms is not granted); unclear for the rest.
- Verdict IDEAS-ONLY for the repository as a whole.

## CloudAI-X/threejs-skills

- `LICENSE` MIT, "Copyright (c) 2026 CloudAI-X". README agrees. No manifest files and no license keys in the 13 skills, so the root license applies. 15 files, no bundled assets.
- Verdict REUSE-OK with the MIT notice.

## ibelick/ui-skills

- `LICENSE` MIT, "Copyright (c) 2026 Julien Thibeaut"; `package.json` MIT; README agrees. The repo is the source of a registry website, CLI and MCP endpoint; it contains no `SKILL.md` files (the author's own skills live in a different repository, per the README).
- Third-party material: `src/content/design-md/` has 18 design-system write-ups named after real organisations (for example a national government system, a UN agency and several software vendors); one describes itself as derived from the official system. `src/data/agent-skills-digests.json` and related data files summarise skills published by other people. `public/fonts/InterVariable.woff2` is bundled without its OFL text. The MIT grant cannot extend to those brands' trade dress, to other publishers' skill text, or stand in for the font license.
- Rights for the author's own code and prose: MIT. For the items above: unclear.
- Verdict REUSE-WITH-CONDITIONS: only the author's own site code or prose, with the MIT notice; nothing from `src/content/design-md/`, the digests, or the font.

## glitternetwork/pinme

- `LICENSE` MIT, "Copyright (c) 2025 PINME"; `package.json` MIT. README has no license statement. `example/pinme-blog/` is a built static site that embeds a third-party blog theme with its own copyright header.
- Verdict LINK-ONLY (deployment CLI).

## hesreallyhim/awesome-claude-code

- `LICENSE` is a short statement, not the legal code: "licensed under Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International", © 2026 hesreallyhim, followed by a note that modified reuse requires contacting the maintainer. SPDX: CC-BY-NC-ND-4.0. The README has no license statement of its own.
- Rights: modify no (no derivatives may be shared), redistribute only verbatim, non-commercially, with attribution; commercial no.
- Verdict LINK-ONLY. Do not reproduce its categorisation, descriptions or CSV data; a hyperlink is fine.

## jqueryscript/awesome-claude-code

- `LICENSE` is the full CC0 1.0 Universal text. Three files in total. README has no license statement.
- Rights: effectively unrestricted for the list text; CC0 expressly excludes patent and trademark rights. `Claude Code Logo.webp` is a third-party brand asset the list author cannot dedicate.
- Verdict LINK-ONLY (awesome list); entry descriptions likely originate from the linked projects.

## travisvn/awesome-claude-skills

- Three files, no license file, and no license statement in the README. CONTRIBUTING only asks submitters to mention license information for their entries.
- All rights reserved by default. Verdict LINK-ONLY.

## BehiSecc/awesome-claude-skills

- Three files (README plus two sponsor images), no license file, no statement.
- All rights reserved by default. Verdict LINK-ONLY.

## VoltAgent/awesome-agent-skills

- `LICENSE` MIT, "Copyright (c) 2025 VoltAgent". README agrees. Four files; a link list only.
- Verdict LINK-ONLY. The MIT grant covers the list, not the linked skills.

## ComposioHQ/awesome-claude-plugins

- No license file in any of 394 files. README shows an MIT badge and says MIT, deferring to individual plugins. Only 4 plugin manifests (audit-project, perf, ship, skill-bus) declare MIT; the marketplace manifests and the other plugin manifests have no license field; none of the 23 `SKILL.md` files has a license key.
- Third-party material: `frontend-design`, `canvas-design`, `theme-factory` and `artifacts-builder` are Anthropic-authored skills (the frontend-design manifest names Anthropic as author) repackaged without the `LICENSE.txt` and without the license frontmatter line that the originals carry. Apache-2.0 requires the license to travel with copies, so the repo's MIT claim over this material is not reliable. Several manifests credit "Community" or another individual as author.
- Rights: unclear throughout.
- Verdict IDEAS-ONLY. Where the underlying work is Anthropic's, use the original source and its license instead.

## anthropics/claude-plugins-official

- Root `LICENSE` is Apache-2.0 with the appendix placeholder left unfilled ("Copyright [yyyy] [name of copyright owner]"), so no copyright line exists to preserve at root. The README says to see each plugin for its license.
- Per plugin: 41 folders under `plugins/` have a `LICENSE` byte-identical to the root; `plugins/theme-examples/LICENSE` and the four `external_plugins/{discord,fakechat,imessage,telegram}/LICENSE` files are also Apache-2.0 with minor formatting differences; six `package.json` files declare Apache-2.0. `plugins/frontend-design/` has the Apache-2.0 `LICENSE` plus `skills/frontend-design/LICENSE.txt` (Apache-2.0 without the appendix), and the skill frontmatter points at that file; its manifest names Anthropic as author and has no license field.
- Exceptions: `plugins/claude-security/LICENSE` is proprietary ("Copyright (c) 2026 Anthropic, PBC. All rights reserved."): internal use with Anthropic products only, no distribution, no use with non-Anthropic products; its manifest says `SEE LICENSE IN LICENSE` and its `NOTICE.md` records MITRE CWE terms. Ten `external_plugins/` folders (asana, context7, firebase, github, gitlab, laravel-boost, linear, playwright, serena, terraform) contain only MCP configuration stubs and no license. `plugins/code-modernization/assets/vendor/` bundles Mermaid under MIT.
- Rights for Apache-2.0 plugins: modify, redistribute and commercial yes, with the Apache obligations (license copy, change notices, keep notices; no NOTICE file exists for these). Patent grant included. Anthropic and Claude names are not licensed.
- Verdict REUSE-WITH-CONDITIONS: only from folders that carry an Apache-2.0 license; include the Apache-2.0 text and a statement of changes for anything adapted, attribute Anthropic, and exclude `claude-security` and the unlicensed external stubs entirely. Apache-2.0 material can be included in an MIT-licensed project but keeps its own license; it does not become MIT.

## shadcn-ui/ui

- Sparse checkout. `LICENSE.md` MIT, "Copyright (c) 2023 shadcn"; root `package.json` MIT; README agrees. Neither of the two skills under `skills/` has a license key, so the root license applies.
- Third-party notes: `skills/shadcn/assets/` includes shadcn logo PNGs (brand assets; MIT does not grant trademark use). One reference file says it was distilled from several named public design systems; that is synthesis of ideas, but any DesignKit text should still be written independently.
- Verdict REUSE-OK with the MIT notice; leave the logo images alone.

## storybookjs/mcp

- `LICENSE` MIT, "Copyright (c) 2023 Storybook contributors"; eight manifests and packages declare MIT; README agrees. A few source files note that they were adapted from other open-source projects (MCP-UI, the MCP apps spec, Storybook itself) without restating those licenses.
- Verdict LINK-ONLY (MCP server and addon).

## phrazzld/claude-config

- Clone FAILED; no directory exists. Not reviewed.

## majesticlabs-dev/majestic-marketplace

- `LICENSE` is a nine-line stub: "Copyright (c) 2025 Majestic Labs LLC", "Licensed under the Polyform NonCommercial License 1.0.0", a sentence limiting use to personal, non-commercial purposes, and a URL for the full terms. The full license text is not in the repo. README agrees. No manifest declares a license and none of the 169 `SKILL.md` files has a license key. SPDX by reference: PolyForm-Noncommercial-1.0.0.
- The stub's "personal" wording is narrower than the named licence, which also permits some organisational non-commercial use; which one controls is unclear.
- Third-party material: `plugins/majestic-experts/experts/` has 23 persona files named after real, living authors and practitioners, and at least one skill credits a published book and another author's skill as its inspiration.
- Rights: modify and redistribute only for non-commercial purposes; commercial no. DesignKit is free, but it is MIT-licensed, which permits downstream commercial use, so nothing from here can be included.
- Verdict IDEAS-ONLY.

## alekspetrov/navigator

- `LICENSE` MIT, "Copyright (c) 2025-2026 Aleks Petrov"; `.claude-plugin/plugin.json` MIT; README badge and section agree. No license keys in the 34 skills. No bundled fonts or brand assets found; `.agent/` holds the author's own project notes, including quotations from a product changelog.
- Verdict REUSE-OK with the MIT notice.

## jezweb/claude-skills

- `LICENSE` MIT, "Copyright (c) 2025 Jeremy Dawes (Jezweb)"; README badge and section agree. Plugin and marketplace manifests have no license field; one of 63 skills has `license: MIT`; one template `pyproject.toml` says MIT. No conflicting statements.
- Third-party notes: one checklist says it was adapted from an earlier audit methodology without naming a license; several skills target named commercial platforms (trademarks only). No fonts or datasets beyond a CSV template.
- Verdict REUSE-OK with the MIT notice.

## firecrawl/firecrawl-mcp-server

- `LICENSE` MIT, "Copyright (c) 2025 vrknetha" (an individual handle, not the company); `package.json` MIT; README agrees. The README reproduces a sample tool response containing UniProt data marked CC BY 4.0.
- The server scrapes arbitrary sites at runtime; returned content carries the source site's terms. Verdict LINK-ONLY.

## Useforclaude/skills-claude

- Clone FAILED; no directory exists. Not reviewed.

## anthropics/claude-cookbooks

- Sparse checkout with one notebook, `coding/prompting_for_frontend_aesthetics.ipynb`. Root `LICENSE` MIT, "Copyright (c) 2023 Anthropic"; CONTRIBUTING confirms contributions are MIT. `pyproject.toml` has no license field. No per-directory license.
- Verdict REUSE-OK with the MIT notice. The notebook's prompt text is MIT-licensed expression, so adaptation needs attribution; the research originality rules still say not to copy it into findings.

## Open questions

1. `phrazzld/claude-config` and `Useforclaude/skills-claude` failed to clone and have no verdict. Treat as IDEAS-ONLY/unknown until a clone succeeds.
2. AccessLint/skills, vercel-labs/agent-skills and ComposioHQ/awesome-claude-plugins claim MIT in a README or manifest but ship no license text and name no copyright holder. Is a manifest field enough to rely on? Safer: ask upstream to add a LICENSE file, or keep to IDEAS-ONLY.
3. vercel-labs/agent-skills: five skills, including the design guidelines skill, have no license claim at all, and the bundled guidelines snapshot comes from a separate repository whose license was not checked.
4. millionco/react-doctor forbids, without written permission, using its source as input to automated pipelines that improve AI systems or as evaluation data. Does having research agents read the clone, or publishing findings that describe it, fall within that clause? A person should decide whether the clone should be kept and whether written permission is wanted.
5. benjitaylor/agentation: the license file is labelled PolyForm Shield 1.0.0 but contains different, shorter text. Which governs, and would DesignKit count as competing?
6. majesticlabs-dev/majestic-marketplace: the stub limits use to personal non-commercial purposes while naming a licence with broader non-commercial permissions, and the full text is not in the repo.
7. anthropics/claude-plugins-official: the root Apache-2.0 appendix copyright line is an unfilled placeholder. What attribution line should DesignKit use if it adapts an Apache-2.0 plugin (for example frontend-design), and should DesignKit carry a NOTICE or third-party-licenses file for Apache-2.0 material inside an MIT repo?
8. ComposioHQ/awesome-claude-skills: README says Apache-2.0 for the repo, but there is no root license file, four folders are Anthropic-proprietary, and one skill is labelled AGPL-3.0 in frontmatter only. Whether the README statement licenses the 833 generated connector skills is unresolved.
9. ibelick/ui-skills: are the brand-named design-system write-ups and the digests of other publishers' skills something the repo owner can license under MIT? Assumed not.
10. Fonts bundled without license text next to them (Geist in agent-browser, react-grab and next-devtools-mcp fixtures; Inter in ui-skills). Not relevant unless DesignKit ships fonts, which it should not copy from these repos.
11. MIT files were identified from header, copyright line and size, not a full-text diff against SPDX. If any MIT repo becomes a real source of adapted text, diff its license file first; react-doctor shows that an MIT-looking header can carry a rider.
12. Sparse checkouts (next.js, shadcn-ui/ui, claude-cookbooks) were reviewed only for the directories present plus root files.
