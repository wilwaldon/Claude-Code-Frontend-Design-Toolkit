# Diagnosis by metric

For each metric: what it is made of, the common causes in rough order of likelihood, how to check, and the fix.

## Largest Contentful Paint

LCP time is the sum of four parts. Find which part is large before fixing anything.

| Part | Meaning | Large when |
|---|---|---|
| Time to first byte | Server responds | Slow server, redirects, no caching, distant origin |
| Resource load delay | Time until the LCP resource starts loading | The browser discovers the resource late |
| Resource load duration | Download time | The file is too large or the connection is contended |
| Element render delay | Time from loaded to painted | Render-blocking CSS or script, client-side rendering, font blocking |

**Causes and fixes**

| Cause | Check | Fix |
|---|---|---|
| LCP image discovered late | Image is a CSS background, injected by script, or lazy-loaded | Use an `img` in the HTML, remove lazy loading, add `fetchpriority="high"`, preload if it must be a background |
| Image too large | Transferred size against rendered size | Resize, compress, modern format, `srcset` and `sizes` |
| Render-blocking resources | Stylesheets and synchronous scripts in the head | Inline critical CSS, defer scripts, remove unused CSS, drop blocking imports |
| Content rendered by client script | Initial HTML has no main content | Server or static rendering for the first view |
| Web font blocks text | LCP is a text block waiting on a font | `font-display: swap` or `optional`, preload the font, match fallback metrics |
| Slow server response | TTFB in the trace | Cache, move work off the request path, use a CDN |
| Many competing requests | Dozens of early requests at high priority | Lower priority or delay non-critical requests |

## Cumulative Layout Shift

A shift is counted when a visible element moves without a recent user input. Identify which elements moved and when.

| Cause | Check | Fix |
|---|---|---|
| Images or video without dimensions | Missing `width` and `height` or aspect ratio | Add dimensions or `aspect-ratio` |
| Embeds, ads, iframes loading late | Containers start at zero height | Reserve space with a minimum height or ratio |
| Web font swap | Text reflows when the font arrives | Metric-matched fallback, or `font-display: optional` |
| Content inserted above existing content | Banners, consent bars, late-loaded headers | Reserve the space, overlay instead of pushing, or insert below the viewport |
| Async data replacing placeholders of a different size | Skeleton and final layout differ | Match the placeholder to final dimensions |
| Animating layout properties | `top`, `height`, `margin` transitions | Use `transform` |
| Late-applied styles | Styles arriving after first paint | Deliver critical CSS with the document |

Shifts within 500 ms of a user input are excluded, so expanding content on click is fine if it responds promptly.

## Interaction to Next Paint

An interaction has three phases. Measure which is long.

| Phase | Meaning | Long when |
|---|---|---|
| Input delay | Waiting for the main thread | Other script is running: long tasks, timers, third parties, hydration |
| Processing time | Event handlers run | Heavy handler work, large state updates, synchronous computation |
| Presentation delay | Style, layout and paint after handlers | Large DOM, expensive styles, layout thrash, big re-renders |

**Causes and fixes**

| Cause | Check | Fix |
|---|---|---|
| Long tasks during or before interaction | Trace shows tasks over 50 ms | Split work, yield between chunks, defer non-urgent work |
| Handler does everything synchronously | Processing time dominates | Update the visible state first, then do heavy work after the next paint |
| Re-rendering too much | A small change updates a large tree | Narrow the update, memoize, move state down, virtualize |
| Large DOM | Many thousands of nodes | Reduce depth and count, paginate, virtualize |
| Layout thrash | Reads and writes interleaved in a loop | Batch reads, then writes |
| Heavy third-party scripts | Third-party time in the trace | Load later, load on interaction, or remove |
| Hydration blocking early input | Interactions slow just after load | Hydrate progressively or partially, where the framework supports it |

A good pattern for any costly interaction: give visual feedback immediately, schedule the expensive work, and render the result when ready.

## Script weight

- Inspect the build output for the largest modules. A few dependencies usually account for most of the size.
- Look for whole libraries imported for one function, duplicated versions of one package, and polyfills for browsers the project does not support.
- Load route-specific and interaction-specific code on demand.
- Move work to build time or the server where the stack allows.
- Prefer platform features to libraries: native dialog, popover, form validation, scroll-driven animation, the Intl formatters.

## CSS weight and cost

- Remove unused styles through the project's existing tooling.
- Avoid deep descendant selectors over huge DOMs and universal selectors in hot paths.
- `content-visibility: auto` with `contain-intrinsic-size` skips rendering of off-screen sections.
- Containment (`contain: layout paint`) limits how far a change propagates.

## Images

| Check | Fix |
|---|---|
| Format | AVIF or WebP for photographs, SVG for vector art, with a fallback only if required |
| Dimensions | Serve close to rendered size times device pixel ratio, capped at 2x for most content |
| Responsive | `srcset` and `sizes` for anything that changes size with the viewport |
| Loading | `loading="lazy"` below the fold, eager with high priority for the LCP image |
| Decoding | `decoding="async"` for non-critical images |
| Placeholders | A dominant color or tiny blurred preview, with reserved dimensions |

## Long lists and tables

- Under a few hundred simple rows: render them all.
- Thousands of rows: virtualize so only visible rows exist in the DOM, or paginate.
- Virtualization breaks find-in-page and can harm accessibility. Keep row counts and positions exposed, and prefer pagination where users need to search the page.

## Third parties

- List every third-party script, what it is for and who owns it.
- Measure each one's cost in the trace.
- Load with `async` or `defer`. Delay non-essential ones until idle or interaction.
- Use a facade for heavy embeds: a static preview that loads the real embed on click.
- Remove what no one can justify.

## Caching and delivery

- Fingerprinted static assets with long cache lifetimes.
- Compression for text assets.
- Preconnect only to origins needed early, and to few of them.
- Avoid redirect chains on the entry URL.

## Reading a trace, in order

1. Find the LCP element and its timing breakdown.
2. Find layout shift entries and the elements that moved.
3. Find long tasks and what script caused them.
4. Find the largest transfers and the render-blocking requests.
5. Reproduce a slow interaction and read its three phases.
