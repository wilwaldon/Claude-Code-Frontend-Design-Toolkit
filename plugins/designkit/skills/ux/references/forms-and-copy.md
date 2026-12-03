# Forms and interface copy

## Form structure

- One column. Multi-column forms cause skipped fields, except for short related pairs such as city and postal code.
- Every field has a visible, persistent label above or beside it. Placeholder text is not a label: it disappears on input and often fails contrast.
- Order fields the way the user thinks about the information. Group related fields under a short heading.
- Mark the minority. If most fields are required, mark the optional ones, and the other way around.
- Size fields to suggest the expected length of the answer.
- Long forms: split into steps with a visible sense of progress, let users go back without losing input, and show a review before the final commit.

## Inputs

- Choose the control from the data: up to about five exclusive options as radio buttons, more as a select or a searchable list. A yes or no that applies immediately is a switch. One that is submitted with a form is a checkbox.
- Use the correct input type, input mode and autocomplete hints so the right keyboard and autofill appear.
- Accept input in the forms people actually type: spaces in card numbers, any common phone format, leading and trailing whitespace. Normalize in code. Do not make the user reformat.
- Do not block paste. Do not split one value across several boxes without auto-advance and paste support.
- Give examples or format hints as persistent helper text under the label, not inside the field.
- Passwords: allow showing the value, state the rules before the user types, and accept password managers.

## Validation

- Validate when the user leaves a field, not on every keystroke. Once a field is in error, re-check as they type so the error clears the moment it is fixed.
- On submit, move focus to the first error, and for long forms provide a summary at the top linking to each problem.
- Put the message next to the field, in text, with an icon or border change. Color alone is not enough.
- Say what is wrong and how to fix it: "Enter a date after today" beats "Invalid date".
- Never clear what the user entered. Never reset the whole form.
- Check on the server as well and present server errors in the same place and style.

## Buttons and actions

- Label with a verb and an object: "Create project", "Save changes", "Send reset link".
- One primary button per form. Place it where the form ends, aligned with the fields.
- Keep the button enabled. If something is missing, say so on submit.
- After pressing, show a busy state and prevent double submission.
- "Cancel" returns without saving. If that loses work, say so.

## Writing interface copy

| Element | Rule | Weak | Better |
|---|---|---|---|
| Button | Outcome, not mechanism | Submit | Send invoice |
| Error | What, why, next step | Something went wrong | Could not save. The file is larger than 10 MB. Choose a smaller file. |
| Empty state | Purpose plus first action | No items | No invoices yet. Create one to bill a client. |
| Confirmation | Name the object and consequence | Are you sure? | Delete "Q3 report"? This cannot be undone. |
| Helper text | Answer the likely question | Enter value | Shown on receipts. Use the legal business name. |
| Success | Result plus what happens next | Success! | Invite sent. They have 7 days to accept. |
| Link | Describes the destination | Click here | Read the refund policy |

More rules:

- Use the user's words, not internal or technical terms. No error codes unless support needs them, and then after the plain explanation.
- Sentence case for labels, buttons and headings, unless the product has a different established style.
- Do not blame the user. "That email is already registered" in place of "You entered a duplicate email".
- Be specific with numbers and time: "in 2 business days", not "soon".
- Keep tone steady. Humor in an error message reads badly the third time and when something important was lost.
- Write for translation: full sentences, no text assembled from fragments, no meaning carried only by word order.
- Do not rely on "above", "below", "left" or color names to point at things. They break on small screens and for assistive technology.

## Reading order of a form or dialog

A user should be able to understand it from, in order: the title, the primary button, then the labels. If the title says "Settings" and the button says "OK", the copy is not doing its job.
