# DesignKit

Free, open-source frontend design skills for Claude. One orchestrator and twelve specialists that load only when the task needs them.

**Status: development preview (0.4.1).** Not yet released. Licensing review and benchmark runs are still in progress.

## What it does

DesignKit gives Claude a working method for interface design: decide a direction that fits the subject, structure the content, build from tokens, cover every state, then look at the rendered result and fix what is wrong. It is framework-agnostic. It reads the project's own stack and conventions and writes in those.

| Skill | Use it for |
|---|---|
| `designkit` | Running a design task end to end. Sizes the task, orders the work, resolves conflicts between concerns. |
| `creative-direction` | A concept and a small set of committed decisions, so output is not generic. |
| `ux` | Flows, navigation, forms, states, microcopy, usability review. |
| `typography` | Typeface choice, scale, measure, rhythm, font loading. |
| `color` | Role-based palettes in OKLCH, contrast, dark mode and themes. |
| `layout` | Hierarchy, grouping, spacing scale, grids, composition. |
| `components` | Component anatomy, variants, states, interfaces, accessibility contracts. |
| `motion` | Whether to animate, timing, easing, choreography, reduced motion. |
| `responsive` | Content-driven breakpoints, container queries, input modes, hard components. |
| `accessibility` | WCAG 2.2 AA build and review, with honest coverage reporting. |
| `visual-qa` | Looking at rendered UI across widths and states, measuring defects, verifying fixes. |
| `performance` | Core Web Vitals, budgets, evidence-first diagnosis. |
| `design-system` | Token architecture, audits by search, migration, documentation. |

## What it does not do

- No network access needed by the plugin. Skills never ask Claude to download or install anything. When you start a new page or site, DesignKit asks where the photographs come from: your own images, or placeholder photographs it finds on Unsplash to fit the build. It does not draw illustrations in place of photographs. It searches the web only if you choose that, using a web tool your session already has. Placeholder photographs load from Unsplash, are marked, are listed in the report and are meant to be replaced.
- No telemetry, analytics or usage reporting of any kind.
- No hooks, agents, MCP servers, scripts or binaries. The plugin is markdown and two JSON manifests.
- No API keys, accounts or paid services.
- No unlicensed third-party content. One skill, `creative-direction`, adapts material from three permissively licensed projects, with notices in `THIRD_PARTY_NOTICES.md`. Everything else was written for this project.

Some skills work better when a browser or preview tool is already available in the session, for example to take screenshots. DesignKit uses whatever is there and has a stated fallback when nothing is. It never installs one.

## Install

Claude Code, from this repository's marketplace:

```text
/plugin marketplace add wilwaldon/Claude-Code-Frontend-Design-Toolkit
/plugin install designkit@frontend-toolkit
```

Local development, from a checkout of the repository:

```text
claude --plugin-dir ./plugins/designkit
```

Claude desktop app and claude.ai: Customize, then Plugins, then Add, then add the marketplace or upload a zip of this directory. Each skill directory is also self-contained and can be uploaded alone as a skill.

## Use

Ask in plain language. Skills activate from their descriptions:

- "Design a landing page for a soil-testing lab."
- "Why does this dashboard feel cluttered?"
- "Add dark mode."
- "Check this page at mobile widths and fix what is broken."

Or invoke one directly in Claude Code, for example `/designkit:designkit`, `/designkit:visual-qa` or `/designkit:color`.

## Project context

For work larger than a single fix, DesignKit offers to record design decisions in `.designkit/context.md` in your project, or to extend an existing `DESIGN.md`. It asks first. The file keeps later sessions consistent with earlier ones. Delete it at any time.

## Compatibility

| Surface | Status |
|---|---|
| Claude Code (CLI, IDE, desktop Code tab) | Manifests validated with `claude plugin validate`. Install test scripted. |
| Claude desktop app and claude.ai chat | Skills use only the portable frontmatter fields. Manual install test pending. |
| Cowork | Expected to work as skills. Not yet tested. |

Skills use only the `name`, `description` and `license` frontmatter fields, so they load on every surface that supports Agent Skills.

## License

MIT. See `LICENSE`.
