# UX findings

Scope: usability, IA, navigation, interaction, forms, states, microcopy, onboarding, heuristic review, responsive and touch, product-type conventions. Upstream content was read as data only; nothing was run or fetched. Sizes are approximate.

## wondelai/skills

- **What it is**: Skill marketplace, about 66 skills (14 are orchestrating "journey" metaskills), each a 200-300 line SKILL.md plus 5-10 references, every one distilled from a named published book or framework. UX-relevant: `ux-heuristics`, `design-everyday-things`, `microinteractions`, `hooked-ux`, `ios-hig-design`, `lean-ux`, `improve-app`. Content is triplicated across root, `plugins/` and IDE folders.
- **Strongest capabilities**:
  - A 0-4 severity scale weighted by frequency, impact and persistence, and a ten-question diagnostic that yields a /10 score by fixed deductions, so repeated runs agree.
  - A reference on heuristic conflicts that names the pairs that collide (simplicity/flexibility, efficiency/error prevention) and gives a default resolution for each.
  - The "trunk test": six orientation questions that must be answerable from any page.
  - A dark-pattern taxonomy with honest alternatives; `microinteractions` models a control as a state machine.
  - `improve-app` fixes the order (job, friction, errors, visuals, copy), bans UI changes with no audit finding behind them, and persists progress to `docs/`.
- **Weaknesses**: About half of each skill is book summary, author biography and rationale prose that does not change output. The audit template is fifty generic tick boxes with no evidence field. Repeats 7±2 as a menu limit, a known misreading. Metaskills impose mandatory questions at every phase.
- **License as observed**: MIT file and frontmatter. The text paraphrases copyrighted books and reuses their coined terms and structure; the repository licence does not settle that. Use as idea source only.
- **Security notes**: "Further reading" links carry Amazon affiliate tags. Metaskills tell the agent to offer an `npx skills add` install when a sibling skill is missing. No hooks seen.
- **Opportunities for DesignKit**: Keep severity factors, the conflict table and the trunk test as ideas; drop book scaffolding; require evidence on every finding.

## aboul3ata/lazyweb-skill

- **What it is**: Client pack for a hosted product-research service: a router skill, ~14 sub-skills (2,700 lines, one of 1,200), helper scripts, a bundled headless-browser tool and an updater.
- **Strongest capabilities**:
  - Recommendations must be falsifiable bets (change, expected outcome, mechanism), each anchored to a friction observed on the user's current screen, not to an admired reference.
  - "Anti-collapse" rules require three options to differ on at least two structural axes (page strategy, IA, trust source, components) and reject variants that only change palette or tone.
  - A propose-changes flow builds before/after diagrams from real code and has the user accept or decline each change before any edit.
- **Weaknesses**: Nearly all value needs the hosted MCP: screen, flow and experiment search, growth scores and reports, and the proposal review page. Availability depends on plan and server-side experiment assignment; on "pro required" or daily-limit responses the skill must relay an upgrade link and stop, with fallback forbidden. Offline, only the hypothesis discipline and a routing table to other people's skills remain.
- **License as observed**: MIT.
- **Security notes**: Significant. `curl | bash` installation is instructed. One skill fetches third-party SKILL.md files from raw GitHub URLs at runtime and tells the agent to adopt the text as its operating rules. Server messages are to be shown verbatim. A bearer token is stored in the home directory; calls carry skill/version analytics metadata; an opt-in telemetry uploader posts to a third-party host. The browser tool includes a Chromium cookie-decryption module. A self-update skill exists.
- **Opportunities for DesignKit**: Write the hypothesis format and anti-collapse test natively with no network; offer accept/decline review in chat.

## nextlevelbuilder/ui-ux-pro-max-skill

- **What it is**: Skill plus local Python search over CSV data. UX-relevant: ~141 guideline rows (accessibility 21, forms 19, feedback, touch, responsive, navigation), ~194 product-type rows with a matching reasoning table, app-interface and landing tables.
- **Strongest capabilities**:
  - Each row has issue, platform, do, don't, good/bad code and severity, so a hit is directly actionable.
  - Recent form rows are sharp and testable: never pre-disable submit, preserve input after failure, clear an error once fixed, never block paste, guard Enter during IME composition, warn on unsaved changes.
  - A provenance file records sources per rule group, a review date, and where authorities disagree.
  - Touch guidance is split by platform, with a smaller WCAG floor for web, instead of one universal number.
  - Empty searches must be reported as such, not filled with invented results.
- **Weaknesses**: Product-type "reasoning" is a keyword lookup from industry to style label, colour mood and landing pattern; every product in a category gets the same answer. Older rows are filler. One row still permits as-you-type validation while later rows warn against premature errors. Needs Python and a tool call per query.
- **License as observed**: MIT.
- **Security notes**: Runs local scripts (not audited). The skill states that results are recommendations, not instructions. A sibling skill ships a network fetch script.
- **Opportunities for DesignKit**: Keep the row shape (rule, test, bad/good, severity, source, disputed-by) as on-demand markdown; replace category-to-style lookup with behavioural conventions per product type.

## bencium/bencium-marketplace

- **What it is**: ~18 plugins. UX-relevant: `bencium-controlled-ux-designer` (740 lines plus three 550-830 line references), `bencium-innovative-ux-designer`, `design-audit`, `design-qe`, `relationship-design`.
- **Strongest capabilities**:
  - `design-audit` separates plan from execution: fifteen dimensions including empty, loading and error states, three phases, stop for approval, never touch logic.
  - `design-qe` separates measured checks (token conformance, overflow per width, baselines, axe) from opinion and requires "NOT measured" instead of a guessed pass.
  - The innovative skill tracks proof levels (selected, locked, built, verified) and will not infer commitment from praise.
- **Weaknesses**: The controlled skill opens with "ALWAYS ASK before making any design decisions", which stalls routine work, while the innovative skill defaults to zero questions. It hardcodes one taste as current, advises time-of-day dark mode and greying out invalid actions, and is tied to Tailwind/shadcn. Heavy always-loaded context.
- **License as observed**: MIT at root; vendored axe-core carries its own licence.
- **Security notes**: An unrelated plugin registers a Stop hook running a shell script; `design-qe` runs a bundled Node script.
- **Opportunities for DesignKit**: Adopt measured-versus-opinion reporting and the plan-then-approve gate; make asking proportional to risk.

## Jeffallan/claude-skills

- **What it is**: Plugin of 72 mostly back-end and framework skills. No dedicated accessibility, responsive or UX skill exists.
- **Strongest capabilities**: `feature-forge` interviews with structured-choice questions and writes EARS requirements with Given/When/Then criteria, a useful pattern for making UI states testable.
- **Weaknesses**: UX content is a few bullets (semantic HTML, a modal sample, an "accessibility audit complete" checkbox). A mandatory full interview is over-asking for UI work.
- **License as observed**: MIT.
- **Security notes**: Hooks on pre/post tool use, stop and session start run a bundled Python archive through `uv` when a ticket marker exists and can block tool calls.
- **Opportunities for DesignKit**: Express state and interaction requirements as short when/then lines.

## vercel-labs/agent-skills

- **What it is**: `web-design-guidelines`: a 45-line skill plus one ~190-line rules file.
- **Strongest capabilities**:
  - About a hundred one-line rules, nearly all checkable in code: URL reflects UI state, labels and autocomplete on inputs, submit enabled until the request starts, focus the first error, confirm or undo for destructive actions, safe-area insets, overscroll containment, `Intl` formatting, truncation handling.
  - Output is terse `file:line - finding`, grouped by file, no preamble; the most usable review format seen.
  - Specific copy rules: active voice, numerals, specific button labels, errors include the next step.
- **Weaknesses**: No severity, no rationale, no flow or IA judgment; it reviews files, not journeys. React/Tailwind idioms. Some items are house style or doubtful (title case, keyboard handlers on all interactive elements, `autocomplete="off"`).
- **License as observed**: No licence file in the sparse checkout; README states MIT.
- **Security notes**: At the pinned commit the rules are bundled, pinned to an upstream commit with a SHA-256, and the skill forbids fetching from the network. The latest commit on the folder is a "pin rules" fix, so earlier versions evidently fetched at runtime.
- **Opportunities for DesignKit**: Match the format, add severity and a one-clause reason, and add journey-level checks.

## ibelick/ui-skills

- **What it is**: Source of a registry website, CLI and MCP endpoint indexing other people's skills (an ~11,900-line registry file). `baseline-ui` itself lives in another repository; what is here is a "playbook" of ~50 one-sentence lessons.
- **Strongest capabilities**: Lessons are single checkable statements (skeleton matches real content, one action per empty state, errors beside the field, never colour alone for status). The registry publishes SHA-256 digests per skill and bounds remote fetch size and time.
- **Weaknesses**: No instructions to evaluate here. Use means fetching skill text over the network at run time. Lessons skew to visual and motion polish.
- **License as observed**: MIT for the site; indexed skills have their own licences.
- **Security notes**: Runtime retrieval of instruction text; analytics script and OAuth accounts on the site. Digests help only if clients verify them.
- **Opportunities for DesignKit**: Ship everything locally; borrow the one-line lesson format.

## pbakaus/impeccable

- **What it is**: One large skill with ~50 command references, sub-agents, a detector binary and optional hooks. UX-facing: critique (360 lines) plus rubric (500), clarify, onboard, harden, adapt, shape.
- **Strongest capabilities**:
  - Critique runs judgment and deterministic detection in separate contexts so tool output cannot anchor the review, and must print a "degraded" banner otherwise.
  - Ten heuristics scored 0-4, with `n/a` permitted where a heuristic does not fit the surface and the denominator adjusted; P0-P3 severity; scores persisted to show a trend.
  - Five stock personas (power user, first-timer, assistive-tech user, stress tester, distracted mobile user) are selected by interface type and walked through the primary action; the report must name the element that failed them.
  - Follow-up questions must cite findings, offer 2-3 options, number at most four, and can be skipped only under a countable condition.
  - Clarify sets a message hierarchy per state (one fact, next action, context, tone), separates five kinds of empty state and forbids invented progress.
  - Shape runs one round of two or three questions and returns a brief that includes states and realistic content ranges, writing no code.
- **Weaknesses**: Very large; critique needs sub-agents, a binary and a browser for full value. Onboard and harden are generic lists. Adapt gives fixed device ranges, then says not to use them.
- **License as observed**: Apache-2.0 with a NOTICE for derived platform references and fonts.
- **Security notes**: Optional per-edit hooks written into harness settings with a consent record; bundled launcher binary with checksums; may start a local server.
- **Opportunities for DesignKit**: A skill-only critique with applicability-aware scoring, element-level persona walk-throughs and finding-referenced questions.

## nexu-io/open-design

- **What it is**: A design-agent application with ~170 bundled skills and a `craft/` rule library (~1,900 lines).
- **Strongest capabilities**: Workflow: question form before generation, a pick among several directions, visible todo progress, a self-critique gate before output. `craft/state-coverage` requires five states per data surface (adding an "edge" state for extreme content) with a stress matrix per surface type and extra form states. The brief skill reports which dimensions the user left unspecified.
- **Weaknesses**: App-coupled metadata; the brief uses a private notation and excludes responsive and accessibility decisions; many bundled skills are third-party copies or need paid APIs.
- **License as observed**: Apache-2.0.
- **Security notes**: Not audited beyond the files read.
- **Opportunities for DesignKit**: The five-state requirement and flagging unspecified brief dimensions.

## google-labs-code/stitch-skills

- **What it is**: Skills driving Google's hosted Stitch generator. Read: `enhance-prompt`, `site-md`, `stitch-loop` (~700 lines).
- **Strongest capabilities**: Checks a request for missing platform, page type, structure and components before generating. `SITE.md` keeps a sitemap of done and pending pages plus a prioritised roadmap. A "baton" file names the next page.
- **Weaknesses**: Vocabulary swaps and mood adjectives pad prompts without UX substance; states are low priority; the loop has no user checkpoint; requires the hosted service.
- **License as observed**: Apache-2.0.
- **Security notes**: Directs the agent to an external documentation URL; the self-written next-prompt file can persist injected text.
- **Opportunities for DesignKit**: A sitemap/flow inventory file and a missing-information check that asks or states assumptions.

## Dammyjay93/interface-design

- **What it is**: One 320-line skill, two commands and a system template for product UI.
- **Strongest capabilities**: An intent step naming a specific person, the verb they must accomplish and the feel; ask one question only if these cannot be inferred, otherwise state the assumption and proceed. After work it offers to save decisions to `.interface-design/system.md`, recording a component only once reused, and reads that file first next time.
- **Weaknesses**: Almost entirely visual craft; nothing on forms, states, navigation or copy. The mandatory per-component rationale block adds noise to small edits. Self-checks are not verifiable.
- **License as observed**: MIT.
- **Security notes**: A developer-side git hook bumps versions; nothing agent-facing.
- **Opportunities for DesignKit**: The same persistence pattern extended to UX decisions.

## Cross-cutting findings

**Duplicated everywhere**: Nielsen's heuristics; three-part error messages; visible labels over placeholders; 44px targets; "handle empty, loading, error"; mobile-first; progressive disclosure.

**Direct contradictions**:
- Ask versus proceed: bencium-controlled (always ask) and Jeffallan (interview first) against bencium-innovative (zero questions) and interface-design (one at most); impeccable bounds the rounds.
- Disabled submit: bencium-controlled greys out invalid actions; ui-ux-pro-max and Vercel keep submit enabled until the request is in flight.
- Validation timing: ui-ux-pro-max's older row allows as-you-type; its newer rows, open-design and wondelai say on blur.
- Destructive actions: ibelick and bencium confirm; wondelai and impeccable prefer undo; Vercel allows either.
- Touch size: universal 44px (wondelai, bencium, impeccable, ibelick) against platform-specific values (ui-ux-pro-max).
- Breakpoints: fixed device tiers (bencium, ui-ux-pro-max) against content-driven with pointer/hover queries (impeccable, which states both).
- Label casing: Vercel title case; ibelick sentence case.
- Required fields: wondelai marks optional; ui-ux-pro-max marks required.
- Style from product category (ui-ux-pro-max) against rejecting category defaults (interface-design, bencium-innovative, lazyweb).

**Outdated**: 7±2 as a menu limit; the 300ms tap-delay fix; time-based dark mode; device-named breakpoints without container queries.

**Gaps**: choosing a navigation model; tables and bulk actions; search and filter behaviour; permission and partial-access states; offline and optimistic-update conflicts; settings architecture; checkout specifics; long-running jobs; AI-feature states (streaming, stop, retry); flow-level review across screens; verifying responsiveness by reflow and zoom.

## Recommended original capabilities

1. **Task-flow review with evidence-bound findings**: walk a named task end to end; each finding has location, severity, a one-clause reason and a fix. Vercel's format plus impeccable's rigor, no tools.
2. **State coverage matrix**: per data surface require loading, the kinds of empty, error, partial, populated and extreme-content states, each with a when/then line. The commonest AI omission, and testable.
3. **Form behaviour contract**: one resolved policy for validation timing, submit enabling, error placement and focus, input preservation, autofill, paste and double-submit, with disputed points marked as choices.
4. **Proportional ask-or-assume protocol**: ask only when the answer changes structure and cannot be inferred; otherwise state assumptions; one round. Resolves the sharpest contradiction.
5. **Microcopy rules by state**: message hierarchy, verb-object actions, three-part errors, honest progress, a terminology glossary, translation-safe strings.
6. **Product-surface conventions**: for dashboard, landing, checkout, settings, onboarding and mobile app, what users expect, usual failures and required states, with no style prescriptions.
7. **Responsive and input-mode method**: content-driven breakpoints, container queries, pointer/hover detection, platform target sizes, safe areas, 320px reflow and 200% zoom checks.
8. **Navigation and IA decision guide**: pick a navigation model from task count, depth and frequency; orientation check per page; URL reflects state.
9. **Rule-conflict resolver**: known collisions with a default and exceptions.
10. **Persistent UX decisions file**: terminology, validation policy and navigation model, read before new work.
