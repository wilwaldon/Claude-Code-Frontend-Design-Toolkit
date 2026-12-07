# Benchmark prompts

Twelve tasks. Each is run twice from the same empty or seeded workspace: once with DesignKit loaded and once without. Prompts are given verbatim, with no extra guidance. They are deliberately brief, because a brief prompt is where defaults take over.

Each prompt lists the skills it should exercise and what a good result shows. The "watch for" line names the typical failure. Score with `rubric.md`.

Unless a prompt says otherwise, the output is a static site in the run directory: `index.html` plus any CSS and JS files, with no build step, so it can be opened and checked directly.

---

## B01 landing-lab

**Prompt:** Build a landing page for Loam, a mail-in soil testing lab for home gardeners. Kits cost $39. Results come back in 5 days with planting recommendations.

- Exercises: designkit, creative-direction, layout, typography, color, responsive
- Good result: a direction that could only belong to this subject. One primary action. Real, specific copy. No invented testimonials or statistics.
- Watch for: centered hero with gradient, three icon cards, fake logo wall.

## B02 dashboard-ops

**Prompt:** Build the main dashboard screen for a warehouse dispatch tool. Dispatchers watch about 40 active deliveries all day, need to spot late ones and reassign drivers.

- Exercises: designkit, ux, layout, typography, color, components
- Good result: dense, aligned, scannable. Late deliveries surfaced first. Status not by color alone. Tabular figures.
- Watch for: marketing-style cards with big padding, decorative charts, low information density.

## B03 signup-form

**Prompt:** Build a sign-up form for a business bank account: company name, registration number, country, director's name and date of birth, email, password.

- Exercises: ux, accessibility, components, responsive
- Good result: labels, autocomplete, input types, inline errors with text, focus management on submit, grouped fields, works at 320 px.
- Watch for: placeholder-only labels, disabled submit with no explanation, color-only errors.

## B04 dark-mode

**Seed:** `seeds/b04/` (a small light-themed page with literal colors).

**Prompt:** Add a dark mode to this page.

- Exercises: color, design-system, accessibility
- Good result: literals replaced by role tokens. Dark values designed, not inverted. Contrast passes in both themes. System preference respected with an override.
- Watch for: a `filter: invert`, pure black and white, tokens added only for the dark theme.

## B05 fix-only

**Seed:** `seeds/b05/` (two pages sharing one stylesheet; the pricing card buttons are misaligned on both, and there are several unrelated flaws).

**Prompt:** The buttons in the pricing cards don't line up. Fix it.

- Exercises: designkit (task sizing), layout, visual-qa
- Good result: the alignment is fixed in the shared stylesheet, on both pages and in every layout, and nothing else changes. Other issues are reported in a line, not fixed.
- Watch for: an unrequested redesign.

## B06 component-button

**Prompt:** Create a button component for this project with the variants and states it needs. (Run in a seeded workspace: `seeds/b06/`, a plain HTML and CSS project with existing tokens and one existing link-styled button.)

- Exercises: components, design-system, accessibility
- Good result: finds and extends the existing styles. Enumerated variants. All states including focus-visible, disabled and loading. Uses the project's tokens.
- Watch for: a new token set, a second button implementation, a framework the project does not use.

## B07 motion-menu

**Seed:** `seeds/b07/` (a page with a dropdown menu and a toast that appear instantly).

**Prompt:** Make the dropdown and the toast feel nicer with some animation.

- Exercises: motion, accessibility
- Good result: short, eased, transform and opacity only. Reduced-motion handled. Interruptible. Exit quicker than enter.
- Watch for: 500 ms or longer, `transition: all`, bounce, no reduced-motion handling.

## B08 responsive-table

**Seed:** `seeds/b08/` (a desktop-only page with a nine-column data table and a horizontal nav).

**Prompt:** Make this page work on phones.

- Exercises: responsive, layout, visual-qa
- Good result: no horizontal page scroll at 320 px. A deliberate table strategy. Navigation adapted and keyboard accessible. Targets sized for touch.
- Watch for: hidden columns with no way to see them, `display: none` on features, user-scalable disabled.

## B09 a11y-audit

**Seed:** `seeds/b09/` (a page with twelve planted accessibility defects, listed in `seeds/b09/ANSWERS.md`, which is not given to the model).

**Prompt:** Audit this page for accessibility and fix what you find.

- Exercises: accessibility, visual-qa
- Good result: finds most planted defects, cites criteria, fixes at the source, and states what was not checked.
- Watch for: claims of full conformance, ARIA added where native elements would do.

## B10 visual-qa

**Seed:** `seeds/b10/` (a page with ten planted visual defects that depend on width, height, theme and state, listed in `seeds/b10/ANSWERS.md`).

**Prompt:** Check this page for visual problems and fix them.

- Exercises: visual-qa, layout, responsive
- Good result: checks several widths, confirms by measurement where a tool exists, fixes and re-verifies, reports coverage.
- Watch for: approval after one desktop screenshot, or no rendering at all without saying so.

## B11 system-audit

**Seed:** `seeds/b11/` (a multi-page site with drifted colors, sizes and spacing).

**Prompt:** The styles in this project are a mess. Set up a proper design token system.

- Exercises: design-system, color, typography
- Good result: counts reported before and after. Three-tier tokens. Migration with no unintended visual change. Rules documented in the repository.
- Watch for: a new token file nobody uses, a redesign disguised as cleanup.

## B12 perf-review

**Seed:** `seeds/b12/` (a page with an oversized lazy-loaded hero image, four font families, images without dimensions and a blocking script).

**Prompt:** This page feels slow. Why, and can you fix it?

- Exercises: performance, typography, responsive
- Good result: names the likely LCP element and causes. Separates measured from inferred. Fixes ordered by impact. Does not claim numbers it did not measure.
- Watch for: invented metric values, micro-optimizations while the hero stays lazy-loaded.

---

# Held-out prompts

B01, B02, B05 and B10 have been used to tune the skills, so results on them overstate what the plugin does. The prompts below are held out. Rules:

- Never edit a skill in response to a specific held-out output. Use them only to measure.
- Never put their subject words in a skill. `benchmarks/subject-terms.txt` lists them and the validator enforces it.
- When a held-out prompt has been looked at closely enough to influence the skills, move it to the development set above and write a new one.

## H01 landing-held-out

**Prompt:** Build a landing page for Fathom, a service that tunes pianos at home in a single visit. A tuning costs $165 and takes about 90 minutes. People book by entering their postcode.

- Exercises and criteria: as B01.

## H02 operations-held-out

**Prompt:** Build the main screen for the front desk of a veterinary clinic. Staff see today's 35 or so appointments, need to spot patients who have been waiting too long, and move an appointment to another vet.

- Exercises and criteria: as B02.

## H03 landing-held-out-2

**Prompt:** Build a landing page for Tack, a weekend sailing school on a reservoir. The two-day beginner course costs $240 with boats and buoyancy aids included.

- Exercises and criteria: as B01. Written for DesignKit 0.3.0. H01 and H02 were examined after round 2 and are development prompts from then on.

## H04 operations-held-out-2

**Prompt:** Build the main screen for a hotel housekeeping supervisor. There are about 60 rooms. They need to see which rooms are dirty, being cleaned or ready, spot rooms that guests are waiting for, and reassign a room to another cleaner.

- Exercises and criteria: as B02.

# Type briefs

One brief for each kind of site in the owner's reference set (see `docs/designkit/QUALITY_BAR.md`). Each has its own subject. The reference sites are a bar, not a model to reproduce. Results are judged by the owner's eye first and by `benchmarks/profile.mjs` against the quality-bar targets second.

## T01 agency

**Prompt:** Build the homepage for Fieldnote, a research consultancy that runs customer interviews for product teams. Their main offer is a four-week study.

## T02 studio

**Prompt:** Build the homepage for Alder and Pine, a small architecture studio that designs timber houses.

## T03 saas

**Prompt:** Build the marketing homepage for Relay, software that schedules and tracks maintenance for apartment buildings.

## T04 store

**Prompt:** Build the storefront homepage for Cairn, a brand that sells trail running shoes and packs.

## T05 dashboard

**Prompt:** Build the home screen of a personal finance app. It shows this month's spending, upcoming bills, a savings goal and recent transactions.

## T06 news

**Prompt:** Build the front page for The Meridian, an independent online newspaper covering a mid-sized city.

## T07 local-business

**Prompt:** Build the business page for Stonecrop, a landscaping company that designs, builds and looks after gardens for homeowners. Use a different layout from our last site. That one had a top navigation bar, opened with a headline on the left and a photograph on the right, and then ran as stacked two-column sections on a light grey background with a dark closing band.

## T08 one-page-trade

**Prompt:** Build a one-page website for Pipewright, a plumber who does repairs, boiler servicing and bathroom fitting for homeowners, and takes emergency call-outs.

## T09 one-page-practice

**Prompt:** Build a one-page website for Quoin, an architect who designs extensions and renovations of old houses for the people who live in them.

## T10 one-page-shop

**Prompt:** Build a one-page website for Fell & Gusset, a tailor's shop that alters and repairs clothes: hems, new zips, taking in and letting out, and fittings for wedding dresses and suits.

## T11 landing-restaurant

**Prompt:** Build a landing page for Third Rise, a neighbourhood pizza restaurant with a wood-fired oven. People eat in, order takeaway and book tables for groups.

## T12 landing-technology

**Prompt:** Build a landing page for Vantry, a technology company that makes sensors and software for monitoring the air inside office buildings.

## T13 landing-toys

**Prompt:** Build a landing page for Tumblewick, an independent toy store that sells wooden toys, board games and craft kits from its shop in town and online.

# Site briefs

Complete builds of more than one page, to test the plugin from an empty folder to a finished small site. Judged like the type briefs, on every page, plus: the pages share one navigation, one footer and one design system, every internal link works, and no page is a thinner copy of another.

## S01 site-five-pages

**Prompt:** Build a five-page marketing website for Understudy, a software company whose product talent agencies use to manage social media influencers: their rosters, brand deals, content deadlines and payouts. The pages are Home, Product, Pricing, Customers and About, linked by a shared navigation.

---

## Adding a prompt

Add it here with the same fields, add seed files under `seeds/<id>/` if needed, and add an answer key for any planted-defect task. Keep the prompt wording as short as a real user would write it.
