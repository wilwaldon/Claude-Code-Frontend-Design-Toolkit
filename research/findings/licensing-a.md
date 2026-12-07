# Licensing review A (upstreams rows 2-32)

**This is an engineering review, not legal advice.** It records what the files in each pinned clone say. It does not decide what is lawful; anything listed under "Open questions" needs a human or a lawyer.

Scope: the first 31 data rows of `research/upstreams.tsv` (`vercel-labs/skills` through `ChromeDevTools/chrome-devtools-mcp`). No row in this range is marked FAILED.

Method and limits:

- Read-only. Evidence comes from files in `D:\Projects\DesignKit-research\upstream\<owner>__<repo>` plus read-only `git ls-tree` / `git show` on the pinned commit where a checkout was sparse.
- A license was identified from the file's own text: title line, grant wording, copyright line, length and a content hash to group identical copies. MIT files were all about 1.1 KB with the standard title and grant; Apache-2.0 files were 201-202 lines with the standard header, except where noted. I did not diff every license body word for word against the canonical SPDX text.
- Manifests checked: every `package.json`, `plugin.json`, `marketplace.json`, `skill.json`, `server.json`, `Cargo.toml`, `pyproject.toml` outside `.git` and `node_modules`, and the `license:` frontmatter line of every `SKILL.md`.
- Not done: no text-similarity comparison between a "based on" skill and its source; no check of what upstream repositories outside this list are licensed under; no check of the hosted services' terms of use.
- Rule applied: no license file in the tree means all rights reserved, whatever a README or badge says.

Verdict key: `REUSE-OK`, `REUSE-WITH-CONDITIONS`, `IDEAS-ONLY`, `LINK-ONLY` as defined in the task brief.

## Summary table

| Repo | Commit | SPDX / license as found | License file path(s) | Copyright holder | Conflicts | Verdict |
|---|---|---|---|---|---|---|
| vercel-labs/skills | 281623211e | MIT | `LICENSE`, `ThirdPartyNoticeText.txt` | 2026 Vercel, Inc. | None | LINK-ONLY |
| anthropics/claude-code | 8dc5794cac | None (proprietary, all rights reserved) | `LICENSE.md` | Anthropic PBC | frontend-design plugin is no longer in this repo | IDEAS-ONLY |
| pbakaus/impeccable | e133001fee | Apache-2.0, plus MPL-2.0 and OFL-1.1 parts | `LICENSE`, `NOTICE.md`, `cursor-plugin/LICENSE` | 2025 Paul Bakaus | One manifest says MIT; five say "SEE LICENSE IN LICENSE" | REUSE-WITH-CONDITIONS |
| nextlevelbuilder/ui-ux-pro-max-skill | 8dcc92c197 | MIT; one skill folder carries Apache-2.0 text | `LICENSE`, `.claude/skills/ui-styling/LICENSE.txt`, `cli/assets/skills/ui-styling/LICENSE.txt` | 2024 Next Level Builder | `ui-styling` frontmatter says MIT, its LICENSE.txt is Apache-2.0 with an unfilled copyright line | REUSE-WITH-CONDITIONS |
| Leonxlnx/taste-skill | 952435f63a | MIT; bundled assets under CC0, ISC, MIT, CC BY, CC BY-SA, Unsplash License | `LICENSE` | 2026 Leonxlnx | None in the text; assets carry other terms | REUSE-WITH-CONDITIONS |
| Dammyjay93/interface-design | 2f9be32068 | MIT | `LICENSE` | 2026 Damola Akinleye | None (manifests have no license field) | REUSE-OK |
| jakubkrehel/make-interfaces-feel-better | 6d9f2f1df1 | MIT | `LICENSE` | 2026 Jakub Krehel | None (README and frontmatter silent) | REUSE-OK |
| claudekit/frontend-design-pro-demo | 756b8d9961 | None | None in tree | Not stated | README says MIT; frontmatter points to a LICENSE.txt that does not exist | IDEAS-ONLY |
| bencium/bencium-marketplace | 00261c116a | MIT | `LICENSE`, `eu-ai-act-reviewer/skills/eu-ai-act-reviewer/LICENSE` | 2026 bencium.io (root); 2026 Bencium Limited (one skill) | One plugin is stated to be based on an Apache-2.0 Anthropic skill, no notice carried; one skill distilled from a book | REUSE-WITH-CONDITIONS |
| anthropics/skills | e4bb5d960d | Apache-2.0 per skill; no root license | `skills/*/LICENSE.txt` (18 of 19 skills), `THIRD_PARTY_NOTICES.md` | 2026 Anthropic, PBC in 13 files; unfilled placeholder in 4; no copyright line in 1 | No root LICENSE; `doc-coauthoring` has none; three variants of the license text | REUSE-WITH-CONDITIONS |
| google-labs-code/design.md | db977b3c1d | Apache-2.0 | `LICENSE` | Unfilled placeholder | No license field in either package.json | REUSE-WITH-CONDITIONS |
| VoltAgent/awesome-design-md | fcc7028493 | MIT | `LICENSE` | 2026 VoltAgent | License covers analyses of 84 real companies' visual identities that the repo says it does not own | IDEAS-ONLY |
| blencorp/claude-code-kit | d1b17ed60a | MIT | `LICENSE` | 2025 Claude Code Infrastructure Contributors | None | REUSE-OK |
| greensock/gsap-skills | aed9cfd327 | MIT | `LICENSE` | 2026 GreenSock | None | REUSE-OK |
| emilkowalski/skills | cdc447ac47 | MIT | `LICENSE` | 2026 Emil Kowalski | None (README silent, plugin.json says MIT) | REUSE-OK |
| freshtechbro/claudedesignskills | 1da73febff | MIT file; Apache-2.0 declared elsewhere | `LICENSE`, `.claude/skills/skill-creator/LICENSE.txt`, `.factory/skills/skill-creator/LICENSE.txt` | 2025 Claude Skills Project | Root LICENSE and README say MIT; marketplace.json, MARKETPLACE.md and CLAUDE.md say Apache-2.0 | IDEAS-ONLY |
| kylezantos/design-motion-principles | 4a9ca879f2 | MIT | `LICENSE` | 2026 Kyle Zantos | Content is a distillation of three named designers' courses and articles | IDEAS-ONLY |
| remotion-dev/skills | 10b5cd071d | None | None in tree | Not stated | No license anywhere; package.json is `private` with no license field | IDEAS-ONLY |
| aboul3ata/lazyweb-skill | 6e653280d7 | MIT | `LICENSE` | 2026 Lazyweb | None (package.json has no license field) | LINK-ONLY |
| wondelai/skills | 436074a615 | MIT | `LICENSE` | 2025 Wondel.ai sp. z o.o. | README states the underlying frameworks belong to the book authors and publishers | IDEAS-ONLY |
| google-labs-code/stitch-skills | 39e9ba2941 | Apache-2.0 | `LICENSE` | Unfilled placeholder | None | REUSE-WITH-CONDITIONS |
| Jeffallan/claude-skills | 8ad1b687ec | MIT | `LICENSE`, `plugin/LICENSE` | Year 2025, no holder named | Copyright line has no name | REUSE-OK |
| figma/mcp-server-guide | b87e166152 | None | None in tree | Not stated (author field: Figma) | No license; README points to Figma brand usage rules for the icons | IDEAS-ONLY |
| GLips/Figma-Context-MCP | c083d65c7e | MIT | `LICENSE` | 2025 Graham Lipsman | None | LINK-ONLY |
| figma/code-connect | 53f3c81df9 | MIT | `LICENSE` | 2024 Figma | Test-fixture package.json files say ISC (scaffold defaults); the real package says MIT | LINK-ONLY |
| nexu-io/open-design | 556ccc524a | Apache-2.0 root; about 90 nested MIT/Apache files with other holders | `LICENSE` plus nested files listed below | 2026 Open Design contributors (root) | 153 brand design systems with no per-folder license; 155 of 169 skills have no license field; unlabelled font binaries | IDEAS-ONLY |
| 21st-dev/magic-mcp | 6b5299e8a8 | ISC | `LICENSE` | 2026 21st.dev | None | LINK-ONLY |
| magicuidesign/mcp | 97a48faefb | MIT | `LICENSE.md` | Magic UI (no year) | None | LINK-ONLY |
| microsoft/playwright-mcp | 5acc195d2e | Apache-2.0 | `LICENSE` | Microsoft Corporation | None | LINK-ONLY |
| microsoft/playwright-cli | 0083b63cac | Apache-2.0 | `LICENSE` | Microsoft Corporation | None | LINK-ONLY |
| ChromeDevTools/chrome-devtools-mcp | b4a7e6b498 | Apache-2.0 | `LICENSE` | Unfilled placeholder | None | LINK-ONLY |

Counts: REUSE-OK 6, REUSE-WITH-CONDITIONS 7, IDEAS-ONLY 9, LINK-ONLY 9.

General obligations referred to below:

- **MIT / ISC**: may modify, redistribute and use commercially. Obligation: keep the copyright notice and the permission notice in all copies or substantial portions. No patent grant, no copyleft, no trademark grant.
- **Apache-2.0**: may modify, redistribute and use commercially. Obligations (section 4): give recipients a copy of the license, mark modified files as changed, retain copyright/patent/trademark/attribution notices, and reproduce the contents of any NOTICE file. Express patent grant with termination on patent suit (section 3). No trademark rights (section 6). Not copyleft. Apache-2.0 material can be included in an MIT project, but that material stays under Apache-2.0 and DesignKit would need to ship the Apache text and notices alongside it.

## vercel-labs/skills

- `LICENSE`: MIT, "Copyright (c) 2026 Vercel, Inc.". `package.json` `"license": "MIT"`. README badge and License section both say MIT. Consistent.
- `ThirdPartyNoticeText.txt` lists five bundled npm dependencies (MIT and ISC).
- Five `SKILL.md` files, none with a license field; the one shipped skill is `skills/find-skills`.
- Rights: modify yes, redistribute yes, commercial yes, keep notice. No patent grant, no copyleft.
- Verdict: LINK-ONLY. It is an installer CLI; nothing to incorporate.

## anthropics/claude-code

- `LICENSE.md` is a single line: "All rights reserved", with use subject to Anthropic's Commercial Terms of Service. No open-source grant.
- The clone is a sparse checkout that asks for `plugins/frontend-design` and `plugins/plugin-dev`, but at the pinned commit the tree's `plugins/` holds only `README.md`. That README and the root README state the plugins are now developed in `anthropics/claude-plugins-official`; `.claude-plugin/marketplace.json` installs them from that repository by git reference.
- So **the frontend-design plugin is not in this repository at this commit**. The seven `mods/*/.claude-plugin/plugin.json` files have no license field.
- Supplementary, outside this file's scope: the local clone of `anthropics/claude-plugins-official` (commit 0fbfda5a91) has `plugins/frontend-design/LICENSE` with Apache-2.0 text and an unfilled copyright placeholder, and `plugins/frontend-design/skills/frontend-design/LICENSE.txt`, byte-identical to the copy in `anthropics/skills` (Apache-2.0 terms, appendix and copyright line absent). The other licensing reviewer should treat that repo as the authority for the plugin.
- Rights for this repo: modify no, redistribute no, commercial use only under Anthropic's terms.
- Verdict: IDEAS-ONLY.

## pbakaus/impeccable

- `LICENSE`: Apache-2.0, "Copyright 2025 Paul Bakaus". `cursor-plugin/LICENSE` is byte-identical.
- `NOTICE.md` (a NOTICE file in substance): two platform reference files are distilled from ehmo's `platform-design-skills` (MIT); the browser extension ships Albert Sans and Alumni Sans under OFL-1.1; `extension/walks/consent-rules.js` embeds DuckDuckGo's autoconsent under MPL-2.0, and the notice says the whole of that file is MPL. `ui/component-review/fonts` also holds JetBrains Mono with its OFL text.
- Manifests: root `package.json`, `Cargo.toml` and `cursor-plugin/.cursor-plugin/plugin.json` say Apache-2.0; five `cli/platform-packages/*/package.json` say "SEE LICENSE IN LICENSE"; `plugin/.grok-plugin/plugin.json` says **MIT**, which conflicts with everything else. 20 `SKILL.md` files say Apache 2.0; 7 generated or fixture copies have no field.
- README: Apache 2.0, and states the project started from Anthropic's frontend-design skill (itself Apache-2.0).
- Rights: modify yes, redistribute yes, commercial yes, patent grant yes, no trademark rights, not copyleft except the one MPL file (file-level copyleft).
- Verdict: REUSE-WITH-CONDITIONS. Conditions: keep the Apache-2.0 text, the Paul Bakaus copyright and the relevant NOTICE entries with anything adapted; mark changes; do not take the MPL file, the fonts, or the two ehmo-derived reference files without their own notices. Simplest path for an MIT project is to adapt ideas only and avoid carrying Apache obligations at all.

## nextlevelbuilder/ui-ux-pro-max-skill

- `LICENSE`: MIT, "Copyright (c) 2024 Next Level Builder". `skill.json`, `.claude-plugin/plugin.json`, `cli/package.json`, `stack/package.json` all say MIT. README says MIT.
- `SKILL.md` frontmatter: 8 say MIT, 5 have no field (`brand`, `slides`, `ui-ux-pro-max` and their CLI copies).
- Conflict: `.claude/skills/ui-styling/` (and its copy under `cli/assets/`) has frontmatter `license: MIT` and author `claudekit`, but ships a `LICENSE.txt` that is Apache-2.0 with the copyright line left as the template placeholder. That file is byte-identical to the placeholder Apache file in `anthropics/skills` document skills, and the folder contains a `canvas-fonts` directory with the same 54 font files and 27 OFL texts as Anthropic's `canvas-design`. This looks like third-party material relabelled.
- Third-party data: `data/phosphor-icons-upstream.json` (Phosphor icon metadata), `google-fonts.csv` (Google Fonts catalogue metadata), and 147 CSV files of palettes, font pairings and style rules whose provenance is not documented.
- Rights for the MIT parts: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-WITH-CONDITIONS. Conditions: MIT notice for anything taken from the core skill; exclude `ui-styling` and the fonts entirely; treat the CSV datasets as ideas-only because their origin is unstated (and the research brief already forbids reproducing palettes and pairing tables).

## Leonxlnx/taste-skill

- `LICENSE`: MIT, "Copyright (c) 2026 Leonxlnx". Two manifests say MIT; README badge and License section agree. The single `SKILL.md` has no license field.
- Third-party assets are documented per file in credits files: `skills/taste-skill/assets/icons/demo/icons-credits.json` (928 entries: 462 CC0-1.0, 432 ISC, 34 MIT; most brand logos flagged `"trademark": true`, sourced from gilbarbara/logos), `assets/ui/icons/icons-credits.json`, and three photo credits files listing Unsplash License, CC0, CC BY 2.0/4.0 and CC BY-SA 3.0/4.0 items. `examples/v2/CREDITS.md` lists Wikimedia Commons photographs under CC BY-SA.
- Rights for the instruction text: modify yes, redistribute yes, commercial yes, keep notice. The assets are not MIT: CC BY-SA is share-alike, the Unsplash License is not an open-source license, and company logos are trademarks regardless of the SVG's copyright license.
- Verdict: REUSE-WITH-CONDITIONS. Conditions: MIT notice for adapted text; take no images, icons or logos.

## Dammyjay93/interface-design

- `LICENSE`: MIT, "Copyright (c) 2026 Damola Akinleye". README: MIT. Two manifests and the `SKILL.md` have no license field, which is silence rather than conflict.
- No bundled fonts or third-party attributions found.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-OK.

## jakubkrehel/make-interfaces-feel-better

- `LICENSE`: MIT, "Copyright (c) 2026 Jakub Krehel". README has no license statement; no manifests; `SKILL.md` has no license field.
- 12 files, no bundled third-party material.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-OK.

## claudekit/frontend-design-pro-demo

- No license file in the working tree or in `git ls-tree` at the pinned commit.
- README has a "License" heading with the single word MIT. Both `SKILL.md` copies have frontmatter "Complete terms in LICENSE.txt", and no such file exists. That frontmatter string matches Anthropic's skills, which suggests the skill was derived from one of them without carrying its license.
- `.claude-plugin/plugin.json` and `marketplace.json` have no license field.
- Rights: modify unclear, redistribute unclear, commercial unclear. A README word is not a license grant with terms.
- Verdict: IDEAS-ONLY.

## bencium/bencium-marketplace

- Root `LICENSE`: MIT, "Copyright (c) 2026 bencium.io". `eu-ai-act-reviewer/skills/eu-ai-act-reviewer/LICENSE`: MIT, "Copyright (c) 2026 Bencium Limited" (different holder name, same license). README: MIT. None of 20 manifests or 17 `SKILL.md` files has a license field.
- `bencium-impact-designer` is described in `marketplace.json`, its `plugin.json` and the README as based on Anthropic's frontend design skill. That source is Apache-2.0; no Apache text, notice or change statement is carried.
- `typography/skills/typography/SKILL.md` states its rules are distilled from Matthew Butterick's *Practical Typography*, a copyrighted book.
- `emotion-statusline` cites Anthropic research as its basis (ideas, not text).
- Rights for original parts: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-WITH-CONDITIONS. Conditions: MIT notice; treat `bencium-impact-designer` and `typography` as ideas-only.

## anthropics/skills

Repo level:

- **No root LICENSE file.** README says many skills are open source under Apache 2.0 and that the docx, pdf, pptx and xlsx skills "are also open source (Apache 2.0)". `.claude-plugin/marketplace.json` has no license field.
- `THIRD_PARTY_NOTICES.md` (46 KB) covers imageio (BSD-2-Clause), FFmpeg (GPL-3.0), Pillow (MIT-CMU/HPND) and about 30 font families under OFL-1.1.
- Three distinct `LICENSE.txt` variants exist:
  - 13 skills: full Apache-2.0 text with "Copyright 2026 Anthropic, PBC." in the appendix.
  - 4 skills (docx, pdf, pptx, xlsx): full Apache-2.0 text with the appendix copyright line left as the template placeholder.
  - 1 skill (frontend-design): Apache-2.0 terms only, 177 lines, ending at "END OF TERMS AND CONDITIONS"; no appendix and no copyright line.
- `doc-coauthoring` has no LICENSE.txt and no license frontmatter, so it has no license of its own.

Per skill requested:

| Skill | LICENSE.txt | Frontmatter `license` | Third-party / notes | Verdict |
|---|---|---|---|---|
| frontend-design | Apache-2.0 terms, no copyright line | "Complete terms in LICENSE.txt" | None bundled | REUSE-WITH-CONDITIONS |
| brand-guidelines | Apache-2.0, 2026 Anthropic, PBC | "Complete terms in LICENSE.txt" | Encodes Anthropic's own brand colours and type; Apache section 6 grants no trademark rights | IDEAS-ONLY |
| theme-factory | Apache-2.0, 2026 Anthropic, PBC | "Complete terms in LICENSE.txt" | 10 preset themes and a showcase PDF | REUSE-WITH-CONDITIONS |
| canvas-design | Apache-2.0, 2026 Anthropic, PBC | "Complete terms in LICENSE.txt" | `canvas-fonts/`: 54 font files, 27 OFL texts; IBM Plex Serif and Instrument Serif files have no OFL text beside them | REUSE-WITH-CONDITIONS (text only; no fonts) |
| web-artifacts-builder | Apache-2.0, 2026 Anthropic, PBC | "Complete terms in LICENSE.txt" | Shell scripts that pull third-party packages | REUSE-WITH-CONDITIONS |
| webapp-testing | Apache-2.0, 2026 Anthropic, PBC | "Complete terms in LICENSE.txt" | None bundled | REUSE-WITH-CONDITIONS |
| skill-creator | Apache-2.0, 2026 Anthropic, PBC | No license field | None noted | REUSE-WITH-CONDITIONS |

- Rights where Apache-2.0 applies: modify yes, redistribute yes, commercial yes, patent grant yes, no trademark rights, not copyleft. Obligations: ship the Apache text, keep notices, state changes.
- OFL-1.1 fonts may be redistributed only with their license and reserved-font-name rules; DesignKit should not bundle fonts.
- Repo verdict: REUSE-WITH-CONDITIONS, with brand-guidelines and doc-coauthoring as IDEAS-ONLY.

## google-labs-code/design.md

- `LICENSE`: Apache-2.0, 201 lines, appendix copyright line left as the template placeholder. No holder is named in the license file.
- Neither `package.json` (root `design-monorepo`, `packages/cli` published as `@google/design.md`) has a license field. README has a Disclaimer heading and no license section. `CONTRIBUTING.md` requires the Google CLA.
- Four `SKILL.md` files, no license field.
- Rights: modify yes, redistribute yes, commercial yes, patent grant yes, no trademark rights (the Google name and any "DESIGN.md" branding are not granted).
- Verdict: REUSE-WITH-CONDITIONS. The DESIGN.md format is an idea and can be supported freely; copying spec prose, examples or the linter rules would bring Apache obligations.

## VoltAgent/awesome-design-md

- `LICENSE`: MIT, "Copyright (c) 2026 VoltAgent". README: MIT. No manifests.
- Content: `design-md/` holds 84 folders named after real companies (Airbnb, Apple, BMW, Binance, Starbucks and others), each with a ~24 KB `DESIGN.md` of colour tokens, typography and component rules described as an analysis of that company's site, plus a stub README pointing to an external site. The repo README says the files are "extracted from real websites" and that the project does not claim ownership of any site's visual identity. Several entries name proprietary typefaces.
- The MIT license can only cover VoltAgent's own authorship. It cannot grant rights in the companies' trade dress, trademarks or proprietary fonts.
- Rights: modify/redistribute nominally yes for the prose; unclear for the brand material; trademark no.
- Verdict: IDEAS-ONLY. DesignKit should not ship or paraphrase brand-specific design systems.

## blencorp/claude-code-kit

- `LICENSE`: MIT, "Copyright (c) 2025 Claude Code Infrastructure Contributors". `cli/package.json`: MIT. README: MIT.
- README credits `diet103/claude-code-infrastructure-showcase` as inspiration; that repo's license was not checked here. 12 `SKILL.md` files, no license field.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-OK, with the caveat that the copyright holder is a collective name and the degree of reuse from the credited project is unknown.

## greensock/gsap-skills

- `LICENSE`: MIT, "Copyright (c) 2026 GreenSock". One `plugin.json` says MIT; all 8 `SKILL.md` files say `license: MIT`; README says MIT. Fully consistent.
- The MIT license covers the skill text only. The GSAP library is licensed separately; the skills and README state it is free including for commercial use since the Webflow acquisition, but that is a statement about a different work under its own terms. "GSAP" and "GreenSock" are brand names not granted by MIT.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-OK. Do not present adapted material as official GSAP guidance.

## emilkowalski/skills

- `LICENSE`: MIT, "Copyright (c) 2026 Emil Kowalski". `.claude-plugin/plugin.json`: MIT. README has no license section. 20 `SKILL.md` files, no license field.
- The author states the skills are based on his own professional experience; they are first-party. One skill description frames its bar as derived from his design philosophy, and the plugin is namespaced with his name.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: REUSE-OK. Avoid using the author's name in a way that implies endorsement.

## freshtechbro/claudedesignskills

- Root `LICENSE`: MIT, "Copyright (c) 2025 Claude Skills Project". README badge and License section: MIT.
- `.claude-plugin/marketplace.json` declares `"license": "Apache-2.0"` for all 27 plugin entries. `MARKETPLACE.md` says all plugins are Apache 2.0. `CLAUDE.md` says all skills are Apache 2.0. No Apache-2.0 license file exists at the root.
- `.claude/skills/skill-creator/` and `.factory/skills/skill-creator/` carry Apache-2.0 `LICENSE.txt` files with the unfilled placeholder and Anthropic's "Complete terms in LICENSE.txt" frontmatter: a copy of Anthropic's skill-creator.
- 88 other `SKILL.md` files have no license field.
- Rights: modify/redistribute/commercial are probably permitted under either license, but which one governs is unclear.
- Verdict: IDEAS-ONLY, because the repository contradicts itself. Both candidates are permissive, so a human could decide to comply with both sets of obligations; see Open questions.

## kylezantos/design-motion-principles

- `LICENSE`: MIT, "Copyright (c) 2026 Kyle Zantos". README: MIT. No manifests; `SKILL.md` has no license field.
- README Credits: the skill is "an interpretation and distillation" of courses, articles, talks and open-source work by Emil Kowalski, Jakub Krehel and Jhey Tompkins, and is not authored or endorsed by them. Reference files are named after each designer. One listed source is a paid course site.
- The MIT grant covers the author's own expression. It cannot license the underlying course material.
- Verdict: IDEAS-ONLY. Where the same ideas are wanted, prefer the first-party MIT repositories from two of those designers (`emilkowalski/skills`, `jakubkrehel/make-interfaces-feel-better`).

## remotion-dev/skills

- No license file in the working tree or at the pinned commit. `package.json` is `"private": true`, has no license field, and points to the main Remotion monorepo as its source. README has no license section. 14 `SKILL.md` files, none with a license field.
- One skill is about finding Remotion's own license terms, which signals that Remotion itself is under a company license rather than a standard open-source one; that was not examined here.
- Rights: modify unclear, redistribute unclear, commercial unclear.
- Verdict: IDEAS-ONLY.

## aboul3ata/lazyweb-skill

- `LICENSE`: MIT, "Copyright (c) 2026 Lazyweb". README: MIT. `package.json` has no license field. 16 `SKILL.md` files, no license field.
- The skills are a client for a hosted MCP service; README says data-bearing tools and usage limits depend on the account's plan. The service's terms are separate from the MIT license.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: LINK-ONLY. Useful only with the hosted service.

## wondelai/skills

- `LICENSE`: MIT, "Copyright (c) 2025 Wondel.ai sp. z o.o.". 22 manifests and all 199 `SKILL.md` files say MIT. Consistent on its face.
- README "Copyright & Disclaimer" section: the methodologies are "the intellectual property of their respective authors and publishers", followed by a long list of books and their authors (for the design-relevant skills: *Refactoring UI*, Apple's Human Interface Guidelines, *The Design of Everyday Things*, *Microinteractions*, web typography and others). It says the skills were written without copying the books, from public information and model knowledge. One source is stated as adapted under CC BY 4.0.
- Skill folders are named after the books (`refactoring-ui`, `ios-hig-design`, `design-everyday-things`, `web-typography`, and so on).
- The MIT license covers Wondel.ai's wording. The repository itself says it does not own the frameworks, and several sources are paid books.
- Verdict: IDEAS-ONLY.

## google-labs-code/stitch-skills

- `LICENSE`: Apache-2.0, 201 lines, appendix copyright line left as the template placeholder. Six manifests say Apache-2.0. 16 `SKILL.md` files have no license field. README has no license section and states the project "is not an officially supported Google product".
- Rights: modify yes, redistribute yes, commercial yes, patent grant yes, no trademark rights (Stitch, Google).
- Verdict: REUSE-WITH-CONDITIONS (Apache text, notices, change statements). Most content is specific to the Stitch service, so in practice there is little to adapt.

## Jeffallan/claude-skills

- `LICENSE` and `plugin/LICENSE` (identical): MIT, with the line "Copyright (c) 2025" and **no copyright holder named**. `marketplace.json`, `plugin.json` and `pyproject.toml` say MIT; all 72 `SKILL.md` files say MIT; README badge and License section say MIT.
- No bundled fonts or third-party notices found.
- Rights: modify yes, redistribute yes, commercial yes, keep notice (reproduce it exactly as written, and credit the repository by name and URL since the notice has no holder).
- Verdict: REUSE-OK.

## figma/mcp-server-guide

- No license file in the working tree or at the pinned commit. None of 7 manifests has a license field; `plugin.json` names Figma as author. 38 `SKILL.md` files, none with a license field.
- README closes by pointing to Figma's brand usage guidelines for the icons in the repo (two Figma logo SVGs at the root).
- Rights: modify unclear, redistribute unclear, commercial unclear; trademark no.
- Verdict: IDEAS-ONLY. Reference it by link in the DesignKit README; do not copy the skills.

## GLips/Figma-Context-MCP

- `LICENSE`: MIT, "Copyright (c) 2025 Graham Lipsman". `package.json`: MIT. README badge: MIT.
- Rights: modify yes, redistribute yes, commercial yes, keep notice.
- Verdict: LINK-ONLY (MCP server).

## figma/code-connect

- `LICENSE`: MIT, "Copyright (c) 2024 Figma". `cli/package.json`: MIT. README has no license section.
- 23 `package.json` files under `cli/src/**/__test__/` say ISC. They are test fixtures carrying the npm scaffold default, not a competing license for the project.
- Rights: modify yes, redistribute yes, commercial yes, keep notice. Figma trademarks not granted.
- Verdict: LINK-ONLY (tool).

## nexu-io/open-design

- Root `LICENSE`: Apache-2.0, "Copyright 2026 Open Design contributors". `package.json`: Apache-2.0. README: Apache-2.0, and says bundled skills and templates with their own LICENSE files "retain those licenses".
- Nested license files found (MIT unless noted), by holder:
  - `design-templates/`: Zara Zhang (34 folders), lewis (html-ppt), op7418 (guizang-ppt), Aster Atelier template contributors, Matt Van Horn (last30days) with a vendored component by Peter Steinberger.
  - `plugins/_official/examples/`: lewis (6), Zara Zhang (4), alchaincyf (11), nicobailon / Nico Bailon (2), and four WebGL examples whose license files credit Codrops authors and Three.js.
  - `plugins/community/`: Hallmark contributors, LearnPrompt.
  - `skills/`: Leonxlnx (13 folders, same file as taste-skill), GreenSock (8, same file as gsap-skills), Emil Kowalski (1), Matt Pocock (2), Matthew Blode, Vercel Labs (2), Lin Zhihuang, Jane (web-clone), a Motion.Lab-derived file, `frontend-design/LICENSE.txt` (Anthropic's Apache variant), `hatch-pet/LICENSE.txt` (Apache-2.0).
  - `apps/desktop/vendor/dom-to-pptx` (MIT), `tools/pack/resources/win/7zip/License.txt` (7-Zip terms, LGPL with restrictions).
- Gaps: only 33 of 169 `skills/` folders and 36 of 115 `design-templates/` folders have their own license file; 155 skill `SKILL.md` files have no license field. Whether the unlabelled ones are original to this project or imported is not determinable from the files.
- `design-systems/`: 153 folders, none with a license file, many named after real companies (Airbnb, Apple, BMW, Binance, Canva, Cisco, Coinbase, Discord and others). 150 manifests give the origin only as a curated bundled fixture; one cites a Cloudflare MIT package; one cites a GitHub repo. The set overlaps heavily with the VoltAgent company list.
- Fonts: 157 font files, 32 OFL texts. Several video-template folders hold hashed `.woff2` files with no license text beside them.
- Rights: for the root-licensed original code, Apache terms apply. For the aggregated third-party skills, each nested license applies. For brand design systems and unlabelled fonts, the repo cannot be assumed to hold the rights.
- Verdict: IDEAS-ONLY. Anything wanted from here should be traced to and taken from its original upstream under that upstream's license.

## 21st-dev/magic-mcp

- `LICENSE`: ISC, "Copyright (c) 2026 21st.dev". Four manifests say ISC. README has no license section. One `SKILL.md`, no field.
- Rights: modify yes, redistribute yes, commercial yes, keep notice. The server depends on a hosted service with its own terms.
- Verdict: LINK-ONLY (MCP server).

## magicuidesign/mcp

- `LICENSE.md`: MIT, "Copyright (c) Magic UI" (no year). `package.json`: MIT. README: MIT.
- The server reads the live Magic UI component registry; the components it returns are licensed by that separate project.
- Verdict: LINK-ONLY (MCP server).

## microsoft/playwright-mcp

- `LICENSE`: Apache-2.0, "Copyright (c) Microsoft Corporation." `package.json`: Apache-2.0. README has no license section.
- Rights: modify yes, redistribute yes, commercial yes, patent grant yes, no trademark rights.
- Verdict: LINK-ONLY (MCP server).

## microsoft/playwright-cli

- `LICENSE`: byte-identical to playwright-mcp's (Apache-2.0, Microsoft Corporation). `package.json`: Apache-2.0. Two `SKILL.md` files, no license field.
- Verdict: LINK-ONLY (tool). If a short usage note for the CLI is wanted in DesignKit, write it fresh from the tool's documented behaviour.

## ChromeDevTools/chrome-devtools-mcp

- `LICENSE`: Apache-2.0, 202 lines, appendix copyright line left as the template placeholder. Source files carry `@license` headers. Three manifests say Apache-2.0. 8 `SKILL.md` files, no license field. README has a Disclaimers section and no license section.
- `third_party/devtools-frontend` is a git submodule (empty in the clone) under its own BSD-style terms; a test snapshot tracks third-party notices for bundled npm dependencies.
- Rights: modify yes, redistribute yes, commercial yes, patent grant yes, no trademark rights (Chrome, Google).
- Verdict: LINK-ONLY (MCP server).

## Open questions

1. **anthropics/skills has no root LICENSE**, only per-skill files and a README sentence. Is a per-folder `LICENSE.txt` plus the README enough to rely on for the shared files (`spec/`, `template/`, `README.md`) and for `doc-coauthoring`, which has no license at all?
2. **frontend-design's LICENSE.txt has no copyright line and no appendix**, in both `anthropics/skills` and `anthropics/claude-plugins-official`. If DesignKit adapts it, what attribution line should be used? "Anthropic, PBC" is implied by sibling files but is not stated in that file.
3. **Four Anthropic document skills, google-labs-code/design.md, google-labs-code/stitch-skills, ChromeDevTools/chrome-devtools-mcp and the claude-plugins-official root** all leave the Apache copyright line as the unfilled template. The grant still reads as Apache-2.0, but the notice to preserve is undefined. Confirm how to attribute.
4. **Apache-2.0 material inside an MIT plugin.** If any Apache-licensed text is adapted (impeccable, Anthropic skills, Google repos), DesignKit must ship the Apache license, notices and change statements for those parts, and the repository would no longer be "MIT only". Decide whether to accept that or to keep all Apache sources at ideas-only. The second option is simpler and is what this review recommends by default.
5. **pbakaus/impeccable**: `plugin/.grok-plugin/plugin.json` says MIT while every other statement says Apache-2.0. Probably a stale manifest, but it is a contradiction in the repository; do not rely on the MIT statement.
6. **freshtechbro/claudedesignskills**: MIT file versus Apache-2.0 declarations. Would complying with both be acceptable, or should the author be asked to fix it? Until then it stays ideas-only.
7. **Derived-from-Apache relabelled as MIT**: `bencium-impact-designer` (stated as based on Anthropic's skill), `claudekit/frontend-design-pro-demo` (Anthropic-style frontmatter, no license) and `ui-ux-pro-max-skill`'s `ui-styling` folder (Apache file with MIT frontmatter, Anthropic's font set). I did not compare texts. If anything from these is wanted, someone should diff against Anthropic's originals first.
8. **Distillations of books and paid courses** (wondelai/skills, kylezantos/design-motion-principles, bencium `typography`): the authors assert no copying, and ideas are not protected, but structure and selection can be. Is "independent original writing informed by the same public ideas" sufficient distance, and should DesignKit avoid naming the books and authors in skill names?
9. **Brand design systems** (VoltAgent/awesome-design-md, nexu-io/open-design `design-systems/`): confirm the policy that DesignKit ships no file describing a named real company's visual identity, including as examples or test fixtures.
10. **ui-ux-pro-max-skill datasets**: 147 CSV files with no stated source. Even under MIT, is the repo able to license them? Treated as ideas-only here.
11. **Jeffallan/claude-skills**: MIT notice names no copyright holder. Is attribution by repository URL adequate?
12. **remotion-dev/skills and figma/mcp-server-guide**: first-party vendor skills published with no license. If DesignKit wants to interoperate, is linking and telling users to install the vendor's own skills the only safe route? This review assumes yes.
13. **Trademarks in the public README**: listing tools by name (Figma, Playwright, Chrome DevTools, GSAP, Remotion, Stitch) for identification is normally fine, but logos must not be copied and wording should not imply endorsement. Confirm the README wording.
14. **Coverage gap**: `anthropics/claude-plugins-official` holds the actual frontend-design plugin and is outside rows 2-32; make sure the second licensing review covers it.
