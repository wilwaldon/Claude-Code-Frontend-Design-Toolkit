# Responsive patterns for hard components

Choose one strategy per component and apply it consistently. The right choice depends on how the content is used, not on what is easiest to build.

## Navigation

| Strategy | Works when | Cost |
|---|---|---|
| All items visible, wrapping or scrolling | Up to about five short items | Scrolling rows hide items unless the cut-off is visible |
| Priority plus overflow | Many items with clear priority | Needs measuring logic, and the overflow menu must be accessible |
| Bottom tab bar | Three to five top-level destinations in an app-like product | Takes permanent vertical space |
| Menu button opening a panel | Many items, deep structure | Hides navigation. Lowers discovery. |
| Sidebar that collapses to icons, then to a drawer | Applications with persistent navigation | Icon-only state needs labels available on focus and hover |

Rules for all of them: the current location stays visible, the menu control has a text label or an accessible name, the opened panel traps focus only if it is modal, and closes on Escape.

## Data tables

Tables hold two-dimensional relationships. Squeezing them into cards often destroys the ability to compare.

| Strategy | Works when |
|---|---|
| Horizontal scroll inside a bordered region, first column sticky | Comparison across rows matters. The default choice. |
| Hide lower-priority columns, with a control to show them | Some columns are clearly secondary |
| Collapse each row into a labeled card | Rows are read one at a time and rarely compared |
| Row summary that expands to full detail | Many columns, few needed at a glance |

A scrolling table region must be keyboard focusable, have an accessible name, and show that more content exists, for example by a partly visible column or a shadow at the edge.

## Forms

- One column at every size. Side-by-side fields only for short, strongly related pairs, and they stack when narrow.
- Labels above fields. This works at any width and with long translated labels.
- Inputs at least 16 pixels font size on phones, which also prevents some mobile browsers from zooming on focus.
- The correct `type`, `inputmode` and `autocomplete` on every field so the right keyboard and autofill appear.
- The submit action stays reachable when the on-screen keyboard is open.
- Multi-step forms show progress and keep earlier input.

## Images and media

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
  sizes="(min-width: 60rem) 50vw, 100vw"
  width="1600" height="900"
  alt="Technician calibrating a soil sensor in a field"
  loading="lazy" decoding="async">
```

- `sizes` describes how wide the image is displayed at each viewport width so the browser picks the right file.
- Use the `picture` element when the crop itself must change between sizes, such as a wide scene on desktop and a tight crop on phones.
- `object-fit: cover` with a chosen `object-position` keeps the subject in frame inside a fixed aspect ratio.
- Do not lazy-load the image that is largest in the first viewport.
- Video and embeds get `aspect-ratio` so they hold their space.

## Modals, sheets and popovers

- On narrow screens a centered dialog usually becomes a full-screen view or a bottom sheet.
- Content inside scrolls, with the title and actions staying visible.
- Popovers and menus reposition to stay inside the viewport and never extend off screen.
- Tooltips do not exist on touch. Anything a tooltip says must be available another way.

## Type and spacing

- Body text stays the same size across widths. Headings scale down for narrow screens, fluidly or in one or two steps.
- Section spacing shrinks on narrow screens, roughly by half. Inline padding never drops below 1rem.
- Reduce the number of columns before reducing the size of text.

## Cards and grids

- Let the grid choose its column count from a minimum card width.
- Decide what happens to a lone last item: stretch, stay at column width, or center.
- Horizontal card layouts (image beside text) switch to vertical inside a narrow container. Use a container query on the grid, not a viewport query.

## Hero and feature sections

- Side-by-side text and media stack on narrow screens. Decide the order by importance. The text usually comes first.
- Do not rely on background images to carry content. They crop unpredictably.
- Very large display type needs a narrow-screen size that keeps at least two or three words per line.

## Dashboards

- Wide screens show many panels at once. Narrow screens show the same panels in priority order in one column, with the most important summary first.
- Charts need a narrow form: fewer ticks, labels moved or abbreviated, legends below, and values still readable. Some charts should be replaced by a key number plus a small trend line.
- Filters collapse into a panel with a visible count of active filters.

## Testing notes

- Test with real long content: long names, long numbers, long translated labels.
- Test with the on-screen keyboard open on a phone.
- Test in landscape on a phone. Vertical space is very limited there.
- Test a component inside the narrowest container it can be placed in.
- Emulation is a first pass. A real device finds problems with touch, scrolling and browser chrome that emulation does not.
