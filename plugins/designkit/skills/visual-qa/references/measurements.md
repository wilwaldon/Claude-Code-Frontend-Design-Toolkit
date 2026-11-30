# Measurement snippets

Small read-only scripts to run in the page through whatever browser tool is available. They change nothing. Each returns data to confirm or dismiss a suspected defect. Adapt selectors to the page.

## Horizontal overflow

```js
(() => {
  const vw = document.documentElement.clientWidth;
  const overflow = document.documentElement.scrollWidth - vw;
  const offenders = [...document.querySelectorAll('body *')]
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && (r.right > vw + 1 || r.left < -1))
    .slice(0, 15)
    .map(({ el, r }) => ({
      tag: el.tagName.toLowerCase(),
      cls: String(el.className).slice(0, 60),
      left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width),
    }));
  return { viewport: vw, overflowPx: overflow, offenders };
})()
```

The outermost offender is usually a symptom. The innermost element with a fixed or minimum width is the cause.

## Clipped content

```js
[...document.querySelectorAll('body *')]
  .filter((el) => {
    const s = getComputedStyle(el);
    const clips = /hidden|clip/.test(s.overflowX + s.overflowY) || s.textOverflow === 'ellipsis';
    return clips && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1);
  })
  .slice(0, 20)
  .map((el) => ({
    tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 60),
    text: el.textContent.trim().slice(0, 50),
    hiddenX: el.scrollWidth - el.clientWidth, hiddenY: el.scrollHeight - el.clientHeight,
  }))
```

Intentional clipping (carousels, scroll areas, deliberate truncation) will appear too. Judge each.

## Overlap between elements

```js
((selector) => {
  const items = [...document.querySelectorAll(selector)].map((el) => ({ el, r: el.getBoundingClientRect() }));
  const hits = [];
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i], b = items[j];
    if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
    const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (w > 1 && h > 1) hits.push({ a: a.el.textContent.trim().slice(0, 30), b: b.el.textContent.trim().slice(0, 30), w: Math.round(w), h: Math.round(h) });
  }
  return hits.slice(0, 20);
})('button, a, input, h1, h2, h3, p, img')
```

## Alignment and gaps

```js
((selector) => {
  const r = [...document.querySelectorAll(selector)].map((el) => el.getBoundingClientRect());
  return {
    lefts: [...new Set(r.map((x) => Math.round(x.left)))],
    tops: [...new Set(r.map((x) => Math.round(x.top)))],
    heights: [...new Set(r.map((x) => Math.round(x.height)))],
    gapsY: r.slice(1).map((x, i) => Math.round(x.top - r[i].bottom)),
  };
})('.card')
```

Several nearly equal values in `lefts` or `gapsY` indicate misalignment or uneven spacing.

## Contrast ratio

```js
((selector) => {
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const parse = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { rgb: m.slice(0, 3), a: m[3] ?? 1 }; };
  const bgOf = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = parse(getComputedStyle(e).backgroundColor);
      if (c.a > 0.99) return c.rgb;
    }
    return [255, 255, 255];
  };
  return [...document.querySelectorAll(selector)].slice(0, 40).map((el) => {
    const s = getComputedStyle(el);
    const fg = parse(s.color).rgb, bg = bgOf(el);
    const [hi, lo] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    return { text: el.textContent.trim().slice(0, 40), size: s.fontSize, weight: s.fontWeight, ratio: +((hi + 0.05) / (lo + 0.05)).toFixed(2) };
  });
})('p, a, button, label, span, h1, h2, h3, li, td, th')
```

Limits: this assumes colors are reported in an RGB form, ignores semi-transparent text and backgrounds, gradients and images. For those, sample the screenshot or composite by hand. Treat a result near a threshold as needing a closer check.

## Target sizes

```js
[...document.querySelectorAll('a, button, input, select, textarea, [role="button"], [tabindex]')]
  .map((el) => ({ el, r: el.getBoundingClientRect() }))
  .filter(({ r }) => r.width > 0 && (r.width < 24 || r.height < 24))
  .slice(0, 30)
  .map(({ el, r }) => ({ name: (el.getAttribute('aria-label') || el.textContent).trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }))
```

Inline links in running text are exempt from the minimum size.

## Type and color inventory

```js
(() => {
  const count = (arr) => Object.entries(arr.reduce((m, v) => ((m[v] = (m[v] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
  const els = [...document.querySelectorAll('body *')].filter((el) => el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const s = els.map((el) => getComputedStyle(el));
  return {
    fontSizes: count(s.map((x) => x.fontSize)),
    families: count(s.map((x) => x.fontFamily.split(',')[0].trim())),
    weights: count(s.map((x) => x.fontWeight)),
    colors: count(s.map((x) => x.color)).slice(0, 15),
  };
})()
```

Many font sizes or text colors with low counts point to off-scale values.

## Images

```js
[...document.images].map((img) => ({
  src: img.currentSrc.split('/').pop().slice(0, 40),
  natural: `${img.naturalWidth}x${img.naturalHeight}`,
  rendered: `${Math.round(img.clientWidth)}x${Math.round(img.clientHeight)}`,
  broken: img.complete && img.naturalWidth === 0,
  upscaled: img.naturalWidth > 0 && img.naturalWidth < img.clientWidth * devicePixelRatio * 0.9,
  noAlt: !img.hasAttribute('alt'),
  noDimensions: !img.getAttribute('width') && getComputedStyle(img).aspectRatio === 'auto',
}))
```

## Keyboard walk

Press Tab repeatedly with the tool's key input. After each press, record `document.activeElement` (tag, accessible name) and capture the screen. Check that the order follows reading order and that the focus indicator is visible in each capture. Scripts cannot fully simulate Tab order. Use real key presses.

## Loaded fonts

```js
[...document.fonts].map((f) => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }))
```

A face with status `error`, or a family in the styles that is missing here, explains fallback or faux styles.
