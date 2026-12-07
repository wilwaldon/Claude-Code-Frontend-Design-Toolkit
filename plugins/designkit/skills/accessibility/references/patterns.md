# Widget patterns

Expected roles, states and keyboard behavior for common custom widgets, following the WAI-ARIA Authoring Practices. Prefer a native element or the project's tested primitive. Build these by hand only when neither exists.

## Disclosure (show and hide)

- A `button` with `aria-expanded` and `aria-controls` pointing at the region.
- Enter or Space toggles. The region follows the button in the DOM.
- The native `details` and `summary` elements do this without script.

## Accordion

- Each header is a heading containing a `button` with `aria-expanded`.
- Enter or Space toggles a panel. Tab moves through headers and open panel content in order.
- Arrow key movement between headers is optional.

## Modal dialog

- `dialog` element opened with `showModal()`, or `role="dialog"` with `aria-modal="true"`.
- Named by its title with `aria-labelledby`.
- On open, focus moves to the first meaningful element inside, or to the dialog title for long content.
- Tab and Shift+Tab cycle within the dialog. Escape closes.
- Content behind is inert. On close, focus returns to the element that opened it.
- A dialog that reports an error or needs acknowledgement uses `role="alertdialog"`.

## Menu button (actions)

- A `button` with `aria-haspopup="menu"` and `aria-expanded`.
- The popup has `role="menu"` with items of `role="menuitem"`, `menuitemcheckbox` or `menuitemradio`.
- Enter, Space or Down arrow opens and focuses the first item. Up and Down move. Home and End jump. Typing a letter moves to a matching item. Enter activates. Escape closes and returns focus to the button. Tab closes.
- Do not use the menu role for site navigation. Use a disclosure with a list of links.

## Listbox and select

- Prefer the native `select`.
- Custom: a trigger showing the value, a popup with `role="listbox"` and `role="option"` children, `aria-selected` on the chosen option.
- Arrow keys move, type-ahead works, Enter selects, Escape closes without changing the value.

## Combobox (input with suggestions)

- An `input` with `role="combobox"`, `aria-expanded`, `aria-controls` pointing at the popup, and `aria-autocomplete`.
- Focus stays in the input. The active suggestion is indicated with `aria-activedescendant`.
- Down arrow opens and moves through suggestions. Enter accepts. Escape closes, and a second Escape may clear.
- The number of results is announced through a polite live region.
- This is one of the hardest patterns. Reuse a tested implementation.

## Tabs

- `role="tablist"` containing `role="tab"` elements, each with `aria-selected` and `aria-controls`. Panels have `role="tabpanel"` and `aria-labelledby`.
- Only the selected tab is in the Tab sequence (`tabindex="0"`, others `-1`).
- Left and Right arrows move between tabs. Home and End jump. Tab moves into the panel.
- Activation can follow focus when panels load instantly. Otherwise require Enter or Space.

## Tooltip

- The trigger references the tooltip with `aria-describedby`. The tooltip has `role="tooltip"`.
- Shows on hover and on focus. Escape dismisses. It stays visible while the pointer is over it.
- Contains no interactive content. Not the only place for essential information.

## Toggle button and switch

- Toggle button: `button` with `aria-pressed`.
- Switch: `role="switch"` with `aria-checked`, or a native checkbox styled as a switch.
- The label does not change with state. The state does.

## Live regions and status

- `role="status"` (polite) for results, saved confirmations, counts.
- `role="alert"` (assertive) for errors that need immediate attention. Use sparingly.
- The region exists in the DOM before its content changes, or the announcement may be missed.
- Do not move focus to a status message. Announce it.

## Form errors

- On submit with errors: focus moves to the first invalid field or to an error summary that links to each field.
- Each invalid field has `aria-invalid="true"` and its message is referenced by `aria-describedby`.
- Messages appear in text next to the field and remain until fixed.

## Loading and busy

- A region being updated can set `aria-busy="true"` until content is ready.
- A long operation announces start and completion through a status region.
- Skeleton placeholders are hidden from assistive technology. Announce "Loading" once instead.

## Carousel

- Has previous and next buttons with names, and a pause control if it auto-advances.
- Auto-advance stops on hover, on focus, and under reduced-motion.
- Each slide is a group with a label such as "3 of 7".
- Consider whether a simple scrollable row or a grid would serve better. It usually does.

## Data grid

- A static table uses table markup and needs no ARIA roles.
- An interactive grid (cell navigation, editing) uses `role="grid"` with arrow key movement between cells and a single Tab stop. Only build this when cell-level interaction is really needed.

## Drag and drop

- Provide an alternative that does not need dragging: move up and down buttons, a menu with "Move to", or keyboard reordering with clear instructions.
- Announce pick up, move and drop through a live region.

## Focus management rules of thumb

- Opening something moves focus into it only if it is modal or the user asked for it.
- Closing something returns focus to what opened it.
- Removing the focused element moves focus to a logical neighbor or the container.
- Route changes in single-page applications move focus to the new page heading or main region and update the title.
- Use `inert` on content that must not be reachable while something else is in front.
