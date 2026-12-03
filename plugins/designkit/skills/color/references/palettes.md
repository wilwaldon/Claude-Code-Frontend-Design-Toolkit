# Building palettes

## Why OKLCH

`oklch(L C H)` separates lightness (0 to 1), chroma (0 to about 0.4) and hue (0 to 360 degrees). Its lightness tracks how light a color looks, so two colors with the same L have similar visual weight and similar contrast against a given background. HSL does not have this property: a yellow and a blue at the same HSL lightness look nothing alike.

Practical consequences:

- A ramp built by stepping L evenly looks even.
- Swapping the hue of a ramp keeps contrast relationships roughly intact, which makes theming and multi-brand systems workable.
- Contrast is still verified by measurement. Similar L is a strong hint, not a guarantee.

All current engines support `oklch()`. Add a fallback color only when the project's browser targets include engines without it.

## A neutral ramp

Neutrals do most of the work. Give them a small chroma in the accent's hue so they feel related to it.

```css
:root {
  --hue: 255;                         /* source: brand blue */
  --gray-1:  oklch(0.99 0.003 var(--hue));
  --gray-2:  oklch(0.97 0.004 var(--hue));
  --gray-3:  oklch(0.94 0.006 var(--hue));
  --gray-4:  oklch(0.90 0.008 var(--hue));
  --gray-5:  oklch(0.84 0.010 var(--hue));
  --gray-6:  oklch(0.74 0.012 var(--hue));
  --gray-7:  oklch(0.62 0.014 var(--hue));
  --gray-8:  oklch(0.52 0.014 var(--hue));
  --gray-9:  oklch(0.42 0.014 var(--hue));
  --gray-10: oklch(0.32 0.012 var(--hue));
  --gray-11: oklch(0.23 0.010 var(--hue));
  --gray-12: oklch(0.16 0.008 var(--hue));
}
```

Typical light-theme use: steps 1 to 3 for backgrounds and surfaces, 4 to 6 for borders, 7 and up for text. Steps 8 or 9 and darker usually pass 4.5:1 on step 1. Measure to confirm.

## An accent ramp

1. Place the brand color. Convert it to OKLCH and find which lightness step it sits nearest. That step becomes the anchor.
2. Step lightness above and below at the same intervals as the neutral ramp.
3. Shape chroma: highest around the middle steps, lower toward both ends. Very light and very dark colors cannot hold high chroma inside the display gamut.
4. Check the step used for filled buttons: white or near-black text on it must pass 4.5:1. If the brand color fails, use a neighboring step for buttons and keep the brand color for non-text uses.
5. Check the step used for accent-colored text and links on the page background.

Some hues need hand adjustment. Yellow is light at full chroma and needs dark text on it. Blue is dark at full chroma and can vibrate against black.

## Status colors

Derive each at similar lightness and chroma to the accent so they feel like one family. Each status needs three values: a strong fill, a subtle background, and a text color that passes on the subtle background.

| Status | Typical hue range |
|---|---|
| Danger | 20 to 30 |
| Warning | 70 to 90 |
| Success | 145 to 160 |
| Info | 230 to 250 |

Warning yellow rarely passes as text on white. Use a darker amber for text and keep the bright value for fills with dark text.

## Mapping roles to steps

```css
:root {
  --background:     var(--gray-1);
  --surface:        var(--gray-2);
  --surface-raised: white;
  --border:         var(--gray-4);
  --border-strong:  var(--gray-6);
  --text:           var(--gray-12);
  --text-muted:     var(--gray-9);
  --accent:         var(--accent-9);
  --accent-hover:   var(--accent-10);
  --on-accent:      white;
  --focus:          var(--accent-8);
}
```

Components reference only the role names on the left.

## Derived states

Where supported, derive states from a role so one change propagates:

```css
.button:hover  { background: color-mix(in oklch, var(--accent) 88%, black); }
.button:active { background: color-mix(in oklch, var(--accent) 78%, black); }
.badge         { background: oklch(from var(--accent) 0.95 0.04 h); }
```

## Wide gamut

Displays that support Display P3 can show more saturated colors than sRGB. OKLCH values outside sRGB are clipped by browsers on narrower displays. If extra saturation matters, define the sRGB value first and override inside `@media (color-gamut: p3)`. Do not rely on out-of-gamut color for contrast or meaning.

## Measuring contrast

WCAG contrast ratio is `(L1 + 0.05) / (L2 + 0.05)` where L1 and L2 are the relative luminance of the lighter and darker colors. Relative luminance comes from linearized sRGB channels weighted 0.2126 for red, 0.7152 for green and 0.0722 for blue. Compute it with a small script or a browser's developer tools. For semi-transparent colors, composite onto the background first and measure the result.

## Common faults

| Fault | Fix |
|---|---|
| Pure gray text on a tinted background looks dirty | Tint the text toward the background hue |
| Many unrelated accent colors | Reduce to one accent and derive the rest |
| Light gray text for hierarchy fails contrast | Use a step that passes, and reduce size or weight for hierarchy |
| Saturated color on saturated color vibrates | Separate with a neutral, or reduce the chroma of one |
| Borders as dark as text | Drop borders two or three steps lighter |
| A gradient with a gray band in the middle | Interpolate in OKLCH, or pick nearer hues |
