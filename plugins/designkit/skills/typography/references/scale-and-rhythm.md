# Scale and rhythm

## Building a scale

1. Fix the body size. 1rem (16 pixels by default) for reading interfaces. 0.875rem for compact tools, with 1rem still used for long text.
2. Choose a ratio.

| Ratio | Name | Character | Use |
|---|---|---|---|
| 1.125 | Major second | Very even | Dense data interfaces |
| 1.2 | Minor third | Calm | Applications, documentation |
| 1.25 | Major third | Clear steps | General purpose |
| 1.333 | Perfect fourth | Pronounced | Content sites, marketing |
| 1.5 | Perfect fifth | Dramatic | Display-led pages with little text |

3. Generate steps up and down from the body size, then round to sensible values. A scale is a tool, so adjust a step by a pixel when it looks wrong.
4. Name steps by role or by size token, not by element: `text-sm`, `text-base`, `text-lg`, `heading-md`, `display`. Elements map to tokens. Tokens do not map to elements.
5. Give each step its own line height and, where needed, tracking and weight. A type token is a bundle, not only a size.

Worked example at ratio 1.25 from 1rem:

```css
:root {
  --text-xs:   0.8rem;     /* captions, meta */
  --text-sm:   0.875rem;   /* secondary text, dense tables */
  --text-base: 1rem;       /* body */
  --text-lg:   1.25rem;    /* lead paragraph, small headings */
  --text-xl:   1.563rem;   /* section headings */
  --text-2xl:  1.953rem;   /* page headings */
  --text-3xl:  2.441rem;   /* display */

  --leading-tight: 1.15;   /* 2xl and up */
  --leading-snug:  1.3;    /* lg, xl */
  --leading-body:  1.6;    /* base, sm */
}
```

## Fluid sizes

Scale display sizes with the viewport between two bounds. Keep a `rem` term in the preferred value so browser zoom still changes the size.

```css
h1 { font-size: clamp(2rem, 1.2rem + 3.5vw, 3.5rem); }
```

- Apply fluid sizing to the top one or two steps only. Body and interface text stay fixed.
- Check the smallest and largest results, and a width in between.
- A viewport unit alone, without a `rem` term, ignores zoom and fails accessibility requirements.

## Vertical rhythm

Exact baseline grids are rarely worth the effort on the web. Consistent proportional spacing is.

- Derive spacing around text from the spacing scale, not from arbitrary values.
- Paragraph gap: about one line of body text.
- Heading spacing: clearly more above than below. A ratio near two to one works.
- Lists: items closer together than paragraphs. Nested lists closer still.
- Keep a component's internal text spacing constant wherever the component appears.

## Measure in practice

```css
.prose { max-width: 66ch; }
.prose h1, .prose h2 { max-width: 30ch; text-wrap: balance; }
.caption { max-width: 45ch; }
```

- `ch` is the width of the zero in the current font, so it tracks the typeface.
- In multi-column layouts, set the measure on the text block and let the column be wider if it must be.
- On narrow screens the measure will be short. Keep side padding of at least 1rem and do not reduce the font size to fit more characters.

## Hierarchy recipes

Three ways to separate a heading from body text. Use one consistently.

| Method | Heading | Body |
|---|---|---|
| Size-led | Much larger, same weight | Base size |
| Weight-led | Same or slightly larger, heavier | Base size, regular |
| Voice-led | Different family | Base family |

For secondary text, change one of: a calmer color, a smaller step, or a lighter weight. Changing all three makes it disappear.

## Dense interfaces

- Use the smaller ratios and a reduced set of sizes: often only 12, 13 or 14, and 16.
- Lean on weight and color for hierarchy, since size contrast is limited.
- Tabular figures everywhere numbers stack.
- Line height can drop to about 1.35 to 1.45 for single-line rows, with row padding supplying the space.
- Truncate with care and keep the full value reachable.

## Long-form reading

- 18 to 20 pixels for body on wide screens is comfortable. Line height 1.6 to 1.75.
- Generous but not extreme margins. One column.
- Styled block quotes, lists, code, tables, figures and captions, since real content contains all of them.
- Hyphenation helps narrow columns in languages that support it. Set the document language so it works.
