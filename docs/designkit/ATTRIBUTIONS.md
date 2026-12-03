# Attributions

## Third-party content in DesignKit

One skill adapts third-party material. Everything else in `plugins/designkit/` was written for this project. The whole plugin is released under the MIT licence in `LICENSE`, and the adapted material is used under the licences below, with the required notices carried in the skill itself.

The repository owner approved rebuilding the creative-direction skill from reusable sources on 2026-11-30, after two benchmark rounds showed the from-scratch version did not beat Claude Code's built-in guidance.

| File in DesignKit | Source repository and commit | Source licence | What was taken | Changes made | Notice carried |
|---|---|---|---|---|---|
| `skills/creative-direction/SKILL.md` | anthropics/claude-plugins-official at `0fbfda5a91`, `plugins/frontend-design/skills/frontend-design/SKILL.md` | Apache-2.0 | Design-lead framing, subject grounding, plan then check against generic defaults, list of common generated looks, guidance on page opening, type, structure, motion, critique and writing | Condensed, reordered, reworded, merged with the two sources below | `skills/creative-direction/references/notices.md`: attribution, statement of changes, full licence text |
| `skills/creative-direction/SKILL.md` | Dammyjay93/interface-design at `2f9be32068`, `.claude/skills/interface-design/SKILL.md` | MIT, Copyright (c) 2026 Damola Akinleye | Person, task and feeling questions; four-part subject exploration; hierarchy through weight and color; swap, squint, signature and token tests | Condensed, reworded, extended beyond product interfaces | Same file: copyright notice and full licence text |
| `skills/creative-direction/SKILL.md` | pbakaus/impeccable at `e133001fee`, `.claude/skills/impeccable/reference/new-work.md` | Apache-2.0, Copyright 2025 Paul Bakaus | Deciding what is already true, four color strategies, light or dark from a described scene, full-commitment build guidance | Condensed, reworded, all tool-specific instructions removed | Same file: attribution, statement of changes, full licence text. Its NOTICE file covers material not used here. |

Rules that applied, and apply to any future adaptation:

- Only sources with a `REUSE-OK` or `REUSE-WITH-CONDITIONS` verdict in LICENSE_AUDIT.md, re-read at the pinned commit.
- Notices travel inside the skill directory in `references/notices.md`, so they stay attached when a skill is installed alone.
- The pair is listed in `research/originality-allow.txt`, so the originality check still fails on any unattributed overlap.
- No bundled assets, fonts, datasets or brand material from any source. Text only.

## Standards and public references

DesignKit refers by name to public standards and web platform features. These are facts and specifications, not incorporated text:

- Web Content Accessibility Guidelines (WCAG) 2.2, W3C. Success criteria are cited by number. Thresholds such as contrast ratios and target sizes are taken from the standard.
- WAI-ARIA Authoring Practices, W3C. Widget keyboard and role expectations are summarized in original wording.
- Core Web Vitals thresholds (LCP, CLS, INP), as published by Google.
- CSS, HTML and Web API features as specified by the W3C and WHATWG.
- The OKLCH color space, from the CSS Color specifications and the Oklab work by Björn Ottosson.
- The Design Tokens Community Group draft format, mentioned as an interchange option.

## Acknowledgements

The projects below were studied during research (pinned commits in SOURCE_INVENTORY.md). Reading them shaped the understanding of what helps and what does not. No text from them is used, and naming them here does not imply endorsement by their authors.

Design and direction: Anthropic's frontend-design skill and frontend aesthetics cookbook, Impeccable (Paul Bakaus), UI/UX Pro Max (nextlevelbuilder), Taste Skill (Leonxlnx), Interface Design (Damola Akinleye), Make Interfaces Feel Better (Jakub Krehel), Bencium marketplace, DESIGN.md (Google Labs), Stitch Skills (Google Labs).

Motion: Emil Kowalski's skills, Design Motion Principles (Kyle Zantos), GSAP Skills (GreenSock).

UX and engineering: Wondelai skills, Vercel agent skills, shadcn/ui skills, Jeffallan's Claude skills, Claude Code Kit (blencorp).

Quality: AccessLint skills, Web Quality Skills (Addy Osmani), Playwright MCP and CLI (Microsoft), Chrome DevTools MCP, agent-browser (Vercel Labs), Anthropic's webapp-testing skill.

The public resource directory in the root README links to all of these so people can use them directly.

## The resource directory

The root `README.md` is a list of links and short original descriptions of third-party tools. Product names and trademarks belong to their owners. Inclusion is not an endorsement by or of those projects.

## Research files

Files under `research/findings/` describe upstream projects in the researchers' own words for audit purposes. They quote at most a short identifying phrase per project and contain no substantial upstream text.
