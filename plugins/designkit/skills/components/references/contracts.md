# Component contracts

Per-component checklists: anatomy, states, keyboard behavior and frequent mistakes. Framework-neutral. Apply using the project's own stack and primitives.

## Button

- **Element.** `button` for actions, `a` for navigation. Set `type="button"` unless it submits a form.
- **Anatomy.** Optional leading icon, label, optional trailing icon. Icon-only form needs an accessible name.
- **States.** Default, hover, focus-visible, active, disabled, loading.
- **Loading.** Keeps its width, shows progress, blocks repeat activation, and exposes the busy state to assistive technology.
- **Keyboard.** Enter and Space activate.
- **Mistakes.** A `div` with a click handler. Several primary buttons in one view. Label that wraps to two lines at narrow widths without a plan.

## Text input

- **Anatomy.** Label, control, optional helper text, error text, optional leading or trailing adornment.
- **Wiring.** Label linked to the control. Helper and error text linked with `aria-describedby`. Invalid state set with `aria-invalid`.
- **States.** Default, hover, focus, filled, disabled, read-only, invalid.
- **Mistakes.** Placeholder used as label. Error shown by border color alone. Height that changes when the error appears, pushing content: reserve the space or let it grow predictably.

## Checkbox, radio, switch

- **Element.** Native inputs, visually restyled if needed, not replaced.
- **Hit area.** Includes the label. Whole row clickable.
- **Groups.** Radios share a name inside a `fieldset` with a `legend`. Arrow keys move within the group.
- **Switch.** For settings that apply at once. Expose with `role="switch"` and a checked state. State must not rely on color alone.
- **Indeterminate.** Supported for parent checkboxes of partial selections.

## Select, combobox, menu

- Prefer the native `select` when options are few and styling needs are modest. It is accessible and works well on phones.
- A custom listbox or combobox needs: a labelled trigger, arrow key navigation, type-ahead, Enter to choose, Escape to close, focus returned to the trigger, and the active option announced.
- Menus of actions use the menu pattern. Lists of choices use listbox. Do not mix them.
- Popups stay inside the viewport and above other content, and close on outside click and Escape.

## Dialog

- **Element.** Native `dialog` with `showModal()`, or the project library's dialog primitive.
- **Behavior.** Focus moves into the dialog on open, stays inside while open, and returns to the trigger on close. Background is inert. Escape closes unless closing would lose data.
- **Anatomy.** Title (referenced as the accessible name), body, actions. A visible close control.
- **Use.** For decisions and focused tasks that must interrupt. Not for routine confirmations where undo would do, and not for content that could be a page.
- **Mistakes.** Scroll bleeding to the page behind. Dialogs stacked on dialogs. No way to close by keyboard.

## Tabs

- **Roles.** `tablist`, `tab`, `tabpanel`, with each tab controlling its panel.
- **Keyboard.** Arrow keys move between tabs. Tab key moves from the active tab into the panel. Home and End jump to first and last.
- **Use.** For switching between views of the same kind at the same level. Not for navigation between pages: that is a nav with links.
- **Responsive.** Decide overflow behavior: scroll, wrap, or collapse to a select.

## Tooltip and popover

- A tooltip only labels or briefly describes. It holds no interactive content and no essential information, since it is unavailable on touch.
- Appears on hover and on keyboard focus, dismisses on Escape, and stays open while the pointer is over it.
- A popover with interactive content is opened by click, is focus managed, and is not called a tooltip.

## Card

- **Anatomy.** Optional media, title, optional meta, body, optional actions.
- **Clickable cards.** One primary link, usually the title, with its hit area extended over the card. Other controls inside stay separately clickable. Do not wrap the whole card in a link that contains buttons.
- **Content.** Works with missing media, long titles and no actions. Decide truncation rules.
- **Grid behavior.** Equal heights in a row, with actions aligned along the bottom.

## Table

- **Element.** A real `table` with `th` and `scope`, and a caption or accessible name.
- **Features.** Sortable headers are buttons inside the header cells with the sort state exposed. Row selection uses checkboxes with labels. Numeric columns right-aligned with tabular figures.
- **States.** Loading, empty, error, and a clear indication of filtered results.
- **Density.** Row height and padding as tokens so a compact mode is one change.

## Toast and inline message

- Inline messages sit next to what they describe and persist until resolved.
- Toasts are for brief confirmations that need no action. They are announced through a live region, do not steal focus, stay long enough to read, and pause on hover or focus.
- Anything requiring a decision or containing an error the user must fix is not a toast.

## Navigation

- A `nav` landmark with a name when there is more than one. Current page marked with `aria-current`.
- Disclosure pattern for dropdown sections: a button that expands, not a hover-only menu.
- A skip link to main content as the first focusable element on the page.

## State matrix

Fill this in for each new component. An empty cell needs a reason.

| | Default | Hover | Focus | Active | Disabled | Loading | Selected | Invalid |
|---|---|---|---|---|---|---|---|---|
| Light theme | | | | | | | | |
| Dark theme | | | | | | | | |
| Narrow width | | | | | | | | |
| Long content | | | | | | | | |

## Interface review questions

1. Can the most common use be written with no props or one?
2. Does any pair of props conflict or allow a meaningless combination?
3. Would a new content need require a new prop, or can children handle it?
4. Does a prop name describe appearance where it should describe intent?
5. Can a caller reach the root element's attributes and events?
6. Is there state that the parent might need to control?
