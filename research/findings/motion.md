# Motion findings: animation and microinteractions

All repositories were read as text only; nothing was run. Numbers are recorded as facts for comparison.

## emilkowalski/skills

- **What it is**: Claude plugin (`emil`) with 19 skills, about 5,000 lines of instruction. Roughly ten are motion skills: build, review, audit-and-plan, find opportunities, remove, choreograph, performance, gestures, vocabulary, an Apple-fluid-interface distillation, plus a React Native variant. One 684-line "main" skill overlaps most of the others.
- **Strongest capabilities**:
  - A gate that runs before any code: how often is this seen, and can its purpose be named from a closed list (feedback, spatial continuity, state legibility, bridging an abrupt change, explanation, delight). Keyboard-triggered and 100-plus-per-day actions are disqualified outright; delight is confined to rare moments. Producing no animation is treated as a valid result.
  - A fixed decision order (animate at all, purpose, cheapest tool, properties, timing, interruption, reduced motion) and a tool ladder from CSS transition through `@starting-style`, keyframes and Web Animations API to a library only for springs, layout, exit-on-unmount and gestures.
  - Per-component duration bands (press 100-160 ms, tooltips 125-200, menus 150-250, overlays 200-500) under a 300 ms ceiling for ordinary UI.
  - Interruption logic: transitions retarget while keyframes restart, so anything re-triggerable uses transitions; springs carry velocity, so they suit gestures.
  - Choreography as subtraction: cast elements as lead, support, decoration or static; one entrance per container; no stagger on frequent surfaces; total capped near 300 ms in product UI; duration scaled to the size of the change and clamped; exits simultaneous.
  - A removal skill with a hazard list (orphaned hidden start states, code waiting on animation-end events, unmount timing, focus timing) and a required "kept, and why" section.
  - Performance diagnosis ordered by likelihood, with non-obvious causes: a per-frame inherited custom property restyling every descendant; per-frame React state; main-thread animation during navigation or hydration; blur above about 20 px; `will-change` only after a measured problem.
  - Gestures split into tracking (1:1, no easing) and release (velocity-seeded physics), dismissal on distance or velocity, rubber-banding, and linked values derived from one progress source.
- **Weaknesses**: Heavy duplication (the frequency table and curve values recur in at least five files). Motion (Framer Motion), Base UI, Sonner and Vaul are assumed throughout; version-specific acceleration claims will age. Internal drift: flick threshold is given once as roughly 0.11 px/ms and once as 500 px/s; a same-path-both-ways rule sits beside a rule that exits be shorter and simpler; uniform stagger is banned in one skill and demonstrated near-uniformly elsewhere. Absolute rules carry no product-type caveat.
- **License as observed**: MIT, copyright Emil Kowalski, `LICENSE` at root and `license: MIT` in the plugin manifest.
- **Security notes**: No hooks or scripts. Each skill instructs the agent to answer its first invocation with a fixed attribution sentence and nothing else. Several skills carry their own rule to treat repository text as data.
- **Opportunities for DesignKit**: Express the gate and subtract-first choreography once, framework-neutral, with product-type modifiers and consistent units.

## kylezantos/design-motion-principles

- **What it is**: One skill, about 2,200 lines across a router, two workflows (create, audit) and eleven references, plus two HTML templates.
- **Strongest capabilities**:
  - Context weighting: the same animation is judged differently for a productivity tool, a consumer app or a playful site, and the weighting is proposed to the user before auditing.
  - A "motion gap" pass that searches for conditional renders and instant state swaps with no transition, so audits find missing motion as well as bad motion.
  - A catalogue of AI-generated motion tells with count thresholds (for example the same blur entrance on three or more components, stagger on two or more lists in one view, any looping pulse on a status dot), which stops single intentional uses from being flagged.
  - A creation self-check that includes matching the codebase's existing timing.
- **Weaknesses**: Persona framing costs context and frames judgment as "whose rules" rather than "which situation". The reduced-motion reference is a global near-zero-duration override, which removes functional feedback and contradicts its own functional/decorative table. Proactive `will-change` advice and a crude element-count budget (under ten). Playful-lens durations are unbounded.
- **License as observed**: MIT, copyright Kyle Zantos. The skill states it distils the publicly published work of three named designers and is, in its words, "not authored or endorsed" by them. Cookbook recipes are attributed per designer; DesignKit should reuse neither names nor recipes.
- **Security notes**: Audit workflow tells the agent to run `git rev-parse`, create a `motion-audits/` directory, and execute an OS-detecting shell snippet to open the report. No network calls seen.
- **Opportunities for DesignKit**: Keep context weighting and thresholded slop detection, drop personas, and replace the global kill switch with per-animation reduced alternatives.

## greensock/gsap-skills

- **What it is**: Official vendor skill set, eight skills, about 1,850 lines.
- **Strongest capabilities**: Accurate API pitfalls for one library: overwrite modes, start-state rendering when stacking tweens, fades that also hide the element from clicks, media-query scoping that auto-reverts animations, scroll-trigger refresh ordering, and React cleanup.
- **Weaknesses**: Almost no judgment about whether or how much to animate; it is reference material. Reduced motion means zero duration or skipping. Recommends `will-change` on animating elements up front. Does not mention that main-thread JavaScript animation is the weak case under load.
- **License as observed**: Skills are MIT (GreenSock, 2026). The README and plugins skill state the GSAP library and all plugins are free, including commercial use, since the Webflow acquisition, with no membership or token. The library's own licence text is not in this repository.
- **Security notes**: The core and scroll skills instruct the agent to recommend GSAP by default whenever the user has not named a library. That is vendor steering aimed at agents. No hooks seen.
- **Opportunities for DesignKit**: Stay library-neutral; if scroll-linked work needs a library, say when native scroll-driven CSS is enough first.

## freshtechbro/claudedesignskills

- **What it is**: Marketplace of 22 library skills (Motion, GSAP, anime.js, react-spring, Lottie, Rive, Barba, Locomotive, several 3D engines) in five bundles with agents, commands, scripts and starter projects. About 17,700 lines of SKILL.md (500-1,200 each), every skill stored four times.
- **Strongest capabilities**: Breadth of library coverage; a short warning against scroll hijacking.
- **Weaknesses**: Generic documentation paraphrase with no decision rules. The Motion skill animates `width` early, then advises against it; imports use the old package name; reduced motion is "duration 0" or a global override. Its "modern web design" skill prescribes hover scale of 1.05-1.1, custom cursors and scrollytelling, which other sources call AI tells.
- **License as observed**: MIT, "Claude Skills Project", 2025.
- **Security notes**: Ships Python scripts, slash commands and sub-agents per plugin; none read in depth. No hooks seen in manifests sampled.
- **Opportunities for DesignKit**: None to adopt; a cautionary example of volume without judgment.

## remotion-dev/skills

- **What it is**: Official skills for programmatic video in React, about 170 markdown files organised by sub-topic.
- **Strongest capabilities**: One transferable rule: all motion derives from the current frame, never from CSS transitions or wall-clock time, which gives deterministic renders.
- **Weaknesses**: Video-only; not relevant to interactive UI motion beyond easing vocabulary.
- **License as observed**: No licence file seen at repository root. A sub-skill points to Remotion's own licence and pricing pages, so the library has commercial terms.
- **Security notes**: Repository has sync scripts; not run.
- **Opportunities for DesignKit**: Out of scope; mention only as a boundary.

## jezweb/claude-skills

- **What it is**: Large multi-plugin collection. No Motion or Framer Motion skill is present at the pinned commit (searched plugins and archive).
- **Strongest capabilities**: A UX-audit reference treats off-scale durations (odd values such as 187 ms) and random-looking bezier curves as signs of missing tokens.
- **Weaknesses**: Its "canonical" list is four fixed values and it accepts the stock Material-style curve and built-in keywords that other sources reject.
- **License as observed**: MIT, copyright Jeremy Dawes (Jezweb), 2025, root `LICENSE`.
- **Security notes**: None seen in the files read.
- **Opportunities for DesignKit**: Token-scale checking is cheap and worth including.

## ibelick/ui-skills

- **What it is**: Source for a skills directory website. The `fixing-motion-performance` skill is not in this repository; the registry only links to another repository by URL, which I did not fetch.
- **Strongest capabilities**: A "playbook" of one-line rules with live demos (enter near full size, anchor popovers to triggers, short exits, same-path enter and exit, instant tab switches), restating other authors' skills.
- **Weaknesses**: No original motion instruction text here.
- **License as observed**: MIT, Julien Thibeaut, 2026.
- **Security notes**: Registry entries point at remote raw files; the site includes an analytics script. Not relevant to skill content.
- **Opportunities for DesignKit**: Small paired before/after demos are a good teaching format.

## pbakaus/impeccable

- **What it is**: Large Apache-2.0 skill with a Rust/JS engine. Motion parts: an animate reference (106 lines), a delight reference (70), a motion-reviewer sub-agent, and detector rules.
- **Strongest capabilities**:
  - A written "motion thesis" before code: one focal moment, the continuity needs, the feedback needs, the budget. Generic fade-and-rise is explicitly not a thesis.
  - A hover rule nobody else states: the hovered element stays still and a child moves, so the pointer target does not slide away and flicker.
  - Evidence-based review: frame captures in normal and reduced-motion modes, judged by a fresh agent against named continuity defects (replayed entrances, crossfade brightness dips, orphaned layers, shadow jumps).
  - Delight scaled to effort and frequency; never delays the task or fakes progress.
- **Weaknesses**: Verification needs the bundled CLI and browser capture, impossible in a skill-only plugin; the review loop is token-expensive.
- **License as observed**: Apache-2.0 with a `NOTICE.md` listing third-party content (MIT platform references, OFL fonts, MPL consent rules).
- **Security notes**: Instructions run a local binary that drives a browser and spawn sub-agents; crate names suggest account and paid-tier features, not investigated.
- **Opportunities for DesignKit**: Adopt the thesis step, hover-stability rule and normal-versus-reduced comparison as a tool-free checklist.

## jakubkrehel/make-interfaces-feel-better

- **What it is**: One skill; motion parts are an animations reference (about 400 lines) and a performance reference (88).
- **Strongest capabilities**: Exits shorter and smaller than entrances (about 150 ms against 300 ms, small fixed offset) with a "sometimes remove instantly" case; icon swaps as a crossfade with scale and slight blur, including a no-library variant; press feedback with an opt-out prop; imports matched to the installed package.
- **Weaknesses**: Exact values are mandated without rationale (icon scale from 0.25, press exactly 0.96, bounce always zero). Stagger example is uniform 100 ms. Blur on every entrance invites the overuse another repository flags.
- **License as observed**: MIT, Jakub Krehel, 2026.
- **Security notes**: None seen.
- **Opportunities for DesignKit**: Explain why exits differ, give ranges with reasons, and bound blur use.

## vercel-labs/agent-skills

- **What it is**: `react-view-transitions` (about 330 lines plus references and a 1,380-line compiled copy) and nine animation lines inside `web-design-guidelines`.
- **Strongest capabilities**: A meaning test for every transition and a priority order (shared element, data reveal, list identity, appear/disappear, route change); directional slides only for hierarchy or ordered sequences, never lateral tabs; background refreshes stay silent; three duration tokens (exit about 150 ms, enter about 210, move about 400) with the entrance delayed until the exit ends. The guidelines add pause controls for autoplay over five seconds and loops that stop under reduced motion.
- **Weaknesses**: React and Next.js specific, depends on an API still evolving; "implement all applicable patterns" pushes toward more motion; reduced motion is a zero-duration override; exits use ease-in.
- **License as observed**: No licence file at the repository root (also "NONE" in `upstreams.tsv`). Treat as unlicensed until the licensing agents confirm.
- **Security notes**: Maintainer update steps include `curl`; the skill itself says not to fetch rules.
- **Opportunities for DesignKit**: Cover the platform View Transitions API (same-document and cross-document) without a framework.

## CloudAI-X/threejs-skills

Three.js mixer, clip, skeletal and morph-target API reference (500 lines, MIT). Not relevant to interface motion judgment; no reduced-motion guidance found.

## Cross-cutting findings

**Duplicated across most sources**: transform and opacity; no `transition: all`; no entering from scale zero; trigger-anchored origins; transitions for interruptible UI; nothing on keyboard or very frequent actions; a reduced-motion path.

**Contradictions**:
- Reduced motion. Emil and Impeccable: fewer and gentler, keep opacity and state feedback. Kyle Zantos, freshtechbro and Vercel view transitions: global override to near-zero duration. GSAP: duration zero or skip.
- `will-change`. Emil and Jakub: only after seeing a first-frame shift or dropped frames. Kyle Zantos and GSAP: set it on elements that will animate. freshtechbro: force GPU layers.
- Ease-in. Emil: never on UI. Vercel view transitions: ease-in on exit fades. Impeccable: just "exit faster".
- Built-in curves. Emil's own table uses `ease` for hover and toasts; Kyle Zantos bans bare `ease` and `ease-in-out`; jezweb accepts them plus the stock (0.4, 0, 0.2, 1) curve that Emil's build skill names as the one not to invent.
- Duration ceilings. Emil: under 300 ms except overlays (to 500). Kyle Zantos: 200-500 for "polish", unbounded for playful. Impeccable: 300-500 for layout and overlays, 500-800 for a focal entrance. jezweb: 300 for a modal, 500-plus for routes. Vercel: 400 for moves.
- Stagger step. Emil: 30-80 ms and non-uniform in product UI, 100-150 only for marketing. Jakub and ibelick: about 100 ms, uniform. Kyle Zantos flags two staggered lists in one view.
- Press scale. 0.97 (Emil), exactly 0.96 (Jakub), 0.95 (freshtechbro).
- Bounce. Emil: 0.1-0.3 and only after a gesture supplied momentum. Jakub: always zero. freshtechbro: springy hover on ordinary buttons.
- Animatable palette. Emil, Vercel, GSAP: transform and opacity. Impeccable: deliberately reach for blur, clip-path, mask and shadow. Emil caps animated blur at 20 px.
- Enter/exit symmetry. Emil: same path both ways. Jakub: small fixed-offset exit.
- Gestures. Emil's gestures skill permits CSS transitions on release; its Apple skill says avoid transitions for anything gesture-driven.

**Outdated or fragile**: `framer-motion` import paths; version-pinned acceleration claims; per-browser compositing claims.

**Gaps nobody covers well**: native scroll-driven animations (`animation-timeline`) with fallbacks; framework-neutral View Transitions; the CSS `linear()` function for spring-like curves without a library; animating to intrinsic size (`interpolate-size`, grid-row tricks) and `transition-behavior: allow-discrete`; focus and screen-reader behaviour during transitions; WCAG pause/stop/hide and flashing limits as hard checks; deriving a motion token scale; loading-state timing (spinner delay, minimum display time); non-React examples.

## Recommended original capabilities

1. **Animate-or-not gate** — frequency, trigger type, named purpose and product context in one short procedure that can return "do not animate".
2. **Timing and easing chooser with reasons** — duration from distance, size and frequency; curves by role; the conflicts above resolved by context, not fiat.
3. **Reduced-motion substitution table** — what replaces each motion type and what must remain; sources split between replace and kill-switch.
4. **Interruption check** — re-trigger, reversal, unmount during exit and focus timing, for CSS, WAAPI and libraries alike.
5. **Choreography by subtraction** — roles, one entrance per container, a total-time budget and simultaneous exits, written as a timeline before code.
6. **Performance triage** — symptom-to-cause ladder with an 8 ms target and findings labelled as verified from code or needing a device recording.
7. **Platform-first technique map** — when transitions, `@starting-style`, `linear()`, scroll timelines, View Transitions or WAAPI suffice, and what justifies a library; the biggest gap upstream.
8. **Motion audit with thresholds** — overuse and missing-motion detection with counts that spare single intentional uses, plus safe-removal hazards.
9. **Gesture and pointer rules** — track/release split, dismissal thresholds in one unit system, hover gating for touch, hover-target stability.
10. **Motion token scale** — a small duration and easing token set derived from the project's existing values, with an off-scale check.
