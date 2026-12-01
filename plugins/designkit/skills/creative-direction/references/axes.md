# Direction axes

Each axis has two poles and a range between. Pick a position because of the subject and audience. Extreme positions on one or two axes with moderate positions elsewhere usually read as intentional. Extreme positions on every axis read as noise. Middle positions on every axis read as a template.

## Type voice

| Pole | Signals | Suits |
|---|---|---|
| Neutral grotesque | Efficiency, software, no opinion | Dense tools where content is the interest |
| Humanist sans | Warmth, approachability | Health, education, consumer services |
| Text serif | Authority, reading, permanence | Publishing, law, finance, long-form |
| Display serif or high contrast | Luxury, fashion, drama | Short headlines at large sizes only |
| Slab or mechanical | Sturdiness, industry | Hardware, logistics, tools |
| Monospace | Precision, data, machine origin | Developer tools, tabular data, labels |
| Expressive display | Personality, event, youth | One role only, never body text |

Questions: does the audience read long passages or scan labels? Does the domain have a typographic tradition to quote or to break from? Is there a numeral-heavy view that needs tabular figures?

## Color stance

| Position | Description |
|---|---|
| Achromatic plus one | Neutrals do the work. One hue marks the primary action and nothing else. |
| Tinted neutrals | Grays carry a slight hue so the whole surface has temperature. |
| Duotone | Two hues in fixed roles, for example ink and one spot color. |
| Content-led | The interface stays neutral so photographs, charts or user content supply the color. |
| Saturated field | Large areas of strong color. Needs few elements and large type. |
| Semantic only | Color appears only to carry meaning: status, category, change. |

Source the palette from something specific: a material, a place, a printed object, an instrument panel. A palette with a source is easier to extend consistently than one assembled from individually pleasant swatches.

## Density

- **Compact.** Small type steps, tight rows, many items visible. For experts doing repeated work. Needs strong alignment and restrained decoration.
- **Regular.** The middle. Fine for mixed audiences and general applications.
- **Roomy.** Large type, generous space, few items per view. For persuasion, reading and first-time visitors.

One product can use two densities: roomy for marketing and onboarding, compact for the working screens. Decide where the line is.

## Shape language

- **Corners.** Square, slightly eased, clearly rounded, or pill. Pick one family. Nested shapes reduce the inner radius by the padding between them so curves stay concentric.
- **Separation.** Choose a primary method: space alone, hairline borders, tonal surfaces, or shadows. Mixing all four makes a surface feel busy.
- **Line weight.** Icons, borders and dividers should share a weight family.

## Imagery

- Photography of the real thing, with a consistent treatment for crop, color and light.
- Illustration in one hand. One illustrator's style, one line weight, one palette.
- Diagrams and data as the visual interest. Often the most honest choice for technical products.
- Type and space only. Viable when the copy is strong.

Avoid decorative imagery that could be swapped onto any other product without anyone noticing. Prefer a visual built from the subject's own material, drawn in SVG or CSS: it costs no asset, scales cleanly and cannot be mistaken for stock.

## Motion character

- **Still.** Only state feedback moves. Suits dense tools.
- **Quick and quiet.** Short transitions that explain where things went.
- **Expressive.** A small number of authored moments, usually on entry or on success. Suits marketing and consumer products.

## Formality and era

Two more axes worth a deliberate position: formal to casual in voice and layout, and which era, if any, the design refers to. A reference to a period (mid-century print, early web, eighties hardware) is a strong signal. Use it only when the subject has a real link to it.

## Writing the direction down

Record one line per axis with the position and the reason:

```text
Type: text serif for headings and body, mono for figures. The audience reads reports.
Color: tinted warm neutrals plus one oxide red for actions. Drawn from the brick archive photos.
Density: compact in the workspace, roomy on entry pages.
Shape: square corners, hairline borders, no shadows.
Imagery: scanned documents only, no illustration.
Motion: still, except list reordering.
Signature: oversized folio numbers in the left margin.
```
