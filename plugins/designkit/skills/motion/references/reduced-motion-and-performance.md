# Reduced motion and performance

## Reduced motion

Some people experience dizziness, nausea or distraction from interface motion. The `prefers-reduced-motion: reduce` setting is their request. Honor it by removing movement, not by removing information.

### Replacement table

| Motion | Under reduced motion |
|---|---|
| Slide, fly-in, large translate | Short opacity fade, or instant |
| Scale or zoom transitions | Opacity fade |
| Parallax, scroll-linked movement | Static |
| Page or view transition with movement | Crossfade, or instant |
| Auto-playing carousel, marquee, background video | Stopped, with a manual control |
| Looping decorative animation | Stopped on a representative frame |
| Spinner | Keep. Or replace with a static "Loading" label or a slow pulse. |
| Progress bar | Keep. It carries information. |
| Press and hover color change | Keep. No movement involved. |
| Small press scale | Remove, keep the color change |
| Bounce and overshoot | Remove |
| Smooth scrolling | `scroll-behavior: auto` |
| Focus movement | Keep, instant |

Sources disagree on whether to zero out all durations or to swap in gentler motion. The position here: swap movement for opacity or nothing, and keep anything that conveys state. A blanket zero is an acceptable safety net, not the design.

### Implementation

Write motion as an enhancement so the default is safe:

```css
.panel { opacity: 1; }

@media (prefers-reduced-motion: no-preference) {
  .panel {
    transition: transform var(--duration-base) var(--ease-out),
                opacity var(--duration-base) var(--ease-out);
  }
  .panel[data-state="closed"] { transform: translateY(8px); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .panel { transition: opacity var(--duration-fast) linear; }
  .panel[data-state="closed"] { opacity: 0; }
}
```

A global safety net for anything missed:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

In script, read the setting with `matchMedia("(prefers-reduced-motion: reduce)")` and listen for changes. Animation libraries need to be told. They do not all check on their own.

### Other requirements

- Anything that moves, blinks or scrolls automatically for more than five seconds alongside other content needs a way to pause, stop or hide it.
- Nothing flashes more than three times per second.
- Motion triggered by interaction can be disabled unless it is essential to the function.
- Do not hide content behind an animation that may never run. Content is present and visible without it.

## Performance

### The rendering pipeline in one paragraph

Each frame the browser may run script, recalculate style, compute layout, paint pixels and composite layers. An animation that changes only `transform` or `opacity` can skip layout and paint and run on the compositor, often off the main thread. Changing geometry properties forces layout for the element and possibly its neighbors on every frame. At 60 frames per second there are about 16 ms per frame for everything. At 120, about 8.

### Property guide

| Cost | Properties |
|---|---|
| Composite only (cheap) | `transform`, `opacity`, usually `filter` and `clip-path` on promoted layers |
| Paint (moderate) | `color`, `background-color`, `box-shadow`, `border-color`, `outline` |
| Layout (expensive) | `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `border-width`, `font-size`, `line-height` |

- Move with `translate`, resize visually with `scale`, reveal with `opacity` or `clip-path`.
- Animating height for expand and collapse: use grid row sizing from `0fr` to `1fr`, or the `interpolate-size` and `calc-size()` features where supported, or a transform-based technique. Accept a simple instant change if those are not available.
- Animating a shadow: crossfade the opacity of a pseudo-element that holds the larger shadow.
- Large blurs and backdrop filters are expensive to paint. Keep blurred areas small and do not animate the blur radius.

### Rules

- Never `transition: all`. List the properties. `all` animates things you did not intend and prevents optimization.
- `will-change` promotes an element to its own layer, which costs memory. Sources disagree on using it up front. The position here: add it only after measuring a problem, apply it just before the animation and remove it after, and never apply it broadly.
- Batch DOM reads before writes within a frame. Reading layout after writing styles forces a synchronous layout.
- Drive script animations with `requestAnimationFrame` or the Web Animations API, never timers.
- Pause animations that are off screen or in background tabs. Use an intersection observer for loops.
- Infinite animations keep the compositor or main thread busy and drain batteries. Stop them when their purpose ends.
- Animating many elements at once: reduce the count, animate a parent, or use a canvas for particle-like effects.

### Diagnosis by symptom

| Symptom | Likely cause | Check |
|---|---|---|
| Stutter during a transition | Layout-triggering property animated, or heavy script on the main thread | Record a performance trace. Look for layout and long tasks in each frame. |
| Smooth on desktop, janky on phone | Too many or too large layers, expensive paint (blur, shadow) | Throttle CPU in developer tools. Inspect layers. |
| First run janky, later runs smooth | Layer creation, image decode or font load at animation start | Prepare the layer just before, preload assets |
| Jump at the start or end | Animated state differs from the resting state, or transform origin is wrong | Compare first and last keyframes with the static styles |
| Animation restarts or snaps on fast clicks | Keyframe animation used where a transition should retarget | Switch to a transition or a spring |
| Page content shifts while animating | Layout affected by the animated element | Animate transform, reserve space |
| Blurry text during or after | Fractional transforms or scaling text | Round final positions, avoid scaling text, remove the transform at rest |
| Scroll feels heavy | Scroll handlers doing work, or non-passive listeners | Use scroll-driven animations or passive listeners plus `requestAnimationFrame` |

### Claims

Do not state that an animation is smooth without measuring it. When no profiling tool is available, say the performance is unverified and list what was done to make jank unlikely.
