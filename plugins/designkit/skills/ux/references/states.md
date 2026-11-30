# State coverage

A view is not designed until each state below has been considered and either designed or ruled out with a reason.

## View and data states

| State | What the user needs | Common failure |
|---|---|---|
| First load | Structure visible fast, content filling in | Blank page, or a spinner that hides the whole layout |
| Loading more | Existing content stays put and usable | Layout jumps as items arrive |
| Empty, first use | What this area is for and one action to start | A bare "No data" line |
| Empty, after filtering | That filters caused it, and a way to clear them | Looks identical to first-use empty |
| Empty, after clearing | Confirmation that the work is done | Reads as an error |
| Partial | What loaded, what did not, and a retry for the missing part | Whole view fails for one bad request |
| Error | What failed, whether data is safe, what to do next | Raw error code, or silent failure |
| Offline or degraded | What still works, what will sync later | Actions that appear to succeed and then vanish |
| Permission denied | Why, and who can grant access | Feature silently missing |
| Success | That it worked and what happens next | No feedback, or a blocking dialog for a routine action |
| Stale | That newer data exists and how to get it | Silent refresh that moves what the user was reading |

## Loading guidance

- Under about 100 ms: no indicator. The change itself is the feedback.
- Up to about one second: a pressed or busy state on the control that was used.
- Longer: a progress indicator near the affected area. Use determinate progress when the length is known.
- For content areas, placeholder shapes that match the final layout prevent jumps. Use them only when the layout is predictable.
- Long operations: let the user leave and come back. Show what is happening in words.
- Optimistic updates suit actions that almost always succeed. Roll back visibly and explain when they fail.

## Content extremes

Test every component with:

- The shortest plausible content and the longest: a two-letter name and a sixty-character name, zero items and ten thousand.
- Missing optional content: no avatar, no description, no date.
- Text expansion for translation, roughly 30 to 40 percent longer than English for many languages, and right-to-left scripts where the product supports them.
- Numbers at their extremes: zero, negative, very large, many decimals.
- User-generated content with no spaces, with line breaks, with emoji.

Decide the behavior for overflow in each case: wrap, truncate with full text available on demand, or scroll. Truncation without access to the full value loses information.

## Interactive element states

| State | Requirement |
|---|---|
| Default | Recognizable as interactive without hovering |
| Hover | A change that confirms the target, on devices that have hover |
| Focus | A clearly visible indicator for keyboard users, not removed |
| Active or pressed | Immediate response on press |
| Selected or current | Distinct from hover and focus, and not shown by color alone |
| Disabled | Visibly unavailable, with the reason discoverable nearby |
| Busy | Shows the action is in progress and blocks duplicate submission |
| Read-only | Distinct from disabled: the value can be read and copied |
| Invalid | Marked with text and an icon or border, not color alone |

Prefer explaining why an action is unavailable over hiding it, when the user would expect to find it there. Prefer leaving a submit button enabled and validating on submit over disabling it with no explanation.

## Destructive and irreversible actions

- Separate them visually and spatially from routine actions.
- Prefer undo over confirmation for things that can be restored.
- When confirmation is needed, the dialog names the object and the consequence, and the confirming button repeats the verb: "Delete 3 projects".
- For severe loss, require a deliberate act such as typing the name.
- After the action, say what happened and whether it can be reversed.

## Interruption and recovery

- Preserve input across errors, reloads, session timeouts and accidental navigation.
- Warn before leaving with unsaved changes, or save drafts automatically and say so.
- A timeout should let the user sign in again and continue, not start over.
- Deep links should restore the same state: filters, tab, scroll position where reasonable.
