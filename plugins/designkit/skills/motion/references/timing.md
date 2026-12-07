# Timing, easing and springs

## Why these durations

- Below about 80 ms a change reads as instant. Useful for feedback that should feel direct.
- Around 100 to 200 ms a change is seen as motion but does not make the user wait.
- Past about 400 ms the user notices waiting, and past a second attention drifts.
- Perceived speed depends on distance. A tooltip moving 4 pixels and a drawer moving 400 pixels should not share a duration. Larger travel needs more time to avoid looking abrupt, but less than proportionally.
- Repetition changes everything. An animation that is pleasant once is a tax on the hundredth viewing. Scale duration down with frequency.

## Tokens

Define a small set and use nothing else.

```css
:root {
  --duration-instant: 80ms;
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 360ms;

  --ease-out: cubic-bezier(0.2, 0, 0, 1);        /* entering, responding */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);          /* leaving the screen */
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);    /* moving between two on-screen points */
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1.2);/* slight overshoot, expressive only */
}
```

## Choosing an easing

| Situation | Curve | Reason |
|---|---|---|
| Element appears or responds to input | ease-out | Fast start feels responsive. Slow end settles. |
| Element leaves the screen entirely | ease-in, short | It accelerates away. Keep it brief so the slow start is not felt as lag. |
| Element fades out in place | ease-out, short | No travel to accelerate through. |
| Element moves or resizes while staying visible | ease-in-out | Natural start and stop. |
| Continuous: spinner, progress, marquee | linear | Constant rate is the point. |
| Color and opacity changes | ease-out or linear | Easing is barely visible on these. Keep them short. |

The browser default `ease` is a mild ease-in-out. It is acceptable for small hover effects, but a deliberate curve from the token set is better because it is consistent.

Sources of advice disagree on whether ease-in belongs in interfaces at all. The position here: it suits exits that leave the viewport and nothing else, and only at short durations. If in doubt, use ease-out.

## Springs

A spring is defined by physical parameters, not a duration, so it continues naturally from the current velocity when interrupted. That makes it the right tool for gestures and anything the user can grab or reverse.

- Use springs for drag release, sheets, swipes, toggles under direct manipulation, and layout changes that may be interrupted.
- Use duration-based curves for simple state changes, where predictability and reduced-motion handling are simpler.
- Overshoot (bounce) is expressive. Keep it at zero for routine interface motion. A small amount suits playful products and elements released from a gesture.
- In CSS, approximate a spring with the `linear()` easing function using sampled points. In script, use the project's animation library's spring.

## Enter and exit

- An exit is shorter than its entrance, about two thirds, and travels less. The user's attention has already moved on.
- An exit generally reverses the entrance path, so the element appears to return where it came from. Scale and distance can be reduced.
- Elements should not animate out and then leave an empty gap that snaps closed. Animate the surrounding layout or accept an instant change.
- The origin of a scale transform matches the trigger: a menu grows from the button that opened it.

## Press, hover and focus

- Press feedback happens on press, not on release, and within one frame. A small scale reduction (about 0.96 to 0.98) or a color step works. Larger elements need less scale change than small ones.
- Hover effects apply only where hover exists: guard with `@media (hover: hover)`, or touch devices show stuck hover states.
- Hover-in can be quick and hover-out slightly slower, which feels calmer when the pointer crosses many items.
- Focus indicators appear instantly. Do not animate a focus ring in over time.

## Stagger

- Useful to show that items are a set and to direct reading order, on first appearance only.
- Step of 20 to 50 ms. Cap the number of staggered items (about six to eight), and let the rest appear together.
- Total sequence under about 400 ms.
- Never stagger on repeat views of the same list, or on filtering and sorting results the user is waiting for.

## Loading and progress

- Under about 300 ms, show nothing. A flash of spinner is worse than none. Delay the indicator.
- Once shown, keep an indicator up for a minimum time (about 300 to 500 ms) so it does not flicker.
- Known length: a determinate bar. Unknown: an indeterminate indicator near the content affected.
- Placeholder shapes should not shimmer aggressively. A slow, low-contrast pulse or none at all.

## Scroll-linked motion

- Tie motion to scroll only when it helps orientation: a progress indicator, a header that compacts, a reveal that happens once.
- Reveal-on-scroll runs once per element, starts close to its final position, and never hides content from users who scroll fast, print, or have scripts disabled. Content is visible by default and enhanced when the feature is supported.
- Parallax and scroll-jacking are frequent causes of discomfort and lost control. Avoid altering scroll speed or direction.

## Layout and shared-element transitions

- When an element changes position or size because the layout changed, animate it from its old box to its new one using transforms. This is the first-last-invert-play technique, and libraries and the View Transitions API implement it.
- Shared-element transitions between views keep the user oriented: the thumbnail becomes the detail image. Use them for a clear parent and child relationship, not for every navigation.
- Text should not be scaled during a transition where it can be avoided. Crossfade it.
