# QA findings: browser verification, visual regression, accessibility, quality audits

Read-only review of the pinned upstream clones on 2026-11-30. Nothing was executed. Descriptions are in my own words. "Not in checkout" means the file was searched for and not found.

## AccessLint__skills

- **What it is**: Claude Code plugin with five skills (scan, inspect, audit, fix, diff) and a shared methodology file, about 520 lines, plus a benchmark folder. Depends on an MCP server and CLI fetched through `npx`.
- **Strongest capabilities**:
  - Two independent grades per finding: user-impact severity (four levels) and evidence basis (reproducible fact, flagged for a person, human-only). A measured fact combined with an interpretation takes the lower evidence grade.
  - A per-criterion ledger: each criterion ends as verified, flagged, engine-owned, not applicable or not exercised. Not exercised is reported as undetermined, never as a pass.
  - An evidence budget: full proof for verified claims, one selector and one screenshot for flagged ones, no browser driving for human-only items.
  - One scripted focus walk returns selector, name, focus styling, bounding box and sticky-layer coverage per tab stop, settling tab order, target size and focus candidates in a single call. Real key presses are kept for suspect widgets.
  - Checks are triggered by page features, so absent features close for free.
  - Fix loop: baseline, edit, re-run the same check, stop if anything new appears. Alt text, labels and link text become TODOs, never invented.
  - Diff mode reports only new and fixed violations against a baseline, with a count of pre-existing ones.
  - Without a browser tool it runs static checks and lists the rest as handoffs.
- **Weaknesses**: Tied to its own engine, config and Chrome launcher. `file:line` only from React dev builds. Zoom approximated with CSS zoom. Needs a shell and Node.
- **License as observed**: MIT per `plugin.json` and README; no LICENSE file at the root of this checkout.
- **Security notes**: Each run calls `npx -y <package>@latest`, so unpinned remote code executes on every use. The diff skill embeds a shell command evaluated at skill load and runs `git stash` and `git checkout` on the user's repository.
- **Opportunities for DesignKit**: Write the two-axis grading and undetermined state fresh, engine-free, and never touch git state to get a baseline.

## addyosmani__web-quality-skills

- **What it is**: Six skills (accessibility, best-practices, core-web-vitals, performance, seo, web-quality-audit) with references and one bash analyzer; about 3,700 lines.
- **Strongest capabilities**:
  - A routing table naming a preferred live route and a fallback per need, with a rule not to block on optional setup.
  - Measured findings are kept apart from hypotheses found only in source; failing rendered nodes decide which files to open.
  - States that an automated score is not conformance and that re-runs must use the same conditions.
  - Covers the WCAG 2.2 additions and records that 4.1.1 Parsing was removed.
  - Report template: evidence table with conditions and source, findings by severity, then verified versus pending.
- **Weaknesses**: The 464-line accessibility skill is mostly familiar code samples. Its contrast table defines large text in px using the pt numbers (18 and 14 bold); the real thresholds are 18pt and 14pt bold, about 24px and 18.7px. The audit skill says 48px tap targets in its SEO section while the accessibility skill says 24px minimum, 44px comfortable. Best-practices still lists duplicate IDs as a validity item. Weekly and monthly checklists are not agent actions.
- **License as observed**: MIT.
- **Security notes**: Analyzer is read-only by its own description and needs bash and `jq`. Skills suggest `npx lighthouse`, a global axe CLI install, and optional PageSpeed or CrUX calls.
- **Opportunities for DesignKit**: One short threshold sheet with correct units and a single position on target size.

## ibelick__ui-skills

- **What it is**: A catalogue website and CLI. `fixing-accessibility` is only a registry entry pointing to a different repository (`ibelick/skills`); its SKILL.md is not in this checkout.
- **Strongest capabilities / Weaknesses**: Could not be assessed. The registry description claims audit and fix of ARIA labels, keyboard navigation, focus, contrast and form errors.
- **License as observed**: MIT for this repository; the skill's own repository was not seen.
- **Security notes**: The registry stores raw GitHub URLs from which skill text is fetched at install time.
- **Opportunities for DesignKit**: None here. Add `ibelick/skills` upstream if the skill matters.

## Jeffallan__claude-skills

- **What it is**: 72 engineering role skills; no accessibility specialist skill in this checkout.
- **Strongest capabilities / Weaknesses**: Accessibility appears only in passing (role-based locators, a modal pattern, a short axe test). The QA reference targets WCAG 2.1 AA, one version behind.
- **License as observed**: MIT. **Security notes**: None seen. **Opportunities**: None.

## vercel-labs__agent-skills (web-design-guidelines)

- **What it is**: A 40-line skill that loads a 191-line bundled rule file and reviews source files.
- **Strongest capabilities**: Rules are a pinned snapshot with commit and SHA-256, and run-time fetching is forbidden. Output is terse `file:line` lines grouped by file with a pass marker for clean files. One greppable line per rule keeps context cost low.
- **Weaknesses**: Source review only, so contrast, overflow and focus visibility are never verified. No severity, no WCAG mapping, React and Tailwind vocabulary. Two doubtful rules: key handlers required on interactive elements (native ones need none), and `autocomplete="off"` on non-auth fields, which sits badly beside the input-purpose criterion. One rule about sticky layers covering focus cannot be decided from source.
- **License as observed**: No LICENSE file at the root of this sparse checkout; no license field in the skill.
- **Security notes**: Maintainer update steps use `curl` and `gh`; not part of normal use.
- **Opportunities for DesignKit**: Keep `file:line` terseness for source findings; add severity, criterion and rendered evidence.

## anthropics__skills (webapp-testing)

- **What it is**: A 95-line skill, three examples and a server-lifecycle helper, all Python Playwright.
- **Strongest capabilities**: A decision tree (read static HTML directly; inspect a dynamic app after render before choosing selectors). The helper starts dev servers, waits for ports, runs the script and shuts down. Console capture example.
- **Weaknesses**: Treats waiting for network idle as mandatory. No viewports, states or screenshot guidance. Requires Python, Playwright and a browser download.
- **License as observed**: Apache 2.0 (LICENSE.txt in the skill folder).
- **Security notes**: The helper runs server commands through a shell. The skill tells the agent not to read the helper's source before running it; an agent-directed instruction not to imitate.
- **Opportunities for DesignKit**: Keep inspect-then-act; wait for a specific element or text instead.

## lackeyjb__playwright-skill

- **What it is**: Skill, small Node runner and helper library; 215 lines plus a 651-line API reference.
- **Strongest capabilities**: Detects running dev servers and asks when several exist. Scripts go to the OS temp directory unless the user wants them kept. Locators by role, label, text, then test id. Advises against fixed sleeps and network idle. Says not to claim success without checking the resulting page.
- **Weaknesses**: Responsive example covers two widths only (1440 and 390). Visible browser by default, which fails without a display. The model writes and runs arbitrary Node code each time.
- **License as observed**: MIT.
- **Security notes**: Setup runs `npm install` and downloads Chromium; the runner executes generated JavaScript with user privileges.
- **Opportunities for DesignKit**: Ship no runner; describe checks any browser tool can perform.

## microsoft__playwright-mcp and microsoft__playwright-cli

- **What it is**: MCP server (about 25 core tools, more behind flags) and a CLI with a 497-line skill and ten references.
- **Strongest capabilities**: The core set covers a QA loop: accessibility snapshot with refs, screenshot, resize, console, network, evaluate, key press, hover, wait. The CLI emulates colour scheme, reduced motion, forced colours, increased contrast and print. Saved snapshots before and after an action can be diffed as text. Both READMEs state the trade-off: CLI plus skill costs fewer tokens because no schemas or full trees enter context; MCP suits long exploratory sessions with persistent state. An annotate mode returns a user-marked screenshot with notes.
- **Weaknesses**: The skill is a command catalogue with no verification method, and calls screenshots rarely needed, which is wrong for design review. The CLI needs a shell, so it cannot run in Claude Desktop chat; the MCP can.
- **License as observed**: Apache 2.0, both.
- **Security notes**: The README says the server is not a security boundary. One tool runs arbitrary code. Page-registered WebMCP tools are labelled untrusted. Browser binaries download on install.
- **Opportunities for DesignKit**: A map from abstract actions to whichever tool is present.

## ChromeDevTools__chrome-devtools-mcp

- **What it is**: MCP server with roughly 60 tools and eight skills; the accessibility skill is 86 lines plus snippets.
- **Strongest capabilities**: Lighthouse audit (accessibility, SEO, best practices; not performance), performance traces with insights, computed styles, network and console inspection, CPU, network and viewport emulation. The accessibility skill reads Chrome's own issue messages for a free first pass, filters the Lighthouse report to failures, compares a screenshot with the tree to catch visual order that differs from DOM order, and admits contrast over gradients or images needs visual judgment.
- **Weaknesses**: Gives 48px tap targets rather than the 24px WCAG minimum. Keyboard procedure takes a full snapshot per tab press. No severity or report format.
- **License as observed**: Apache 2.0.
- **Security notes**: Usage statistics are on by default with an opt-out flag. Performance tools may send URLs to the CrUX API unless disabled. The skill tells the agent to fetch web.dev pages. Extension-install tools exist.
- **Opportunities for DesignKit**: Use it when present, tell the user about the telemetry default, never require it.

## vercel-labs__agent-browser

- **What it is**: Rust CLI serving its own skills. Installed stub is 51 lines; core guide 273; a QA skill ("dogfood") 224 with an issue taxonomy.
- **Strongest capabilities**: Short element refs that survive same-document updates and die on navigation; interactive-only, scoped and delta snapshots cut tokens. A click fails naming the element that covers the target, a ready-made overlap detector. Built-in axe audit with no CDN, Web Vitals, console and error logs, device and media emulation, snapshot diff. The QA skill retries before logging an issue, matches evidence type to issue type and writes findings incrementally. Waits target the expected element, text or URL.
- **Weaknesses**: Shell required. The QA skill forbids reading source, so findings have no file location. Its visual category lists symptoms without a detection method.
- **License as observed**: Apache 2.0; vendored axe-core has its own licence file.
- **Security notes**: The stub tells the agent to load its real instructions from the installed binary, so the effective prompt is not reviewable in the plugin. Installs a browser. The default session is shared across agents on the machine.
- **Opportunities for DesignKit**: Keep all instructions in reviewable files; adopt retry-before-report.

## alekspetrov__navigator (visual-regression)

- **What it is**: A 551-line setup skill with four Python generators. It scaffolds stories, config and CI; it compares nothing itself.
- **Strongest capabilities**: Detects existing Storybook, tool and CI first; advises baselining on main and never auto-accepting changes.
- **Weaknesses**: Defaults to Chromatic, a cloud service needing a project token and CI secret. No thresholds, viewport list or guidance on reading a diff.
- **License as observed**: MIT.
- **Security notes**: Runs bundled Python and writes CI files that reference secrets.
- **Opportunities for DesignKit**: A local before-and-after comparison needing no account.

## benjitaylor__agentation and aidenybai__react-grab

- **What it is**: In-page tools that turn a human click into structured context for an agent.
- **Strongest capabilities**: Agentation records selector, element path, bounding box, nearby text, classes, computed styles, accessibility info, React component chain and source file, plus intent, severity and a status thread. React Grab copies the element's HTML with component stack and `file:line:column`.
- **Weaknesses**: React-centred; source mapping needs development builds. Agentation sync needs a local MCP server.
- **License as observed**: React Grab is MIT. Agentation is PolyForm Shield 1.0.0 in all three licence files: source-available with a non-compete condition, not open source.
- **Security notes**: Agentation runs a local HTTP endpoint and can post to webhooks. React Grab's manual install loads a CDN script; its init uses `npx ...@latest`.
- **Opportunities for DesignKit**: A finding record with the same useful fields that Claude fills in itself.

## pbakaus__impeccable (audit, polish, detector)

- **What it is**: Audit reference (157 lines), polish reference (105), hooks reference, and a launcher for a detector engine.
- **Strongest capabilities**: Detector output is evidence of defects, not proof of quality; each hit is verified in context and a clean scan is not a pass. Polish orders fixes (blocked tasks, missing states, hierarchy and responsive drift, visual inconsistency, cleanup) and ends with a source diff to remove accidental churn. A per-edit hook surfaces only mechanical problems and defers taste. RTL items are signals to check in the render, not automatic defects. Issues carry P0 to P3, location, impact, standard and fix.
- **Weaknesses**: A total out of 20 invites score chasing. Flags targets under 44px while also citing the 24px rule, so it over-reports. Mostly source-level. Heavy machinery: hooks, config, stored reports.
- **License as observed**: Apache 2.0 with NOTICE.
- **Security notes**: The launcher references a GitHub releases download and a checksum file, so an engine binary appears to be fetched. Hooks are written into harness settings. The audit reference mentions an optional remote "saved to" URL for reports.
- **Opportunities for DesignKit**: Keep fix ordering and the closing diff review; no scores, hooks or binaries.

## storybookjs__mcp

- **What it is**: MCP addon and plugins exposing component docs, story previews and a story test runner whose accessibility switch is on by default and returns violation counts. MIT. Useful only where Storybook and its test setup already exist; a telemetry setting is honoured when disabled.
- **Opportunities for DesignKit**: When stories exist, treat them as the list of states to verify.

## Cross-cutting findings

**Duplicated advice**: native elements before ARIA; role-based locators; automation catches a minority of barriers; re-run the same check after a fix; read the accessibility tree before screenshots.

**Contradictions**:
- Target size: 24px (AccessLint, addyosmani accessibility) versus under 44px flagged (impeccable) versus 48px (chrome-devtools skill, addyosmani audit). Only 24px is the WCAG 2.2 AA floor.
- Network idle: required (anthropics) versus avoid (lackeyjb, agent-browser).
- Browser mode: always headless (anthropics) versus visible by default (lackeyjb).
- Screenshots: rarely needed (playwright-cli, agent-browser) versus necessary evidence for visual judgment (AccessLint, chrome-devtools).
- Headings: exactly one h1 as a verifiable fact (AccessLint) versus do not fail multiple h1 (addyosmani).
- Source: never read it (agent-browser QA skill) versus source-only review (vercel) versus render first, then localise (addyosmani, AccessLint).
- Four different severity vocabularies.

**Outdated or wrong**: WCAG 2.1 target (Jeffallan); duplicate-ID check after 4.1.1 was removed, and large-text thresholds in px with pt values (addyosmani).

**Gaps nobody covers**:
- How to read a screenshot for overflow, clipping, overlap, misalignment and truncation, with a script measurement to confirm each suspicion.
- A viewport sweep: sources test one or two sizes, none tests between breakpoints or folds 320px reflow into routine responsive QA.
- A state matrix (hover, focus, disabled, loading, empty, error, long content) crossed with theme and viewport.
- Visual before-and-after comparison without a paid cloud service, and limiting visual findings to what a change introduced.
- A useful path with no browser tool beyond listing handoffs.

## Recommended original capabilities

1. **Tool-agnostic verification loop**: abstract steps (open, wait for a named element, snapshot, capture, resize, read console and failed requests, emulate) mapped to whatever browser tool exists, so it works through an MCP in Claude Desktop and any CLI in Claude Code.
2. **No-browser fallback tier**: a defined static pass with every result labelled unverified in render, so the skill stays useful and never overstates.
3. **Screenshot reading checklist with confirming measurements**: per visual defect class, what it looks like and one read-only script check that proves it (scroll width versus client width, box intersections, clipped text, computed contrast).
4. **Viewport and state sweep**: a small fixed width set including 320 and a between-breakpoint width, crossed with theme and the states the component actually has.
5. **Two-axis finding record**: severity and evidence basis kept separate, with selector, visible text, viewport, state, WCAG criterion, and `file:line` only when known; one severity vocabulary plugin-wide.
6. **Change-scoped QA**: capture before editing, compare after, report only introduced and resolved issues, without touching git.
7. **Accessibility split sheet**: which criteria a script decides, which need a person looking, which need assistive technology, with correct WCAG 2.2 thresholds and one position on target size.
8. **Fix-and-verify discipline with honest coverage**: re-run the identical check, stop on new issues, never invent alt text or labels, list what was not checked, and never turn a score or an unchecked item into a pass.
