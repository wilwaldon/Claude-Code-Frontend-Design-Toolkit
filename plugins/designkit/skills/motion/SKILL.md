---
name: motion
description: Designs and implements interface motion, transitions and microinteractions. Use when adding or reviewing animation, hover, press and focus feedback, enter and exit transitions, page or view transitions, loading indicators, scroll-driven effects or gestures, when motion feels slow, janky, distracting or missing, or when adding reduced-motion support. Covers deciding whether to animate, duration and easing choice, choreography, interruption, reduced motion, platform-native techniques and animation performance.
license: MIT
---

# Motion

Motion in an interface explains change: where something came from, where it went, that an action registered. Motion that explains nothing costs the user time on every repetition. The first decision is always whether to animate at all.

## Project context

Design decisions belong to the project, so read them before making new ones.

1. Look for existing decisions in this order: `DESIGN.md` or `.designkit/context.md` at the project root, then token sources (CSS custom properties, theme or framework config), then existing components and pages. What already exists wins over any default in this skill. Depart from it only when the user asks, and say that you did.
2. Detect the stack from the project files before writing code, and write in that stack. In an existing project, never add a framework, library or font it does not already use without asking. In a new, empty project those choices are part of the job: make them for the subject, state them in the report, and say plainly if anything loads from a third-party host.
3. Change only what the request needs. When you notice a nearby problem that was not asked about, report it in one line and leave it alone.
4. When there is no record and the work is larger than a single fix, offer to save decisions in `.designkit/context.md` under these headings: Product and audience, Direction, Type, Color, Space and layout, Motion, Components, Decisions log. Ask before creating the file. Add to it; leave other sections as they are.
5. Without file access, keep the same headings in a "Design context" block in the reply so the user can paste it into the next conversation.
6. Never invent facts about the product, audience, brand or content. Ask one short question when the answer would change the design. Otherwise state the assumption in one line and continue.
7. This skill works alone. It needs no network access, account, API key or other skill.

## Procedure

### 1. Decide whether it should move

Answer four questions. Any "no" or "often" pointing the wrong way means little or no motion.

| Question | Leans toward motion | Leans toward none |
|---|---|---|
| What does it explain? | A spatial or state change the user would otherwise miss | Nothing. It only decorates. |
| How often will one person see it? | Rarely: onboarding, success, first visit | Hundreds of times a day: menus, tabs, list rows |
| Who triggered it? | The user, directly | The system, unprompted |
| What is the product context? | Marketing, consumer, a moment worth marking | Dense tools, keyboard-driven work |

Keyboard-initiated actions and anything a power user repeats should feel instant. The more frequent the interaction, the shorter and smaller the motion, down to none.

### 2. Classify the motion

- **Feedback.** Response to press, hover, focus, toggle. Always appropriate. Very short.
- **Transition.** Something enters, leaves, moves or changes size. Use when it preserves the user's sense of place.
- **Status.** Progress and loading. Use when a wait exceeds about a second.
- **Attention.** Draws the eye to a change elsewhere. Use rarely and once.
- **Expression.** Brand character. One or two authored moments in the whole product.

### 3. Choose duration and easing

| Motion | Duration | Easing |
|---|---|---|
| Press, hover, focus, toggle | 80 to 150 ms | ease-out |
| Small element enter (tooltip, dropdown, popover) | 120 to 200 ms | ease-out |
| Small element exit | About two thirds of the enter | ease-in or ease-out, short |
| Medium (modal, drawer, card expansion) | 200 to 350 ms | ease-out for enter, ease-in-out for move |
| Large or full-screen change | 300 to 500 ms | ease-in-out |
| Expressive, once | Up to about 800 ms | authored curve or spring |

Rules behind the table: duration grows with distance travelled and size of the element, and shrinks with frequency of use. The one longer case is a page's opening entrance, played once when the page loads: a photograph that opens or settles across the whole first screen may take 1.5 to 2.6 s, with every part arrived within about 3 s, because it covers the largest distance on the page and nobody is waiting on it to act. That is a house choice, and it applies to nothing a person triggers. Entering elements decelerate into place. Elements moving from one point to another on screen accelerate and decelerate. Exits are quicker than entrances because the user has already decided. Linear easing is for continuous things such as spinners and progress, not for movement. Before writing motion tokens, a spring, a stagger, a loading indicator or a scroll-linked effect, read [references/timing.md](references/timing.md).

### 4. Choreograph by subtraction

- Animate the one thing that changed. Leave the rest still.
- When several elements must move together, give them roles: one leads, the rest follow closely or move as one group.
- Stagger only short lists, with steps of 20 to 50 ms, and cap the total. The whole sequence stays under about 400 ms no matter how many items there are.
- Motion direction matches meaning: things enter from where they logically come from and leave toward where they go.
- Scale and fade from near the final state: start from about 0.95 scale and partial opacity, never from zero size.

### 5. Make it interruptible

The user can act again at any moment. Check each case:

- Trigger again during the animation: it retargets from its current position, with no jump and no queue.
- Reverse midway: it turns back from where it is.
- The element is removed during its exit: nothing is left behind and focus is not lost.
- Focus moves at the start of a transition, not after it, so keyboard users are not waiting.
- Nothing blocks input while it plays.

CSS transitions handle retargeting by default. Keyframe animations do not. Prefer transitions for state changes.

### 6. Handle reduced motion

Under `prefers-reduced-motion: reduce`, remove movement and keep information. Replace large translations, scaling, parallax and zooming with a short opacity change or an instant change. Keep feedback that carries meaning, such as progress and state changes. Do not simply set every duration to zero if that would leave a state change unexplained. Before finishing any work that adds or changes animation, read [references/reduced-motion-and-performance.md](references/reduced-motion-and-performance.md) and apply the replacement for each motion type you used.

### 7. Use the platform first

Reach for built-in techniques before a library, and use the animation library the project already has before adding one.

- CSS transitions for state changes. `@starting-style` and `transition-behavior: allow-discrete` for entry and exit of elements that toggle display.
- CSS keyframes for loops and multi-step sequences. `linear()` easing for spring-like curves.
- The View Transitions API for page and view changes and shared elements.
- Scroll-driven animations (`animation-timeline`) for effects tied to scroll position, with no script.
- The Web Animations API when timing must be controlled from script.

Check support against the project's browser targets and provide a static fallback.

### 8. Keep it fast

Animate `transform` and `opacity`. Avoid animating properties that trigger layout, such as width, height, top, left and margin. Never write `transition: all`. Measure before adding `will-change`, and remove it afterwards. Diagnosis by symptom is in the same reference as reduced motion.

## Auditing existing motion

Count and judge. Report: number of distinct durations and easings (aim for three or four tokens of each), animations with no reduced-motion handling, uses of `transition: all`, layout-triggering properties being animated, infinite animations that run without need, motion on high-frequency interactions, and places where missing feedback makes a state change abrupt. Missing motion is a finding too.

## Checks before finishing

- Every animation has a stated purpose.
- Durations and easings come from tokens.
- Rapid repeated input does not break or queue anything.
- Reduced-motion mode loses movement but no information.
- No dropped frames on a mid-range device, or the claim is marked unverified.

## Reference files

These files hold detail that this file leaves out on purpose. When a trigger below matches the work in front of you, read that file before doing that part. Skip the ones whose trigger does not apply.

| File | Read it when |
|---|---|
| [timing.md](references/timing.md) | You are choosing durations or easings beyond the table above, or adding springs, stagger, loading states, scroll-linked motion or shared-element transitions. |
| [reduced-motion-and-performance.md](references/reduced-motion-and-performance.md) | You added or changed any animation, or an animation stutters. It has the reduced-motion replacement table, the property cost guide and a symptom-to-cause table. |
