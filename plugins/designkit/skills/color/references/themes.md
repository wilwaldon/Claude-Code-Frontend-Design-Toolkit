# Themes and dark mode

## Structure

A theme is a mapping from roles to values. Components never know which theme is active.

```css
:root {
  color-scheme: light dark;
  --background: var(--gray-1);
  --text: var(--gray-12);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --background: var(--gray-dark-1);
    --text: var(--gray-dark-12);
  }
}

:root[data-theme="dark"] {
  --background: var(--gray-dark-1);
  --text: var(--gray-dark-12);
}
```

- Follow the system setting by default. Offer an explicit override with three options: system, light, dark. Persist the choice.
- Apply the stored choice before first paint, so the page does not flash the wrong theme.
- Where the project targets browsers that support it, `light-dark()` lets one declaration hold both values.
- Follow the convention the project's styling system already uses for themes. Do not introduce a second mechanism.

## Dark theme rules

Dark mode is designed, not inverted.

1. **Background.** A very dark neutral with a little hue, around L 0.14 to 0.18, is easier on the eyes than pure black and lets shadows and raised surfaces read. Pure black suits OLED-focused media surfaces and little else.
2. **Elevation.** Raised surfaces are lighter than what they sit on. Shadows are nearly invisible on dark backgrounds, so separate layers with surface steps and hairline borders.
3. **Text.** Off-white, around L 0.93 to 0.96. Pure white on near-black is harsh for long reading and causes halation for some readers. Muted text still passes 4.5:1.
4. **Accent.** Lighter and less saturated than in the light theme. A color chosen for white backgrounds usually glows or fails contrast on dark. Pick a different step of the same ramp.
5. **Status colors.** Same treatment. Subtle status backgrounds are dark tints, with lighter text on them.
6. **Borders.** Slightly lighter than the surface. Low contrast is fine for dividers. Control outlines still need 3:1.
7. **Images and media.** Check logos, illustrations and screenshots on dark. Provide alternates or a backing surface where they break. Consider slightly dimming bright photographs.
8. **Focus.** The indicator must be visible on every dark surface. A two-color ring, light inside and dark outside, works on any background.

## Building the dark ramp

Do not simply reverse the light ramp. Build a second ramp with its own lightness steps: small steps at the dark end so surfaces can be told apart, larger steps in the middle.

```css
:root {
  --gray-dark-1:  oklch(0.16 0.008 var(--hue));
  --gray-dark-2:  oklch(0.19 0.009 var(--hue));
  --gray-dark-3:  oklch(0.22 0.010 var(--hue));
  --gray-dark-4:  oklch(0.26 0.012 var(--hue));
  --gray-dark-5:  oklch(0.31 0.013 var(--hue));
  --gray-dark-6:  oklch(0.38 0.014 var(--hue));
  --gray-dark-7:  oklch(0.48 0.014 var(--hue));
  --gray-dark-8:  oklch(0.60 0.013 var(--hue));
  --gray-dark-9:  oklch(0.70 0.012 var(--hue));
  --gray-dark-10: oklch(0.80 0.010 var(--hue));
  --gray-dark-11: oklch(0.88 0.008 var(--hue));
  --gray-dark-12: oklch(0.95 0.005 var(--hue));
}
```

## Other themes

- **High contrast.** Respond to `prefers-contrast: more` by strengthening borders, removing subtle backgrounds that carry meaning, and raising muted text. Respond to forced-colors mode by not fighting it: use real borders and system color keywords, and avoid conveying state through background images or box shadows alone.
- **Brand themes.** With role tokens and perceptual ramps, a new brand is a new hue and anchor step. Re-measure contrast for each brand. Yellow and lime accents need dark text on fills.
- **Scoped themes.** A dark sidebar inside a light page sets the role variables on that container. Components inside need no changes.

## Testing a theme

For each theme, look at and measure:

- Body, muted and link text on background, surface and raised surface.
- Text on accent and on each status fill and subtle background.
- Borders of inputs and buttons against their surroundings.
- Focus indicator on each surface.
- Hover, pressed, selected and disabled states.
- Charts and data colors.
- Images, logos and embedded content.
- Native controls, scrollbars and form autofill colors.

A theme that was only checked on the home page is not finished. Check the densest screen and one form.
