# Accessibility checklist by evidence level

WCAG 2.2 success criteria are cited by number. Level A and AA only. Work through the level your tools allow, and say which levels were done.

## Level 1: reading the code

**Structure**

- `html` has a `lang` attribute (3.1.1). Passages in another language are marked (3.1.2).
- Page has a unique, descriptive `title` (2.4.2).
- Landmarks present: one `main`, navigation in `nav`, and multiple landmarks of one type are named (1.3.1).
- Headings form a logical outline with no skipped levels and one `h1` (1.3.1, 2.4.6).
- Lists, tables and quotes use their elements. Data tables have `th` with `scope` and a caption or name (1.3.1).
- Source order matches visual reading order (1.3.2).

**Names and text alternatives**

- Every `img` has `alt`. Informative images describe purpose. Decorative images have empty `alt` (1.1.1).
- Inline SVG that conveys meaning has a name. Decorative SVG is hidden (1.1.1).
- Every form control has a programmatic label (1.3.1, 3.3.2, 4.1.2).
- Buttons and links have discernible text. Icon-only controls have an accessible name (4.1.2, 2.4.4).
- Link text makes sense out of context (2.4.4).
- Visible label text is contained in the accessible name (2.5.3).

**Forms**

- Related controls are grouped with `fieldset` and `legend` (1.3.1).
- Inputs collecting personal data have appropriate `autocomplete` values (1.3.5).
- Required fields are indicated in text or with `required` (3.3.2).
- Error messages are associated with fields and written as text (3.3.1, 3.3.3).
- Authentication does not depend on a cognitive test without an alternative, and paste is allowed in password fields (3.3.8).
- Information already entered is not asked for again in the same process (3.3.7).

**ARIA**

- Roles are valid and used on appropriate elements. Required child and parent roles are present (4.1.2).
- No ARIA where a native element exists.
- `aria-hidden` is not applied to focusable elements or their ancestors.
- IDs referenced by `aria-labelledby`, `aria-describedby` and `for` exist.
- Status messages use a live region or an appropriate role (4.1.3).

**Keyboard, from code**

- No click handlers on non-interactive elements without role, `tabindex` and key handling (2.1.1).
- No positive `tabindex` (2.4.3).
- No `outline: none` or `outline: 0` without a replacement focus style (2.4.7).
- A skip link or equivalent bypass exists (2.4.1).

**Media and motion**

- Video has captions. Audio has a transcript (1.2.x).
- Nothing auto-plays audio for more than three seconds without a control (1.4.2).
- Animations respect `prefers-reduced-motion`. Auto-updating content can be paused (2.2.2, 2.3.3 advisory).

**Viewport**

- The viewport meta tag does not disable zoom or set a maximum scale (1.4.4).
- No orientation lock (1.3.4).

## Level 2: the rendered page

Use whatever browser tool is available. These need computed values or real interaction.

**Contrast**

- Measure text against its actual background, including over images and gradients, for every text style (1.4.3).
- Measure control boundaries, focus indicators and meaningful icons (1.4.11).
- Repeat in each theme and for hover, focus, selected and disabled-but-readable states.

**Keyboard walk**

- Tab from the top of the page to the end. Record the order. It matches the visual order (2.4.3).
- Every interactive element receives focus, and focus is visible each time (2.1.1, 2.4.7).
- The focused element is not fully hidden by sticky headers, footers or overlays (2.4.11).
- Open and close every menu, dialog and popover by keyboard. Focus goes in, stays in when modal, and returns on close (2.1.2).
- Operate every custom widget with the expected keys.

**Accessibility tree**

- Read the accessibility snapshot. Each control's role, name and state are what a user would expect.
- Nothing important is missing from the tree. Nothing decorative clutters it.

**Layout under stress**

- At 320 px wide: content reflows with no horizontal scroll (1.4.10).
- At 200 percent zoom: nothing is clipped or overlapping (1.4.4).
- With increased text spacing (line height 1.5, paragraph spacing 2 times font size, letter spacing 0.12 em, word spacing 0.16 em): no content is lost (1.4.12).
- Content shown on hover or focus can be dismissed, hovered and persists (1.4.13).

**Targets and gestures**

- Interactive targets are at least 24 by 24 CSS px or have sufficient spacing (2.5.8).
- Dragging has a single-pointer alternative (2.5.7).
- Actions fire on pointer up and can be cancelled by moving away (2.5.2).

**Consistency**

- Repeated navigation and help links keep their position and order from page to page (3.2.3, 3.2.6).
- Components with the same function are identified consistently (3.2.4).
- Focusing or changing a control does not trigger an unexpected change of context (3.2.1, 3.2.2).

## Level 3: needs a person

List these in the report as not verified unless a person has done them.

- A full task completed with a screen reader on desktop and on a phone.
- Whether announcements are timely, complete and not excessive.
- Whether alt text is actually useful in context.
- Whether instructions and error messages are understandable.
- Voice control: can each control be activated by speaking its visible label?
- Whether the reading level and cognitive load suit the audience.
- Testing with users who have disabilities.

## Coverage statement

End every audit with a statement of this shape:

```text
Checked by code reading: structure, names, forms, ARIA.
Checked in the rendered page: contrast (light theme only), keyboard walk on 3 of 7 screens, reflow at 320 px.
Not checked: dark theme contrast, screen reader behavior, the checkout flow behind sign-in.
```
