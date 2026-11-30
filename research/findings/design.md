# Design findings: creative direction, type, color, layout, anti-generic detection, tokens

Scope: instruction files (SKILL.md, references, commands) of fifteen upstream sources at the pinned commits. Nothing was executed. All descriptions are paraphrase.

## anthropics/claude-code (`plugins/frontend-design`)

- **What it is**: Absent at the pinned commit (no `plugins/` directory), though the marketplace manifest names it. Identical copies live in `anthropics__claude-plugins-official` and `anthropics/skills`: one 71-line SKILL.md. Capabilities, weaknesses, opportunities: see next section.
- **License as observed**: repository `LICENSE.md` is "all rights reserved"; skill copies elsewhere carry Apache-2.0. Conflict for the licensing agents.
- **Security notes**: None seen.

## anthropics/skills

- **What it is**: Five skills: `frontend-design` (71 lines), `brand-guidelines` (73), `theme-factory` (59 plus ten short theme files and a PDF), `canvas-design` (129 plus bundled OFL fonts), `web-artifacts-builder` (73 plus two shell scripts).
- **Strongest capabilities**:
  - `frontend-design` casts the model as a studio lead whose client rejected templated work, then forces two passes: a compact plan (4–6 named colors, type roles, layout concept with ASCII wireframe, principles), an audit of that plan against "what I would produce for any similar prompt", revision, then code.
  - It names its model's current attractors precisely (cream + serif + terracotta; near-black + acid accent; broadsheet hairlines; identical-card SaaS kit; eyebrow/middle-dot/arrow chrome) and adds the clause that makes a ban list safe: the brief's words win; the list applies only to axes the brief left open.
  - "Structure is information": numbering, eyebrows and dividers must encode something true. Copy is design material.
  - `canvas-design` separates writing a design philosophy from executing it, then refines without adding.
- **Weaknesses**: No numeric scale, contrast or spacing rules beyond measure under 80 characters; no persistence. `brand-guidelines` and `theme-factory` are static palette/font lookups. `web-artifacts-builder` has one sentence of design advice and discourages early testing, contradicting `frontend-design`'s screenshot self-critique. `canvas-design` leans on superlatives.
- **License as observed**: Apache-2.0 `LICENSE.txt` per skill; OFL beside canvas fonts.
- **Security notes**: `canvas-design` asserts the user has already said the work is not good enough, a fabricated user statement used as a prompting device. `web-artifacts-builder` scripts install npm packages.
- **Opportunities for DesignKit**: Keep plan → self-audit → build and the "brief wins" clause; add a numeric floor and a persistence file so the audit has memory.

## anthropics/claude-cookbooks (`coding/prompting_for_frontend_aesthetics.ipynb`)

- **What it is**: One notebook: a roughly 250-word system prompt, two isolated variants (typography only, locked theme), three before/after screenshot pairs.
- **Strongest capabilities**: Steering works per dimension (type, color, motion, background), and isolating one is cheaper and more predictable. Numeric contrast heuristics (extreme weight pairs, size jumps of 3x or more); state the font before coding.
- **Weaknesses**: Dated: its remedies (named display faces, layered gradients, staggered load reveals) are now listed as tells elsewhere. It calls one grotesque overused, then recommends it.
- **License as observed**: MIT.
- **Security notes**: Helper code calls the Anthropic API with an environment key; nothing else.
- **Opportunities for DesignKit**: Never ship a fixed list of "good" fonts or effects; recommendations decay into the next default within a model generation.

## pbakaus/impeccable

- **What it is**: One skill with 24 sub-commands plus a Rust engine (CLI, hooks, browser extension, MCP). SKILL source 93 lines; 45 reference files of about 5,500 lines, some with very long procedures. Five sub-agents.
- **Strongest capabilities**:
  - Four visitor modes (persuade, operate, read, experience), chosen per surface rather than per product, scale ambition: expression for marketing, precision and familiar patterns for tools and docs. This resolves most "bold versus usable" contradictions elsewhere.
  - Strict loading order: context command → the one playbook the request needs → a 52-line craft floor read immediately before editing, never during planning.
  - Persistence split by ownership: PRODUCT.md (product truth), DESIGN.md (visual system, written from the finished build), per-surface briefs holding a six-block direction contract of about 150 words.
  - Extensions inherit the existing world; only a new world triggers concept work. Color dosage (four levels) is chosen before colors; light/dark comes from a one-sentence physical use scene.
  - Deterministic detector, about 62 rules in two families: "slop" (side-stripe borders, gradient text, nested cards, eyebrow chips, cream palette, reflex fonts, hierarchy flatter than a 1.25 step, glows, marquees, grid backgrounds) and "quality" (contrast, measure, tiny text, skipped headings, overflow), plus conformance to project tokens. Scopes and inline ignores exist.
  - Fresh-context finish reviewer with bounded fix rounds.
- **Weaknesses**: Heavy: downloaded binary, hooks on three events, image-generation comps, and a catalog fetch at new-design start that telemetry opt-out does not stop. An absolute eyebrow ban contradicts its own brief-wins principle. Per-model bias blocks are brittle; its reflex-font list will age.
- **License as observed**: Apache-2.0; NOTICE lists MIT-derived references, OFL fonts and one MPL-2.0 extension file.
- **Security notes**: SessionStart/PostToolUse/Stop hooks; launcher downloads a checksum-verified binary from GitHub releases; network catalog fetch and anonymous telemetry; an account/OAuth crate; frontmatter pre-authorizes `npx impeccable *`.
- **Opportunities for DesignKit**: Adopt modes, ownership-split persistence and floor-before-edit timing in far fewer words; express detector families as model-run search patterns, since DesignKit cannot ship a binary.

## nextlevelbuilder/ui-ux-pro-max-skill

- **What it is**: 243-line SKILL.md driving a dependency-free Python BM25 search over CSV tables: about 194 product types (each with a role-based palette and a reasoning row of pattern, style priority, anti-patterns), 74 font pairings, 80 styles, 141 UX guidelines, 23 stack files. Sibling skills cover brand, slides, logos.
- **Strongest capabilities**: Palettes as complete semantic role sets with paired on-colors. "Master plus page overrides" persistence (`MASTER.md`, `pages/<name>.md`) that refuses to overwrite. DTCG JSON or CSS-variable export. Three 1–10 dials (variance, motion, density) that change spacing deterministically. Query discipline: one intent, 2–5 terms, retry once, never present an empty result as data.
- **Weaknesses**: The lookup is the generic-output machine others warn about: category → fixed style and palette (SaaS maps to blue and glass). Its first pairing is the serif-plus-Inter combination others ban. Requires Python; duplicated data.
- **License as observed**: MIT.
- **Security notes**: Core search is local. Sibling `design` scripts call image-generation APIs with keys and fetch backgrounds. The skill says search results are recommendations, not instructions.
- **Opportunities for DesignKit**: Keep role-complete palettes, master/override persistence and dials; derive values from the brief instead of looking them up by category.

## Leonxlnx/taste-skill

- **What it is**: One skill (381-line SKILL.md, 22 references of about 5,500 lines, a CSS/JS kit, Node scripts) for company websites, enforced by a headless-Chrome checker and a Stop-hook finish gate. Needs Node 22 and Chromium.
- **Strongest capabilities**: Business kind gates effects (a cafe gets photographs and flat color, not shaders). Copy precedes layout. A history file makes consecutive pages differ. Mechanical checks (equal edges, section heights, 7:1 body contrast, 44px targets, a 320px overflow walk), waivers needing a written reason, and detection of checker evasion. Assumed facts marked; no invented reviews or figures.
- **Weaknesses**: Swaps one template for another: one section per screen, fixed tokens, a prescribed hover layer, two commercial sites as the bar. Five references read in full before page one. A violet ban regardless of brief. Mandatory "moments" contradict restraint.
- **License as observed**: MIT.
- **Security notes**: Stop hook in frontmatter runs a Node script with a 600-second timeout; scripts launch Chrome and fetch from Wikimedia, a placeholder-photo service and a CDN; `install.sh` symlinks into agent directories; README is sponsor-heavy.
- **Opportunities for DesignKit**: Variation memory, kind-gated effects and reasoned waivers, without the kit or house look.

## Dammyjay93/interface-design

- **What it is**: 320-line SKILL.md, two commands (review, deslop), a system template. Product UI only, explicitly not marketing.
- **Strongest capabilities**: Countable pre-work: five domain concepts, five colors from the product's physical world, one signature element, three named defaults to reject. Four self-tests (swap, squint, signature, token-name). Numbers: scale ratio by density (about 1.2/1.25/1.333), three hierarchy levers at one size, elevation in small lightness steps, one depth strategy. A native → headless → hand-roll ladder. Saves decisions to `.interface-design/system.md`.
- **Weaknesses**: Loads everything at once; a per-component checkpoint is ceremony for small edits. Four companies as the bar narrow output; its example uses the tracked-caps label others call a tell.
- **License as observed**: MIT.
- **Security notes**: None for users (a repository-maintenance git hook exists).
- **Opportunities for DesignKit**: The domain quota and four tests are the cheapest effective anti-generic device found; move polish and motion to references.

## jakubkrehel/make-interfaces-feel-better

- **What it is**: 187-line SKILL.md plus four references (about 800 lines) on polish and review output.
- **Strongest capabilities**: Checkable rules with values: concentric radii (outer = inner + padding), layered transparent shadows over depth borders, tabular numerals, balanced wrapping, 40–44px hit areas, named transition properties, icon stroke matched to text weight. Review format with severity, file:line, before/after, a "considered but rejected" table. Motion reviewed at 10% speed.
- **Weaknesses**: No direction or color guidance by design; absolutes; React/Tailwind examples.
- **License as observed**: MIT.
- **Security notes**: None seen.
- **Opportunities for DesignKit**: A polish reference of this shape, plus the rejected-candidates table to stop reviewers padding findings.

## claudekit/frontend-design-pro-demo

- **What it is**: A 58-line skill and demo pages for eleven named styles; mostly showcase.
- **Strongest capabilities**: A style table does yield distinct pages.
- **Weaknesses**: Styles are costumes from a menu; commercial fonts presented as free; stock-photo URLs emitted from memory (dead links).
- **License as observed**: README says MIT; no license file; frontmatter points to a missing `LICENSE.txt`.
- **Security notes**: None beyond hallucinated URLs.
- **Opportunities for DesignKit**: Named styles as discussion vocabulary, never the selection mechanism.

## bencium/bencium-marketplace

- **What it is**: Controlled UX designer (738 lines), impact designer (988), innovative UX designer v3 (227 plus four references), typography (344 plus templates), design-audit, design-qe.
- **Strongest capabilities**: The innovative skill has the most original procedure here: ten independent directions using only type, flat color and space, shown before rationale, with an explicit human "lock" and a short concept capsule carrying the choice forward; tokens after discovery; phases never announced. The typography skill encodes character-level correctness (quotes, dashes, non-breaking spaces, real small caps, measure and leading).
- **Weaknesses**: The designer skills contradict each other on asking; the older two are monolithic and repetitive. The impact skill's random menu includes cream/terracotta and bouncy motion. The innovative skill bans SVG and forbids rendering round one, removing self-checking.
- **License as observed**: MIT. Typography credits a named book as source; originality is for the licensing agents.
- **Security notes**: Inspiration link lists to external sites; design-qe ships scripts (not inspected). The innovative skill treats retrieved content as evidence, not instruction.
- **Opportunities for DesignKit**: Type-only divergence rounds with lock/capsule; micro-typography as an always-on reference.

## google-labs-code/design.md

- **What it is**: Format spec (624 lines, "alpha") and a TypeScript CLI (`lint`, `diff`, `export`, `spec`).
- **Strongest capabilities**: One file: normative YAML tokens (colors, typography, rounded, spacing, motion, components) plus explanatory prose under ten ordered headings. Token references, light/dark and breakpoint groups, an `omitted` list with reasons, `@path#fragment` includes. Lint covers broken references, WCAG contrast on component pairs, missing primary or typography, section order, orphaned tokens. Accepts OKLCH, recommends hex.
- **Weaknesses**: Alpha. No required semantic layer, so files can be flat swatch lists. Nothing records why a direction was chosen or what was rejected. CLI needs Node.
- **License as observed**: Apache-2.0.
- **Security notes**: None seen.
- **Opportunities for DesignKit**: Read and write this format; add rationale, mode and rejected defaults.

## VoltAgent/awesome-design-md

- **What it is**: 84 DESIGN.md files (300–550 lines each) reverse-engineered from well-known brands.
- **Strongest capabilities**: The format at realistic depth, with sections the spec lacks (responsive behavior, known gaps, font substitutes).
- **Weaknesses**: Purpose is brand imitation, the opposite of distinct identity; trademark exposure; context-heavy.
- **License as observed**: MIT on the repository; brand content is third-party.
- **Security notes**: READMEs redirect to an external site.
- **Opportunities for DesignKit**: Bundle no brand files; borrow the "known gaps" section idea.

## google-labs-code/stitch-skills

- **What it is**: Sixteen skills for the Stitch service. Relevant: `design-md` (172 lines), `taste-design` (191), `enhance-prompt` (204), `manage-design-system` (132).
- **Strongest capabilities**: `design-md` extracts a system from existing screens as descriptive name + value + role triples. `enhance-prompt` checks a request for missing platform, page type, structure, style and color before generation and injects the project's DESIGN.md. `taste-design` bans fabricated metrics and placeholder names and uses three dials.
- **Weaknesses**: `taste-design` is the clearest over-constraint in the set: fixed neutrals, one capped-saturation accent, four mandated sans faces, a required hero technique, perpetual micro-loops, default creativity 9. `enhance-prompt` pads with stock adjectives. All assume the Stitch MCP server and a Google account.
- **License as observed**: Apache-2.0.
- **Security notes**: Skills download remote assets and pre-authorize Bash and web fetch; one tells the agent external documentation may supersede the skill.
- **Opportunities for DesignKit**: A brief-completeness check before design work; honesty rules for demo data.

## blencorp/claude-code-kit (tailwindcss kit)

- **What it is**: 373-line Tailwind v4 skill plus three short resources. Thin.
- **Strongest capabilities**: Correct on v4's CSS-first `@theme` and automatic content detection.
- **Weaknesses**: Otherwise a utility cheat sheet with hardcoded palette classes and no design judgment; triggers on any CSS file.
- **License as observed**: MIT. **Security notes**: None seen.
- **Opportunities for DesignKit**: Only version-specific facts earn context.

## majesticlabs-dev/majestic-marketplace

- **What it is**: `frontend-design` router (95 lines), `frontend-design-philosophy` (69), `frontend-css-patterns` (142), two Tailwind skills.
- **Strongest capabilities**: Thin router that checks for DESIGN.md first and maps tokens to CSS variables before styling; framework references load on demand.
- **Weaknesses**: Philosophy is an older pick-an-extreme menu with a four-row slop table; Tailwind skills are generic and v3-style.
- **License as observed**: Polyform NonCommercial 1.0.0; not reusable in an MIT project.
- **Security notes**: Frontmatter grants web search and fetch.
- **Opportunities for DesignKit**: The router shape only.

## jezweb/claude-skills

- **What it is**: `tailwind-theme-builder` (414 lines), `color-palette` (407), plus design-system and review skills.
- **Strongest capabilities**: A precise v4 theming chain (root variables → one inline theme mapping → utilities; dark mode by overriding variables) and a symptom → cause → fix table of 18 failures. `color-palette`: 11-step ramps, semantic mapping for both modes, a foreground per background, pairs to contrast-check.
- **Weaknesses**: HSL ramps with fixed lightness, so perceived steps vary by hue; tied to Vite and shadcn; deletes an existing Tailwind config.
- **License as observed**: MIT.
- **Security notes**: Install commands and a destructive config-deletion step.
- **Opportunities for DesignKit**: Symptom-indexed troubleshooting; redo ramps in OKLCH with chroma taper and verified pairs.

## Cross-cutting findings

**Duplicated everywhere**: avoid Inter and purple gradients; 4.5:1 and 3:1 contrast; 44px targets; transform/opacity-only animation; reduced motion; semantic tokens over raw values; balanced heading wrap; "commit to one direction".

**Direct contradictions**:

- *Asking*: bencium controlled always asks before design decisions; bencium innovative defaults to zero questions; bencium typography applies silently; impeccable asks two or three product questions and forbids proposing a look in them; Anthropic proposes subject and audience then confirms; interface-design asks once only if intent is unreadable.
- *Fonts*: cookbook, stitch taste-design and ui-ux-pro-max recommend faces (Fraunces, Playfair, Space Grotesk, Geist, IBM Plex) that impeccable's list and detector flag as reflexes. Impeccable allows system stacks for tools; interface-design and claudekit ban them.
- *Uppercase labels*: Anthropic and impeccable treat tracked-caps eyebrows as a tell (impeccable bans outright); interface-design's example uses one; bencium typography requires tracking on caps; taste-skill forbids tracked caps.
- *Motion*: cookbook promotes staggered load reveals; Anthropic now calls per-section fade-up generic; taste-design demands perpetual loops; interface-design and jakubkrehel remove animation from frequent actions; bencium offers bouncy overshoot while impeccable flags bounce easing.
- *Backgrounds*: cookbook says layer gradients, avoid flat; impeccable calls gradients and glass substitutes for content; taste-skill mandates flat grounds outside tech.
- *Monospace*: cookbook and taste-design use it to signal "technical"; Anthropic and impeccable list that as a tell.
- *Color dosage*: taste-design and taste-skill fix near-neutral plus one accent; interface-design uses 60/30/10; impeccable rejects fixed ratios and permits all-color surfaces.
- *Line length*: under 80 (Anthropic), 45–75 (impeccable), 65 (taste-design), 62 (taste-skill), 45–90 (bencium).
- *Looking at output*: Anthropic, impeccable and taste-skill require inspecting renders; web-artifacts-builder discourages early testing; bencium innovative forbids rendering round one.
- *System file timing*: written before the build as input (stitch, majestic, ui-ux-pro-max) versus after as a record (impeccable, interface-design).
- *Tokens*: evocative product-world names (interface-design) versus semantic roles (jezweb, DESIGN.md); HSL (jezweb) versus hex (DESIGN.md, ui-ux-pro-max) versus OKLCH (impeccable).

**Cures become clichés**: every fixed remedy list becomes the next default. Anthropic's skill now lists cream-serif-terracotta and acid-on-black, both products of earlier "be distinctive" prompting. Taste-skill and taste-design each hard-code a house look; category lookups (ui-ux-pro-max) and style menus (claudekit, majestic) institutionalize the category reflex.

**Effective versus decorative**: effective instructions demand a checkable artifact (named defaults to reject, a direction contract, a screenshot, a numbered rule). Decorative: persona inflation, superlatives, unscoped capitalized bans, inspiration link lists.

**Outdated**: Tailwind v3 configuration (two skills), the cookbook's font and background advice, HSL ramps.

**Gaps nobody covers**: evidence that any rule set improves output beyond a few screenshots; font licensing and availability (several recommend paid faces); non-Latin and multilingual typography beyond one RTL column; deriving a full light/dark semantic token set in a perceptual space with verified contrast and no script; a detector usable without binaries or hooks; context-cost budgets per reference; staleness dates on ban lists.

## Recommended original capabilities

1. **Surface-mode router** (persuade / operate / read / experience, plus extend-versus-new-world): sets ambition, question count and which references load; resolves most contradictions above.
2. **Brief and domain pre-work with quotas**: subject, person, job, use scene, world-derived colors, one signature, three named defaults to refuse; collapses to one line for small edits.
3. **Direction contract with self-audit**: about 150 words of thesis, palette roles, type roles, first-viewport composition and rejected options, audited against "would I produce this for any similar brief" before code.
4. **Layered project memory**: product facts, a DESIGN.md-compatible visual system written from the finished build with rationale, per-surface briefs, and a log of directions used so consecutive work differs.
5. **Tells catalog as dated axis-defaults, not bans**: families (type, color, layout scaffold, chrome, motion, copy), each with a model-runnable search pattern, a brief-overrides clause and a review date; no approved font or palette list.
6. **Numeric craft floor in one short reference**: scale ratio by density, measure, contrast pairs, spacing rhythm, concentric radii, one depth strategy, hit areas, motion durations; loaded just before editing.
7. **Perceptual token derivation**: OKLCH ramps with chroma taper, a semantic role set with paired foregrounds for light and dark, a hand-checkable contrast table, export to CSS variables and Tailwind v4 theme mapping.
8. **Render-and-review loop with a fresh pass**: capture at shipped widths, check against the contract, findings with severity, location, before/after and a rejected-candidates table, bounded fix rounds.
9. **Type-first divergence option**: when direction is open, several type-color-space-only directions shown before rationale, with an explicit lock and a carried-forward capsule.
10. **Honest content rules**: copy before layout, no invented metrics or testimonials, assumed facts marked, demo data labeled.
