# Capability matrix

What the upstream ecosystem offers, where sources contradict each other, and how DesignKit covers each capability with original work. Built from the category reports in `research/findings/` (design, ux, engineering, motion, qa, inventory, integration). Commits are pinned in SOURCE_INVENTORY.md and licence verdicts are in LICENSE_AUDIT.md.

Reading the tables: "Seen in" names where a capability was observed during research. It is not a statement that DesignKit uses that source. DesignKit's implementation is original in every row.

## 1. Capabilities and coverage

### Direction and visual design

| Capability | Seen in | Weakness observed upstream | DesignKit | Status |
|---|---|---|---|---|
| Commit to a direction before coding | Anthropic frontend-design, cookbook, taste-skill, bencium | Style menus and ban lists produce a second generation of clichés | `creative-direction`: concept sentence drawn from the subject, seven carrying decisions, one signature | Done |
| Catalogue of generic "tells" | impeccable, taste-skill, interface-design | Hard bans disagree between sources and date quickly | `creative-direction/defaults-audit`: arrivals framed as questions, plus second-order arrivals | Done |
| Route by kind of surface | interface-design (apps only), taste-skill (company sites) | Each source covers one kind and over-applies it | `designkit`: persuade, operate, read, experience, and task sizing from fix to product | Done |
| Searchable palette and font-pair database | ui-ux-pro-max | Unsourced datasets, category lookup yields category clichés, licensing unclear | Not built. Choices are derived from the subject. | Declined |
| Named style presets | frontend-design-pro-demo, theme-factory | Templates by another name | Not built. `creative-direction/axes` gives positions to choose between. | Declined |
| Type scale, measure, rhythm rules | impeccable, bencium, wondelai | Often a single mandated scale or font list | `typography` with ratio by density, measure in `ch`, fluid display sizes | Done |
| OKLCH token derivation | impeccable, design-tokens skills, shadcn | HSL in some sources, OKLCH in others | `color/palettes`: perceptual ramps, tinted neutrals, role mapping | Done |
| Dark mode as a designed theme | several | Often "invert" or mandated `dark:` utilities | `color/themes`: separate ramp, elevation by lightness, role remapping | Done |
| Spacing and grouping system | interface-design, make-interfaces-feel-better | Usually values without the grouping rule | `layout`: inside-group smaller than between-group, scale tokens, intrinsic grids | Done |
| Small-detail craft (optical alignment, concentric radii) | make-interfaces-feel-better | Narrow scope | Folded into `layout`, `creative-direction/axes`, `visual-qa` | Done |
| Varied section layouts down a page | The reference sites the owner named (QUALITY_BAR.md); upstream skills were not searched for it | Not assessed | `creative-direction/section-layouts`: arrangements chosen by what a section holds, none twice in a row, framed bands, a framed opening. Two operated arrangements are in `creative-direction/section-effects` | Done in 0.4.20. One build has exercised section variety, the framed opening and the pinned heading (architect, 2026-12-02). Framed bands and the list that swaps a picture have not been built. 0.4.21 adds two rules from that build: a page of four or more sections has one band on a dark or coloured ground, and below the opening nothing taller than about five lines sits at the left with the right two fifths of its row blank. No page has been built on 0.4.21 |
| A composed entrance for the first screen | Three openings built by hand in this repository and approved by the owner on 2026-12-02 (QUALITY_BAR.md, `benchmarks/openings/`); upstream skills were not searched for it | Not assessed | `creative-direction/section-effects`, "Opening entrances": one way of building an entrance so the finished page is the base style, and three approved entrances, a frame that opens, words in the calm of a full-window photograph that the page slides over, and a doorway onto the full window | Added in 0.4.22. The three were approved as hand-built pages. One page has been built from the written recipe, with the doorway, on 2026-12-03: it has the entrance's parts in order, and it put the button on the photograph's subject on a phone. 0.4.23 adds the rule for that to `creative-direction/imagery`, "Text over a photograph": all three items on the calm part at every width, and an order of remedies when the calm part is too short |
| Photographs chosen as one set, in one light | The owner's reviews of built pages (QUALITY_BAR.md); upstream skills were not searched for it | Not assessed | `creative-direction/imagery`: one line for the shared look, the light taken from the opening photograph, candidates looked at before they are used, blue sky as the tell, and no frame left for the user that the build can name as outside the set | Done in 0.4.19, tightened in 0.4.21 after a build kept two sunny frames in an overcast set. No page has been built on 0.4.21 |

### UX

| Capability | Seen in | Weakness observed upstream | DesignKit | Status |
|---|---|---|---|---|
| Heuristic and task-flow review | impeccable critique, wondelai, bencium | Textbook lists without evidence rules | `ux`: walk the primary task, findings with impact and evidence basis | Done |
| State coverage | impeccable harden, ui-ux-pro-max | Lists of states without "what the user needs" | `ux/states`: per-state need and common failure, content extremes | Done |
| Form behavior | Vercel guidelines, ui-ux-pro-max, wondelai | Direct contradictions (see section 2) | `ux/forms-and-copy`: one stated position per disputed point | Done |
| Microcopy rules | impeccable clarify | Thin elsewhere | `ux/forms-and-copy`: rule table with weak and better examples | Done |
| Real-product references | Lazyweb, Mobbin | Hosted, plan-gated service | Not built. Requires a paid external service. | Declined |
| Product-surface conventions | ui-ux-pro-max | Coupled to style prescriptions | `ux`: conventions for dashboard, landing, checkout, settings, onboarding, no style prescribed | Done |
| Ask-or-proceed protocol | bencium (always ask), others (never) | Contradictory | Shared block: ask one short question only when the answer changes the design | Done |

### Engineering

| Capability | Seen in | Weakness observed upstream | DesignKit | Status |
|---|---|---|---|---|
| Stack detection before writing | shadcn skill | Runs a remote package at skill load | Shared block and `components`: detect by reading files, run nothing | Done |
| Inventory before creating components | shadcn, Storybook MCP, Figma Code Connect | Tied to one registry or service | `components`: search, then extend, compose or create, in that order | Done |
| Framework-neutral component contract | Vercel composition patterns (React) | Framework-specific | `components/contracts`: anatomy, enumerated variants, state matrix, keyboard contract | Done |
| Token architecture | impeccable extract, DESIGN.md | Formats differ. When the file is written differs. | `design-system/tokens`: three tiers, paired tokens, themes | Done |
| Drift audit | impeccable audit | Needs its detector binary | `design-system/audit`: audit by search with counts, no tooling | Done |
| Design description file | DESIGN.md (Google), impeccable PRODUCT.md | Competing formats | Reads an existing `DESIGN.md`. Otherwise `.designkit/context.md` with fixed headings. | Done |
| Framework best-practice rule sets | Vercel, next.js skills, Jeffallan | Version-pinned, go stale | Not built. Use the README's linked tools for library knowledge. | Declined |
| Figma to code | Figma MCP, Framelink, Code Connect | Paid seat, API key, telemetry on by default in some | Not built. Service dependency. | Declined |
| Deterministic anti-pattern detector | impeccable | Ships and downloads executable code | Not in the plugin. Candidate for a separate optional package. | Roadmap |

### Motion

| Capability | Seen in | Weakness observed upstream | DesignKit | Status |
|---|---|---|---|---|
| Decide whether to animate | Emil Kowalski's skills | Rare elsewhere. Library skills default to animating. | `motion` step 1: four-question gate that can answer "do not" | Done |
| Duration and easing chooser | Emil, impeccable, Vercel, Kyle Zantos | Conflicting numbers (see section 2) | `motion` table and `motion/timing`, with reasons | Done |
| Reduced motion | all | Blanket zero duration versus gentler replacement | `motion/reduced-motion-and-performance`: replacement per motion type | Done |
| Interruption handling | Emil | Mostly absent elsewhere | `motion` step 5 | Done |
| Choreography and stagger | Emil, Jakub Krehel | Conflicting step sizes | `motion` step 4: roles and a total time budget | Done |
| Platform-native techniques | largely absent upstream | Biggest gap found. Sources assume a library. | `motion` step 7: transitions, `@starting-style`, `linear()`, View Transitions, scroll timelines, Web Animations API | Done |
| Library API knowledge | GSAP skills, freshtechbro, jezweb | Library lock-in. One source steers agents to recommend its library. | Not built. Use the project's existing library. | Declined |
| Performance triage | ibelick, Emil | `will-change` advice conflicts | `motion/reduced-motion-and-performance`: symptom to cause table | Done |

### Quality

| Capability | Seen in | Weakness observed upstream | DesignKit | Status |
|---|---|---|---|---|
| Browser-driven verification | Playwright MCP and CLI, chrome-devtools-mcp, agent-browser, webapp-testing | Each assumes its own tool. Several need a shell or download a browser. | `visual-qa`: tool-agnostic loop, with a static fallback labelled unverified | Done |
| How to read a screenshot | no source | Absent everywhere | `visual-qa/reading-screenshots`: nine passes with cause and confirmation per defect | Done |
| Viewport and state sweep | no source (most test one or two widths) | Absent | `visual-qa` step 2: widths including 320 and just below breakpoints, states, themes | Done |
| Measured confirmation | chrome-devtools-mcp (capability only) | No guidance on what to measure | `visual-qa/measurements`: read-only snippets | Done |
| Accessibility audit workflow | AccessLint | Runs an unpinned remote package and changes the git tree | `accessibility`: three evidence levels, criterion-cited checklist, coverage statement | Done |
| Finding record with severity and evidence basis | AccessLint | Rare elsewhere | `accessibility`, `visual-qa`, `ux` share the record shape | Done |
| Change-scoped QA | AccessLint diff | Stashes and checks out the user's tree | `visual-qa` step 6: before and after captures, no version control changes | Done |
| Lighthouse-style quality audit | web-quality-skills | Some thresholds stated in the wrong unit | `performance`: evidence types, targets, budgets | Done |
| Visual regression pipelines | navigator | Defaults to a cloud service token | Not built | Declined |
| Element-pointing feedback tools | Agentation, React Grab | React only. One is source-available. | Not built | Declined |

### Plugin architecture

| Capability | Seen in | DesignKit | Status |
|---|---|---|---|
| Progressive loading with an index and per-topic files | Vercel rule index, Jeffallan "load when" routing | Orchestrator routing table, one-hop references, enforced budgets | Done |
| Persistent project memory | impeccable, interface-design | `.designkit/context.md` or existing `DESIGN.md`, opt-in | Done |
| Cross-surface portability | rarely considered upstream | Portable frontmatter, self-contained skills, synced shared block | Done |
| Automated validation | few | `scripts/validate.mjs`, `claude plugin validate`, originality check, install test | Done |
| Evaluation suite | few | `benchmarks/` prompts, rubric and static checks | Scaffolded. Runs pending. |

## 2. Contradictions between sources and DesignKit's position

| Topic | Positions found | DesignKit position |
|---|---|---|
| Ask the user first | Always ask, versus never ask, versus one question at most | One short question when the answer changes the design. Otherwise state the assumption. At most three for a new page. |
| Recommended versus overused fonts | Faces recommended by some sources are flagged as overused by another's detector | No font lists. Choose for the reading task and subject. Use what the project has. |
| Tracked uppercase eyebrow labels | Banned, versus used in examples, versus required tracking | Allowed for short labels with added tracking. The defaults audit asks what the label adds. |
| Staggered reveals and layered gradients | Recommended in older guidance, listed as tells in newer | Motion needs a purpose. Reveal on scroll only once and only where it helps. |
| Design system file timing | Written before the build as input, versus after as a record | Read what exists first. Record decisions as they are made, with consent. |
| Looking at rendered output | Required, versus discouraged | Required when any tool can render. Otherwise labelled unverified. |
| Disabled submit button | Grey out until valid, versus keep enabled | Keep enabled and validate on submit. Explain what is missing. |
| Validation timing | As you type, versus on blur | On blur. Once a field is in error, re-check as the user types. |
| Destructive actions | Confirm, versus undo | Undo for what can be restored. Confirm, naming the consequence, for what cannot. |
| Touch target size | 24, 44 and 48 px all stated as the rule | 24 by 24 CSS px is the WCAG 2.2 AA minimum. About 44 is recommended for primary touch controls. |
| Breakpoints | Fixed device tiers, versus content-driven | Content-driven. Use the project's set if it has one. Container queries for components. |
| Dark mode utilities | Mandated per-element overrides, versus forbidden in favor of semantic tokens | Semantic tokens remapped per theme. Follow the project's mechanism. |
| Token color space | HSL versus OKLCH | OKLCH for derivation. Keep the project's format if it has one. |
| Reduced motion | Zero all durations, versus replace with gentler motion | Replace movement with opacity or nothing. Keep state information. A global zero is a safety net only. |
| `will-change` | Set up front, versus only after measuring | Only after measuring, and remove afterwards. |
| Duration ceiling | 300 ms for ordinary UI, versus up to 800 ms for entrances | Feedback 80 to 150 ms, most transitions under 350 ms, up to about 800 ms once for an expressive moment. Since 0.4.22 a page's opening entrance, played once on load, may take up to about 3 s in all, after the owner approved three such openings. |
| Stagger step | 30 to 80 ms, versus about 100 ms | 20 to 50 ms with a total budget near 400 ms. |
| Ease-in | Never in UI, versus on exits | Only for exits that leave the viewport, kept short. Otherwise ease-out. |
| Bounce | Small amount after gestures, versus always zero | Zero for routine motion. A little for playful products or gesture release. |
| Enter and exit symmetry | Same path both ways, versus shorter and smaller exits | Exit reverses the entrance path at about two thirds of the duration. |
| Wait for network idle in tests | Required, versus discouraged | Wait for the specific content or state under test. |

## 3. Gaps nobody covered, now covered

- Reading a screenshot for defects, pass by pass.
- A viewport sweep that includes 320 px and widths just below breakpoints, crossed with states and themes.
- Verification that degrades honestly when no browser tool exists.
- Platform-native motion techniques.
- An explicit rule for resolving conflicts between design concerns.
- Portability of skills across Claude surfaces.

## 4. Known gaps in DesignKit

| Gap | Note |
|---|---|
| No measured evidence yet that DesignKit improves output | Benchmark runs are pending. See TESTING.md. |
| Data visualization | Only data color guidance in `color`. A dedicated skill is a roadmap candidate. |
| Native mobile (iOS, Android, React Native) | Out of scope for 0.x. Web only. |
| Internationalization beyond text expansion and logical properties | Partial coverage in `ux/states` and `layout`. |
| Email and print | Out of scope. |
| Deterministic checks | Only in `benchmarks/checks.mjs` for evaluation, not shipped to users. |
