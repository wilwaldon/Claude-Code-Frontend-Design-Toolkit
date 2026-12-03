# Font loading

Web fonts are a design decision with a performance cost. Loading them badly causes invisible text, layout shift and slow first render.

## Decide what to load

- Count the files. Each weight and style of a static family is a separate download. Two families at three weights with italics can be twelve files. Most designs need three or four.
- A variable font replaces many static files with one. It is worth it when three or more weights or a width axis are in use. For one or two weights, static files are usually smaller.
- System font stacks load nothing. For tools and dashboards they are often the right call:

```css
font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

- Check the license of any font before adding it to a project. Fonts are software with their own terms. Do not add font files the user has not approved.

## Serve them well

- Self-host from the same origin as the site when the license allows. It avoids an extra connection and third-party requests.
- Use WOFF2. No other format is needed for current browsers.
- Subset to the scripts in use, and declare `unicode-range` so unneeded subsets are never fetched.
- Preload only the one or two files needed for text visible on first render. Preloading everything competes with more important resources.

```html
<link rel="preload" href="/fonts/text-regular.woff2" as="font" type="font/woff2" crossorigin>
```

## Control the swap

`font-display` decides what happens while the font downloads.

| Value | Behavior | Use for |
|---|---|---|
| `swap` | Fallback shows at once, swaps when ready | Body text and most cases |
| `optional` | Uses the web font only if it arrives almost immediately | When stability matters more than the brand face |
| `fallback` | Brief invisible period, then fallback, short swap window | A middle ground |
| `block` | Text invisible while loading | Icon fonts only, and prefer SVG icons |

## Prevent layout shift from the swap

A fallback with different metrics changes line breaks and heights when the web font arrives. Define a metric-adjusted fallback face so both occupy the same space.

```css
@font-face {
  font-family: "Text Fallback";
  src: local("Arial");
  size-adjust: 104%;
  ascent-override: 92%;
  descent-override: 24%;
  line-gap-override: 0%;
}

body { font-family: "Text Face", "Text Fallback", sans-serif; }
```

Tune the percentages by overlaying the two fonts and adjusting until line breaks match. Many frameworks generate these values automatically for fonts loaded through their font tooling. Use that when it exists.

## Variable fonts

- Declare the supported range in the `@font-face` rule: `font-weight: 100 900;`.
- Use standard properties (`font-weight`, `font-stretch`, `font-style`) before reaching for `font-variation-settings`, which does not cascade per axis.
- An optical size axis, when present, adjusts letterforms for small and large sizes automatically. Leave `font-optical-sizing` on.
- Pick a small number of weights from the range and use them as tokens. A continuous axis is not a reason to use fifteen weights.

## OpenType features worth using

```css
.table-num  { font-variant-numeric: tabular-nums lining-nums; }
.prose      { font-variant-numeric: oldstyle-nums proportional-nums; }
.fraction   { font-variant-numeric: diagonal-fractions; }
.smallcaps  { font-variant-caps: all-small-caps; letter-spacing: 0.04em; }
```

Use the high-level `font-variant-*` properties. They fall back gracefully when a font lacks the feature.

## Checklist

- Number of font files on first load is known and justified.
- Critical font preloaded, others not.
- `font-display` set on every face.
- Fallback metrics tuned, or measured shift is negligible.
- No faux bold or italic appears anywhere, which would signal a missing file.
- Text is readable before fonts arrive.
