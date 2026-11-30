# Design findings: creative direction, type, color, layout, anti-generic detection, tokens

Scope: the instruction files (SKILL.md, references, commands) of fifteen upstream sources, read at the pinned commits. Nothing was executed. All descriptions are paraphrase.

## anthropics/claude-code (`plugins/frontend-design`)

- **What it is**: The path no longer exists at the pinned commit; the marketplace manifest still names it. A byte-identical copy of the skill lives in `anthropics__claude-plugins-official/plugins/frontend-design` and in `anthropics/skills` (next section). One 71-line SKILL.md, no references.
- **Strongest capabilities / Weaknesses / Opportunities**: see next section.
- **License as observed**: repository `LICENSE.md` is "all rights reserved" under Anthropic commercial terms; the skill folder elsewhere carries an Apache-2.0 `LICENSE.txt`. Conflict for the licensing agents.
- **Security notes**: None seen.

## anthropics/skills

- **What it is**: Five skills. `frontend-design` (71 lines, single file), `brand-guidelines` (73), `theme-factory` (59 plus ten 19-line theme files and a PDF), `canvas-design` (129 plus bundled OFL fonts), `web-artifacts-builder` (73 plus two shell scripts).
- **Strongest capabilities**:
  - `frontend-design` frames the model as a studio lead whose client already rejected templated proposals, then forces a two-pass process: write a compact plan (4–6 named colors, type roles, a layout concept with ASCII wireframes, principles), audit that plan against "what I would produce for any similar prompt", revise, and only then code.
  - It names its own model's current attractors precisely (cream + serif + terracotta; near-black + acid accent; broadsheet hairlines; identical-card SaaS kit; eyebrow/middle-dot/arrow chrome) and states the rule that makes a ban list safe: the brief's words always win, the list only applies to axes the brief left open.
  - "Structure is information": numbering, eyebrows and dividers must encode something true about the content.
  - Copy is treated as design material (verb-named actions, consistent naming through a flow, errors that give the fix).
  - `canvas-design` separates writing a design philosophy from executing it, and ends with a refine-without-adding pass.
- **Weaknesses**: No numeric scale, contrast or spacing rules beyond line length under 80 characters; it defers to a typography book by title. No persistence beyond a hint to jot notes. `brand-guidelines` and `theme-factory` are static palette/font lookups (theme fonts are whatever a Linux sandbox has installed). `web-artifacts-builder` has one sentence of design advice and tells the model to avoid testing up front, which contradicts `frontend-design`'s screenshot self-critique. `canvas-design` leans on repeated superlatives.
- **License as observed**: Apache-2.0 `LICENSE.txt` per skill; OFL files beside canvas fonts.
- **Security notes**: `canvas-design` ends by asserting the user "ALREADY said" the work is not good enough, a fabricated user statement used as a prompting device. `web-artifacts-builder` runs shell scripts that install npm packages.
- **Opportunities for DesignKit**: Keep the plan → self-audit → build loop and the "brief wins" clause; add the numeric floor it lacks, and a persistence file so the audit has memory.

## anthropics/claude-cookbooks (`coding/prompting_for_frontend_aesthetics.ipynb`)

- **What it is**: One notebook: a roughly 250-word system-prompt block, two isolated variants (typography only, locked theme), three before/after screenshot pairs.
- **Strongest capabilities**: Shows that steering works per dimension (type, color, motion, background) and that prompts can be isolated per dimension for cheaper, more predictable runs. Gives two numeric contrast heuristics (extreme weight pairs, size jumps of 3x or more) and "state the font choice before coding".
- **Weaknesses**: Dated. Its remedy list is now the cliché: it recommends named display faces, layered gradient backgrounds and staggered load reveals, all of which later Anthropic and third-party material list as tells. It names one grotesque as overused two cells before recommending it.
- **License as observed**: MIT.
- **Security notes**: Helper code calls the Anthropic API with an environment key; nothing else.
- **Opportunities for DesignKit**: Never ship a fixed list of "good" fonts or effects; recommendations decay into the next default within a model generation.

## pbakaus/impeccable

- **What it is**: One skill with 24 sub-commands plus a Rust engine (CLI, hooks, browser extension, MCP). SKILL source is 93 lines; 45 reference files total about 5,500 lines, several with very long paragraphs (`new-work.md` alone is a multi-thousand-word procedure). Five shipped sub-agents.
- **Strongest capabilities**:
  - Four visitor modes (persuade, operate, read, experience) chosen per surface, not per product, that scale ambition: expression for marketing, precision and familiar patterns for tools and docs. This resolves most "bold versus usable" contradictions found elsewhere.
  - Strict loading order: context command → the one playbook the request needs → a 52-line "craft floor" read immediately before any edit, never during planning.
  - Persistence split by ownership: PRODUCT.md (product truth), DESIGN.md (visual system, written from the finished build, not before it), per-surface briefs holding a six-block direction contract of about 150 words.
  - Refinement-versus-redesign semantics: extensions inherit the existing world; only a new or replaced world triggers concept work.
  - Color strategy chosen before colors (four dosage levels) and light/dark derived from a one-sentence physical use scene.
  - Deterministic detector with 62 rules in two families, "slop" (for example side-stripe borders, gradient text, nested cards, eyebrow chips, cream palette, overused fonts, flat type hierarchy below a 1.25 step) and "quality" (contrast, line length, tiny text, skipped headings, overflow), plus conformance to the project's own tokens. Scopes let a typography pass run only type rules.
  - Fresh-context finish reviewer with four dispositions and a bounded number of fix rounds.
- **Weaknesses**: Heavy. The main path depends on a downloaded binary, hooks on three events, an image-generation comp path, and a website catalog fetched when a new design starts; its README says disabling telemetry does not stop that request. One rule is an absolute ban on eyebrow labels that "no brief earns … back", contradicting its own brief-wins principle. Contains per-model blocks correcting measured biases, which is honest but brittle. Its reflex-font list will age like the cookbook's.
- **License as observed**: Apache-2.0; NOTICE lists MIT-derived platform references, OFL fonts, and an MPL-2.0 file in the extension.
- **Security notes**: SessionStart/PostToolUse/Stop hooks; launcher downloads a checksum-verified binary from GitHub releases; network catalog fetch and anonymous telemetry; an account/OAuth crate exists; frontmatter pre-authorizes `npx impeccable *`.
- **Opportunities for DesignKit**: Adopt modes, ownership-split persistence and the load-floor-before-edit timing in a fraction of the words; express detector families as model-run search patterns since DesignKit cannot ship a binary.

## nextlevelbuilder/ui-ux-pro-max-skill

- **What it is**: A 243-line SKILL.md driving a dependency-free Python BM25 search over CSV tables: about 194 product types (each with a full role-based palette and a "reasoning" row of pattern, style priority, anti-patterns), 74 font pairings, 80 styles, 141 UX guidelines, 23 stack files. Sibling skills cover brand, slides, logos.
- **Strongest capabilities**: Palettes are stored as complete semantic role sets with paired on-colors, not loose swatches. A "master plus page overrides" persistence layout (`MASTER.md`, `pages/<name>.md`) with refuse-to-overwrite defaults. Token export as DTCG JSON or CSS variables. Three 1–10 dials (variance, motion, density) that change spacing scales deterministically. Query discipline: one intent, 2–5 terms, retry once, never present an empty search as data. RTL suitability column.
- **Weaknesses**: The lookup is the generic-output machine other repositories warn about: product category → fixed style and palette (general SaaS maps to blue and glass). The first pairing row is exactly the serif-plus-Inter combination others ban. Requires Python; duplicated data trees; counts in the description are marketing.
- **License as observed**: MIT.
- **Security notes**: Core search is local. Sibling `design` scripts call image-generation APIs with keys and one fetches backgrounds. The skill text itself says search results are recommendations, not instructions.
- **Opportunities for DesignKit**: Keep role-complete palettes, master/override persistence and dials; derive values from the brief instead of looking them up by category.

## Leonxlnx/taste-skill

- **What it is**: One skill (381-line SKILL.md, 22 references totaling about 5,500 lines, a CSS/JS kit, Node scripts) that builds company websites and enforces them with a headless-Chrome checker and a Stop-hook "finish gate". Requires Node 22 and a Chromium browser.
- **Strongest capabilities**: Business kind decides everything (a cafe gets photographs and flat color, never shaders). Copy is written before layout. Choices are dealt by scripts that keep a history file so consecutive pages differ. Checks are mechanical and named (equal edges, section heights, contrast 7:1 for reading text, 44px targets, a 320px overflow walk), with waivers that require a written reason and detection of code that tries to evade the checker. Honesty rules: assumed facts are marked, no invented reviews or figures.
- **Weaknesses**: It replaces one template with another: every page gets one section per screen, a fixed spacing and type token set, a prescribed hover layer, and two named commercial sites as the bar. Demands five references be read in full before the first page. Hue-range ban on violet regardless of brief. Mandatory "moments" contradict restraint elsewhere.
- **License as observed**: MIT.
- **Security notes**: Stop hook declared in SKILL frontmatter runs a Node script with a 600-second timeout; scripts launch Chrome and fetch from Wikimedia, a placeholder-photo service and a CDN; `install.sh` symlinks into agent directories; README is sponsor-heavy.
- **Opportunities for DesignKit**: Variation memory, kind-gated effects and reasoned waivers are worth re-creating without the kit or the house look.

## Dammyjay93/interface-design

- **What it is**: Single 320-line SKILL.md plus two commands (review, deslop) and a system template. Scoped to product UI, explicitly not marketing.
- **Strongest capabilities**: Required pre-work with countable outputs: at least five domain concepts, five colors found in the product's physical world, one signature element, and three named defaults to reject. Four self-tests (swap, squint, signature, token-name). A per-component checkpoint stating intent, hierarchy, palette, depth, surfaces, type, spacing. Concrete numbers: scale ratios by density (about 1.2/1.25/1.333), three hierarchy levers at one size, elevation in small lightness steps, one depth strategy. "Use what exists" ladder (native element → headless primitive → hand-roll). Offers to save decisions to `.interface-design/system.md`.
- **Weaknesses**: Everything loads at once. The mandatory per-component checkpoint is ceremony for small edits. Holds up four companies as the bar, which narrows output toward that look; its worked metric example uses the tracked-caps label that others call a tell.
- **License as observed**: MIT.
- **Security notes**: None seen for users (a repository-maintenance git hook exists).
- **Opportunities for DesignKit**: The domain-exploration quota and the four tests are the cheapest effective anti-generic device found; split polish and motion into references.

## jakubkrehel/make-interfaces-feel-better

- **What it is**: 187-line SKILL.md plus four references (about 800 lines) on polish details and a review output format.
- **Strongest capabilities**: Small, checkable rules with exact values: concentric radii (outer = inner + padding), layered transparent shadows instead of depth borders, tabular numerals, balanced and pretty wrapping, 40–44px hit areas, press scale, named transition properties, icon stroke matched to text weight. Review format with severity, file:line, before/after, a "considered but rejected" table and a verdict. Review at 10% animation speed.
- **Weaknesses**: No direction or color guidance by design. Several values are stated as absolutes. Examples lean React/Tailwind.
- **License as observed**: MIT.
- **Security notes**: None seen.
- **Opportunities for DesignKit**: A polish reference of this shape, plus the rejected-candidates table to stop reviewers padding findings.

## claudekit/frontend-design-pro-demo

- **What it is**: A 58-line skill and two folders of demo pages for eleven named styles. Mostly a showcase with promotion.
- **Strongest capabilities**: Demonstrates that a style table produces eleven recognizably different pages.
- **Weaknesses**: Styles are costumes picked from a menu; it recommends commercial fonts as if freely usable and tells the model to emit stock-photo URLs from memory, which invites dead links.
- **License as observed**: README says MIT; no license file; frontmatter points to a missing `LICENSE.txt`.
- **Security notes**: None beyond the hallucinated-URL risk.
- **Opportunities for DesignKit**: Treat named styles as vocabulary for discussion, never as the selection mechanism.

## bencium/bencium-marketplace

- **What it is**: Design-related skills: controlled UX designer (738 lines), impact designer (988), innovative UX designer v3 (227 plus four references), typography (344 plus templates), design-audit, design-qe.
- **Strongest capabilities**: The innovative skill has the most original procedure in the set: ten independent directions built from type, flat color and space only, shown before any rationale, with an explicit human "lock" required and a short concept capsule carrying the chosen direction forward; tokens are written after discovery. It tracks approval state privately and never announces phases. The typography skill encodes character-level correctness (quotes, dashes, non-breaking spaces, real small caps, line length and spacing ranges).
- **Weaknesses**: The three designer skills contradict one another on asking, and the two older ones are monolithic and repetitive. The impact skill's dice-roll includes cream/terracotta and bouncy motion as options. The innovative skill bans SVG entirely and forbids the model from rendering its own round-one output, which removes self-checking.
- **License as observed**: MIT. Typography skill credits a named book as its source; originality of that distillation is for the licensing agents.
- **Security notes**: Inspiration link lists to external sites; design-qe ships scripts (not inspected). The innovative skill itself says retrieved content is evidence, not instruction.
- **Opportunities for DesignKit**: Type-only divergence rounds and the lock/capsule mechanism; micro-typography as an always-on reference.

## google-labs-code/design.md

- **What it is**: Format specification (624 lines, version "alpha") and a TypeScript CLI (`lint`, `diff`, `export`, `spec`).
- **Strongest capabilities**: One file with YAML tokens (colors, typography, rounded, spacing, motion, components) plus prose in a fixed section order of ten headings; tokens are normative, prose explains application. Curly-brace token references, light/dark and breakpoint groups, an `omitted` list with reasons, `@path#fragment` references resolved from the file's directory, and defined behavior for unknown content. Lint rules cover broken references, WCAG contrast on component pairs, missing primary or typography, section order and orphaned tokens. Accepts OKLCH while recommending hex.
- **Weaknesses**: Alpha. No semantic layer is required, so files can be flat swatch lists. Nothing records why a direction was chosen or what was rejected. CLI needs Node.
- **License as observed**: Apache-2.0.
- **Security notes**: None seen in the spec.
- **Opportunities for DesignKit**: Read and write this format for interoperability; add the rationale, mode and rejected-defaults that it omits.

## VoltAgent/awesome-design-md

- **What it is**: 84 DESIGN.md files (roughly 300–550 lines each) reverse-engineered from well-known brands' sites, with stub READMEs pointing to the maintainer's website.
- **Strongest capabilities**: Shows the format at realistic depth, including sections the spec lacks (responsive behavior, known gaps, font substitutes).
- **Weaknesses**: The use case is imitation of existing brands, the opposite of distinct identity; trademark exposure; files are long enough to dominate context.
- **License as observed**: MIT on the repository; brand content is third-party.
- **Security notes**: READMEs redirect to an external site.
- **Opportunities for DesignKit**: Do not bundle brand files. Borrow only the idea of a "known gaps" section.

## google-labs-code/stitch-skills

- **What it is**: Sixteen skills for the Stitch service. Relevant: `design-md` (172 lines), `taste-design` (191), `enhance-prompt` (204), `manage-design-system` (132).
- **Strongest capabilities**: `design-md` extracts a system from existing screens into descriptive-name + value + role triples. `enhance-prompt` checks a vague request for missing platform, page type, structure, style and color before generation and injects the project's DESIGN.md. `taste-design` bans fabricated metrics and placeholder names, and uses three dials.
- **Weaknesses**: `taste-design` is the clearest over-constraint in the set: fixed neutral family, one accent under a saturation cap, four mandated sans faces, a required signature hero technique, infinite micro-loops on every active component, and a default creativity setting of 9. `enhance-prompt` "amplifies the vibe" with stock adjectives. All of it assumes the Stitch MCP server and a Google account.
- **License as observed**: Apache-2.0.
- **Security notes**: Skills download remote assets and pre-authorize Bash and web fetch; one tells the agent to consult external documentation that may supersede the skill.
- **Opportunities for DesignKit**: A brief-completeness check before design work; honesty rules for demo data.

## blencorp/claude-code-kit (tailwindcss kit)

- **What it is**: A 373-line Tailwind v4 skill with three short resources and a trigger-rules fragment.
- **Strongest capabilities**: Correct on v4's CSS-first `@theme` configuration and automatic content detection.
- **Weaknesses**: Otherwise a utility cheat sheet the model already knows; component examples use hardcoded palette classes; no design judgment. Triggers on any CSS file.
- **License as observed**: MIT.
- **Security notes**: None seen in the skill.
- **Opportunities for DesignKit**: Only version-specific facts earn context.

## majesticlabs-dev/majestic-marketplace

- **What it is**: `frontend-design` router (95 lines), `frontend-design-philosophy` (69), `frontend-css-patterns` (142), two Tailwind skills.
- **Strongest capabilities**: Thin router that checks for DESIGN.md first and maps tokens to CSS variables before any styling; framework references loaded on demand.
- **Weaknesses**: Philosophy is an older pick-an-extreme menu with a four-row slop table; Tailwind skills are generic and still v3-style.
- **License as observed**: Polyform NonCommercial 1.0.0. Not compatible with reuse in an MIT project.
- **Security notes**: Frontmatter grants web search and fetch.
- **Opportunities for DesignKit**: The router shape only.

## jezweb/claude-skills

- **What it is**: `tailwind-theme-builder` (414 lines), `color-palette` (407), plus design-system and review skills.
- **Strongest capabilities**: A precise v4 theming chain (root variables → single inline theme mapping → utilities, dark mode by overriding variables) and a symptom → cause → fix table of 18 real failure modes. `color-palette` gives an 11-step ramp procedure, semantic mapping for both modes, a foreground for every background, and a list of pairs to contrast-check.
- **Weaknesses**: Ramps are HSL with a fixed lightness table, so perceived steps vary by hue; tied to Vite and shadcn; instructs deleting an existing Tailwind config.
- **License as observed**: MIT.
- **Security notes**: Install commands and a destructive config-deletion step.
- **Opportunities for DesignKit**: Symptom-indexed troubleshooting tables; redo the ramp in OKLCH with chroma tapering and verified pairs.

## Cross-cutting findings

**Duplicated everywhere**: avoid Inter and purple gradients; 4.5:1 and 3:1 contrast; 44px targets; transform/opacity-only animation; reduced-motion; semantic tokens over raw values; balanced heading wrap; "commit to one direction".

**Direct contradictions**:

- *Asking*: bencium controlled says "ALWAYS ASK" before any design decision; bencium innovative defaults to zero questions; bencium typography applies silently; impeccable asks two or three product questions and forbids proposing a look inside them; Anthropic proposes subject and audience, then confirms; interface-design asks once only if intent is unreadable.
- *Fonts*: the cookbook, stitch taste-design and ui-ux-pro-max recommend faces (Fraunces, Playfair, Space Grotesk, Geist, IBM Plex) that impeccable's list and detector flag as reflexes. Impeccable allows system stacks for tools; interface-design and claudekit ban them.
- *Uppercase labels*: Anthropic and impeccable treat tracked caps eyebrows as a tell (impeccable bans them outright); interface-design's model example uses one; bencium typography requires tracking on caps; taste-skill forbids tracked caps.
- *Motion*: cookbook promotes staggered load reveals; Anthropic now calls per-section fade-up the generic default; taste-design demands perpetual loops; interface-design and jakubkrehel remove animation from frequent actions; bencium offers bouncy overshoot while impeccable's detector flags bounce easing.
- *Backgrounds*: cookbook says avoid solid colors and layer gradients; impeccable calls gradients and glass substitutes for content; taste-skill mandates flat grounds outside tech.
- *Monospace*: cookbook and taste-design use it to signal "technical"; Anthropic and impeccable list that as a tell.
- *Color dosage*: taste-design and taste-skill fix a near-neutral interface with one accent; interface-design uses 60/30/10; impeccable rejects fixed percentages and permits a surface that is entirely color.
- *Line length*: under 80 (Anthropic), 45–75 (impeccable), 65 (taste-design), 62 (taste-skill), 45–90 (bencium).
- *Looking at output*: Anthropic, impeccable and taste-skill require inspecting renders; web-artifacts-builder discourages early testing; bencium innovative forbids the model from rendering round one.
- *When the system file is written*: before the build as input (stitch, majestic, ui-ux-pro-max) versus after the build as a record (impeccable, interface-design).
- *Token names*: evocative product-world names (interface-design) versus generic semantic roles (jezweb, DESIGN.md recommendations).
- *Color space*: HSL tables (jezweb), hex (DESIGN.md, ui-ux-pro-max), OKLCH (impeccable).

**New clichés created by the cures**: every fixed remedy list becomes the next default. Anthropic's own skill now lists cream-serif-terracotta and acid-on-black, both products of earlier "be distinctive" prompting. Taste-skill and taste-design each hard-code a house look. Category lookups (ui-ux-pro-max) and style menus (claudekit, majestic) institutionalize the category reflex.

**Effective versus decorative**: effective instructions demand a written artifact that can be checked (named defaults to reject, a direction contract, a rendered screenshot, a rule with a number). Decorative ones are persona inflation, repeated superlatives, capitalized bans without scope, and inspiration link lists.

**Outdated**: Tailwind v3 configuration in two skills; the cookbook's font and background advice; HSL ramps.

**Gaps nobody covers**: evidence that any rule set improves output beyond three screenshots; font licensing and availability (several recommend paid faces); non-Latin and multilingual typography beyond one RTL column; deriving a full light/dark semantic token set in a perceptual space with verified contrast and no script; a detector usable without binaries or hooks; context-cost budgets per reference; staleness dating of ban lists.

## Recommended original capabilities

1. **Surface-mode router** (persuade / operate / read / experience plus extend-versus-new-world): decides ambition, question count and which references load; resolves most contradictions above.
2. **Brief and domain pre-work with quotas**: subject, person, job, use scene, world-derived colors, one signature, three named defaults to refuse; scaled down to one line for small edits.
3. **Direction contract with self-audit**: about 150 words covering thesis, palette roles, type roles, first-viewport composition and what was rejected; audited against "would I produce this for any similar brief" before code.
4. **Layered project memory**: product facts, visual system written from the finished build in DESIGN.md-compatible form with rationale, per-surface briefs, and a short log of directions already used so consecutive work differs.
5. **Tells catalog as dated axis-defaults, not bans**: families (type, color, layout scaffold, chrome, motion, copy) each with a model-runnable search pattern, a "brief overrides" clause and a review date; no fixed list of approved fonts or palettes.
6. **Numeric craft floor in one short reference**: scale ratio by density, measure, contrast pairs, spacing rhythm, concentric radii, one depth strategy, hit areas, motion durations; loaded immediately before editing only.
7. **Perceptual token derivation**: OKLCH ramp with chroma taper, semantic role set with paired foregrounds for light and dark, and a hand-checkable contrast table; export to CSS variables and Tailwind v4 theme mapping.
8. **Render-and-review loop with a fresh pass**: capture at shipped widths, check against the contract, findings with severity, location, before/after and a rejected-candidates table, bounded to a fixed number of fix rounds.
9. **Type-first divergence option**: when direction is open, several type-color-space-only directions shown before rationale, with an explicit lock and a carried-forward capsule.
10. **Honest content rules**: copy before layout, no invented metrics or testimonials, assumed facts marked, demo data labeled.
