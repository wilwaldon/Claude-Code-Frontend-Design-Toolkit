---
name: performance
description: Keeps frontend interfaces fast to load, stable while loading and quick to respond. Use when building or reviewing pages for load speed, Core Web Vitals such as LCP, CLS and INP, image, font, CSS and script weight, layout shift, slow interactions, long lists or heavy animation, or when asked why a page feels slow. Covers evidence-first diagnosis, performance budgets, design-stage decisions that determine speed, and fixes ordered by impact.
license: MIT
---

# Performance

Speed is part of the design. A page that looks right after four seconds of blank screen and jumping content is not a good interface. Most performance is decided by design choices: how many fonts, how large the images, how much script, what is above the fold.

## Project context

Design decisions belong to the project, so read them before making new ones.

1. Look for existing decisions in this order: `DESIGN.md` or `.designkit/context.md` at the project root, then token sources (CSS custom properties, theme or framework config), then existing components and pages. What already exists wins over any default in this skill. Depart from it only when the user asks, and say that you did.
2. Detect the stack from the project files before writing code, and write in that stack. In an existing project, never add a framework, library or font it does not already use without asking. In a new, empty project those choices are part of the job: make them for the subject, state them in the report, and say plainly if anything loads from a third-party host.
3. Change only what the request needs. When you notice a nearby problem that was not asked about, report it in one line and leave it alone.
4. When there is no record and the work is larger than a single fix, offer to save decisions in `.designkit/context.md` under these headings: Product and audience, Direction, Type, Color, Space and layout, Motion, Components, Decisions log. Ask before creating the file. Add to it; leave other sections as they are.
5. Without file access, keep the same headings in a "Design context" block in the reply so the user can paste it into the next conversation.
6. Never invent facts about the product, audience, brand or content. Ask one short question when the answer would change the design. Otherwise state the assumption in one line and continue.
7. This skill works alone. It needs no network access, account, API key or other skill.

## Procedure

### 1. Say what kind of evidence you have

Performance claims need measurement. Separate these and never present one as another.

| Evidence | Tells you | Limits |
|---|---|---|
| Field data from real users | What users actually experience | Needs an existing data source in the project |
| A lab trace or audit from a browser tool | Reproducible numbers on one device and network | One configuration, not the population |
| Build output and network sizes | Bytes shipped | Not time |
| Code reading | Likely causes and risks | Cannot establish a metric value |

From code alone, say "likely to hurt LCP because" and never "LCP is 4 seconds". When a browser tool with tracing is available, measure. Use a throttled mobile profile, since a fast development machine hides problems. Do not install or fetch a measuring tool. Use what the session and project already have.

### 2. Know the targets

Core Web Vitals, assessed at the 75th percentile of page loads:

| Metric | Measures | Good | Poor |
|---|---|---|---|
| Largest Contentful Paint (LCP) | When the main content appears | 2.5 s or less | Over 4.0 s |
| Cumulative Layout Shift (CLS) | Unexpected movement of content | 0.1 or less | Over 0.25 |
| Interaction to Next Paint (INP) | Delay from input to visual response | 200 ms or less | Over 500 ms |

Supporting numbers: Time to First Byte under about 0.8 s, and main-thread tasks under 50 ms each.

### 3. Set a budget at design time

Agree limits before building, sized to the project. A reasonable starting point for a content or marketing page on a mid-range phone:

- Script: under about 170 KB compressed for the initial route.
- CSS: under about 50 KB compressed.
- Fonts: two families, three or four files, under about 100 KB total.
- Largest image in the first viewport: under about 200 KB, correctly sized.
- Total initial transfer: under about 1 MB.
- Third-party scripts: each one justified by name.

Applications can carry more script, but the first route still needs to show something useful quickly. If the project has budgets, use those.

### 4. Make the design choices that decide speed

- **First viewport.** Know which element is the LCP element, usually the hero image or headline. Make it cheap: in the initial HTML, not injected by script, not lazy-loaded, sized correctly, with high fetch priority.
- **Images.** Modern formats, responsive sizes, explicit dimensions, lazy loading below the fold.
- **Fonts.** Few files, `font-display` set, fallback metrics matched, only the critical file preloaded.
- **Stability.** Reserve space for everything that loads late: images, embeds, ads, banners, async content. Never insert content above what the user is reading.
- **Script.** Ship less. Render content on the server or at build time where the stack allows. Load non-critical script after first render. Split by route.
- **CSS.** Avoid unused framework output. Keep critical styles small. Avoid render-blocking imports.
- **Decoration.** Large blurs, heavy shadows, video backgrounds and scroll-linked effects cost frames. Use them where they matter and nowhere else.

### 5. Diagnose by metric

When a metric is poor, work the causes for that metric in order of likelihood. Before diagnosing a slow page or a poor metric, read [references/diagnosis.md](references/diagnosis.md). It lists causes, checks and fixes for LCP, CLS and INP, and for script weight, images, long lists and third-party scripts.

### 6. Fix in order of impact

Do the change that moves the metric most for the least risk first. Typical order: the LCP resource, then layout shift sources, then script weight and long tasks, then everything else. Change one thing, measure again under the same conditions, and keep the before and after numbers. Avoid speculative micro-optimizations with no measured effect.

### 7. Keep it fast

Suggest a guard the project can maintain: a size budget in the existing build, a check in existing CI, or a recorded baseline in the repository. Performance decays one dependency at a time when nothing watches it.

## Rules

- Do not lazy-load the LCP image. Do not preload things that are not needed for first render.
- Every image and embed has dimensions or an aspect ratio.
- No layout-triggering animation. Animate `transform` and `opacity`.
- Respond to input within one frame, even if the work finishes later. Show the pressed state, then do the work.
- Break up long tasks. Yield to the main thread between chunks.
- Virtualize or paginate very long lists. Use `content-visibility` for long off-screen sections.
- Do not add a dependency for something the platform already does.
- Perceived speed matters: show structure early, keep content stable, and show progress for waits.

## Reporting

State the evidence type, the conditions (device profile, network, page), the numbers before and after, what was changed, and what was not measured. A recommendation with no measurement behind it is labelled as a likely improvement, not a result.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [diagnosis.md](references/diagnosis.md) | A page is reported as slow, a metric is poor, or you are reviewing a page for performance. |
