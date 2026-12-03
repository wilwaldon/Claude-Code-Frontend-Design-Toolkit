# Section effects

A short list of effects that are worth giving a section. Each one is here because the project's owner asked for it or judged it good in a finished page. Use one or two on a page, on the sections whose content suits them. A page where every section has an effect has none.

Every effect on this list keeps these promises:

- The content is all there without it. With script off, or under `prefers-reduced-motion: reduce`, the section still shows everything and can still be operated.
- It never moves the page itself, changes scroll speed or traps the scroll.
- Anything that moves by itself for more than five seconds can be paused by the user.

## Image strip the user can swipe

A row of large photographs wider than the window, such as stages of one project or a run of finished work. This is the base for the marquee below, and the rule for it applies to every horizontal row of images, moving or not.

**People must be able to move through it by hand, in every way their device offers:**

- **Touch:** a swipe. Build the row as a native scroll area (`overflow-x: auto`) and the browser provides the swipe, with its own momentum. Do not build the row with `transform` alone: that cannot be swiped.
- **Mouse:** click and drag. Browsers do not provide this. Add it with pointer events: on `pointerdown` from a mouse, record the position, and on `pointermove` subtract the distance moved from `scrollLeft`. Show `cursor: grab`, and `grabbing` while dragging. Set `draggable="false"` on the images so the browser does not start dragging a picture instead.
- **Keyboard:** the row takes focus (`tabindex="0"`, with a label that says what it holds), and the left and right arrow keys move it one image.
- **Buttons:** previous and next, with names, moving one image each, only on a row that stands still. A row that moves by itself shows no buttons: its movement already says there is more, and buttons beside it are clutter.
- **Trackpad and wheel:** sideways scrolling works because it is a real scroll area. Leave it alone.

Hide the scrollbar only when the row has buttons or moves by itself. Add `overscroll-behavior-x: contain` so a swipe at the end does not trigger the browser's back gesture. Give the first image the same left edge as the section's heading.

Check: at a phone size and a desktop size, confirm the row's `scrollLeft` changes after a drag, after a button press and after an arrow key, and that the page itself has no sideways scroll.

## Scrolling marquee

The image strip, moving slowly by itself in a loop. Good for a run of photographs with short captions where order is loose or cyclical. Not for content that must be read in full, for anything with controls inside it, or for more than one section on a page.

Build it on the same native scroll area as the strip, so swiping and dragging keep working. Do not animate a `transform`.

1. **Loop.** Append one copy of every item after the originals, marked `aria-hidden="true"`, with empty `alt` on the copies. One set must be wider than the window. When `scrollLeft` passes the width of one set, subtract that width. The copies repeat the originals, so the jump cannot be seen.
2. **Move.** On each animation frame, add speed times elapsed time to `scrollLeft`. Add whole pixels and carry the remainder, because some browsers round `scrollLeft`. Turn off `scroll-snap-type` and `scroll-behavior: smooth` on the row while it is a marquee: both fight a steady movement.
3. **Speed.** 30 to 60 px per second for large photographs with captions. A caption must be readable while it passes. Constant speed, no easing.
4. **Pause.** Stop while a mouse is over the row, while the row has keyboard focus, while a finger or a drag is moving it, while the tab is hidden and while the section is off screen. After the user lets go, wait two or three seconds before moving again.
5. **No visible controls.** No previous, next or pause buttons on show. This is the owner's decision: a row that moves by itself and can be swiped needs none. Keep one pause button for people using a keyboard or a screen reader, hidden until it receives keyboard focus, in the way a skip link is. Its text says what pressing it will do. A person on touch stops the row by holding a finger on it.
6. **Reduced motion.** Never start. Remove the pause button. What is left is the swipe strip above, with its previous and next buttons shown, complete and usable.
7. **Without script.** The row is a plain scroll area with scroll snapping. Apply the marquee's own styles only under a class that the script adds.

Check, with a browser tool: `scrollLeft` grows over two seconds with nothing touching the row; it stays still while a pointer is over it and after the hidden pause button is pressed; it stays still under reduced motion; a drag and an arrow key each move it; no button in the section is visible until it has keyboard focus; pushing `scrollLeft` past one set's width brings it back by that width. Report each as measured, or say it was not checked.

## Opening entrances

The first screen's one composed entrance. The owner approved three on 2026-12-02. All three are good and none is the default: pick the one that fits the opening the plan chose, say which in the plan, and do not give a second page for the same user the same one without a reason. A plainer entrance is still right for a quiet page or a first screen that already has another moving part: the photograph settles from slightly large over 600 to 900 ms and the words are simply there.

Every entrance is built the same way:

1. **The finished page is the base style.** Write the first screen as it looks when the entrance is over. Add the entrance as `@keyframes` that give only a `from` state, with `animation-fill-mode: backwards`, inside `@media (prefers-reduced-motion: no-preference)`. With script off, and under reduced motion, the first screen is finished and complete. Never hide content with a class that script has to remove.
2. **Wait for the photograph.** An entrance that plays over an empty box is worse than none. An inline script in the `head` puts a class on `html`. While that class is there and a second one is not, every animation in the opening has `animation-play-state: paused`. Add the second class when the opening image's `decode()` settles, or after 1.5 s, whichever comes first. Give that image `fetchpriority="high"` and never `loading="lazy"`.
3. **One order.** The photograph moves first and the words follow it: the headline, then the supporting line, then the action. Everything has arrived within about 3 s of the photograph being ready. That is longer than the 800 ms usually allowed for one expressive moment, and it is a choice: the entrance plays once, covers the whole first screen, and nothing waits on it. After that nothing on the first screen moves by itself, except a drift too slow to notice at a glance.
4. **The headline rises word by word.** Each word sits in an `inline-block` mask with `overflow: hidden`. The word inside rises from `translateY(130%)` over about 900 ms, each word 60 ms after the one before. Started closer than 130%, the tops of the waiting words show in the mask. Give the mask `padding-bottom: 0.16em` and the same negative margin so descenders are not cut. The `h1` stays one element with real spaces between the words, so it is read aloud as one sentence. The line and the action fade up over 18 px.
5. **Two easings.** A shape that opens starts slowly and ends slowly: `cubic-bezier(0.76, 0, 0.24, 1)`. Words and fades start fast and settle for a long time: `cubic-bezier(0.16, 1, 0.3, 1)`.
6. **Parts that follow the scroll are small.** Where an entrance below says a part follows the scroll, set one custom property from 0 to 1 on the opening, from a passive scroll listener that writes inside `requestAnimationFrame`. Let CSS `calc()` turn it into `scale`, `translate` or `filter`. Use the separate `scale` and `translate` properties for this, so they do not fight the entrance's `transform`. Leave the property at 0 under reduced motion. Never change the scroll itself.

### A frame that opens

For the framed opening: a photograph in a frame the width of the content, the headline over its lower left corner on a scrim that rises from the bottom, and the line and the action at the lower right from about 1024 px, or under the frame below that.

- The frame starts as a narrow upright slot in its own middle, `clip-path: inset(9% 41% 9% 41% round 4px)` with the frame's own radius, and opens to the whole frame over about 1.5 s. Meanwhile the photograph inside settles from `scale: 1.24` to 1, so the picture seems to step back as the frame widens.
- The headline starts as the frame finishes, about 1 s in. The line and the action follow half a second later.
- Afterwards the photograph may drift by about 5% over half a minute, back and forth.
- On scroll: make the photograph 112% of the frame's height and move it down by up to 4.5% of its height as the first screen leaves. The frame then reads as a window with depth behind it.

### Words in the calm, and the page slides over

For the full-window opening when the upper half of the photograph is calm and pale: open sky, a plain wall, still water. The headline, the line and the action sit at the top left over the calm part in the page's own ink, with no scrim. The subject fills the lower half.

- The photograph settles from `scale(1.08)` over about 2.6 s. The headline starts 350 ms in, the line and the action about 700 ms after it.
- The opening is `position: sticky; top: 0` at the height of the window. Everything after it, the footer included, sits in one wrapper with `position: relative`, a `z-index` above the opening and the page's ground as its background. The rest of the page then slides up over the photograph, which stays where it is.
- On scroll: the words lift by up to 64 px and have faded out by half-way, and the photograph grows by 5% and dims by up to 18%. Dimmed further, a pale photograph turns muddy.
- The menu bar sits over the photograph with no background of its own, and takes a solid ground once the page has covered the opening.
- Crop with `object-position`, and where needed a picture taller than its box, so a sign, a face or a number plate at an edge is out of the window.
- The calm part holds the headline, the line and the action at every width, each 16 px or more from the subject. On a phone it often cannot, because the three stacked need about half the window. "Text over a photograph" in imagery.md gives the order to follow then: move the picture, set the words smaller, then move the line and the action to the foot of the window. The entrance is unchanged by any of them.

### A doorway onto the full window

The two above joined: the frame's opening, onto the full window. The finished state is the same as "Words in the calm".

- The first screen starts as the page's plain ground, with the photograph showing through a narrow doorway that stands on the bottom edge of the window: `clip-path: inset(36% 38% 0 38% round 4px 4px 0 0)` on a wrapper round the image. On a phone the doorway is lower and narrower, about `inset(56% 30% 0 30%)`.
- It opens to the whole window over 1.6 s, while the photograph steps back from `scale(1.2)` with `transform-origin` at the bottom centre, so the subject stays standing on the bottom edge.
- The headline starts at about 1.1 s, when the opening has already passed where the words sit, so no word rises over the plain ground. The line and the action follow about 700 ms later.
- Then the page slides over it, as above.

Choosing between them: a page that is light and framed elsewhere takes the frame. A photograph with a calm upper half takes the words in the calm, and takes the doorway when the page can afford a slower, more staged first second. A photograph that is busy all over takes none of these with words on it: put the words beside or above it.

Check, with a browser tool:

- Under reduced motion, and again with script off, the first screen shows the photograph, the headline, the line and the action in their finished places, and no animation is running.
- With motion, pause the opening's animations at the start, half-way and at the end, and look at each frame. No word sits over a blank ground or is cut by a clip, and nothing is left half shown at the end.
- At 390 px wide the same holds, and the headline's line count is the same with and without its web font.
- With the entrance over, at 1440 and at 390 px wide, the headline, the line and the action each sit on the calm part of the photograph, 16 px or more from its subject. Measure it where script can run, as imagery.md describes.
- After scrolling one window down, the section that follows covers the opening fully and its text is on its own ground.

Screenshots show moments, not movement. Report the timings as built and the frames as seen, and ask the user to watch the entrance once.

## Statement revealed in parts

One sentence of large display text, alone in its section, that appears word by word or line by line as it comes into view. Once. The whole reveal finishes inside about a second, and the text is real text in the page, readable by a screen reader in one piece: wrap words in spans for the animation, never split a sentence into separate elements that are announced separately. Under reduced motion the sentence is simply there.

Suits one statement on a page. Two revealed statements read as a trick.

## List that swaps a picture

A list of three to five rows at one side and one large picture at the other. Choosing a row opens its two-line description and shows that row's picture. One row is open at a time, and the first is open when the page loads. Good for a few things of one kind where each deserves a large picture and one is looked at at a time. Not for more than five rows, and not for content that must all be read, such as prices or terms.

1. **Rows.** Each row's name is a `button` with `aria-expanded` and `aria-controls` pointing at its description. Rows are divided by hairlines. A number before the name is allowed only when the rows are a sequence.
2. **Pictures.** One `img` for each row, all in the same grid cell so they overlap, all with one ratio. Only the chosen one is shown: the others take `visibility: hidden` and `opacity: 0`. Fade between them on `opacity` over 200 to 300 ms.
3. **By hand only.** A click, a tap, or Enter or Space on a focused row chooses it. Pointing at a row does not. It never advances by itself.
4. **Height.** Opening a row changes the height of the list. Size the picture so the two columns end level when one row is open, and keep the picture's box fixed so the page does not jump.
5. **Phone.** Below about 768 px the picture for a row sits inside that row, under its description, and shows when the row is open.
6. **Reduced motion.** The pictures swap with no fade.
7. **Without script.** Every description is shown and every picture sits under its own row: a plain illustrated list. Apply the swapping layout only under a class that the script adds.

Check, with a browser tool: choose each row with the keyboard and confirm its `aria-expanded` is `true`, every other row's is `false`, and exactly one picture is visible; confirm the section's height does not change by more than the opened description; at 390 px wide confirm the open row's picture is under it and the page has no sideways scroll. Report each as measured, or say it was not checked.

## Pinned heading beside pictures that scroll

Two columns. One holds a large heading, with at most one line and one action, that stays in place. The other holds three to five tall pictures, each with a name and one line under it, that scroll past. Good for a few places, kinds or cases that each deserve a large picture. One per page.

1. **Only when the pictures are tall enough.** The picture column is at least two windows tall. In a shorter row nothing scrolls past the heading and it only leaves a hole, so use another arrangement.
2. **Build it in CSS.** A two-column grid with `align-items: start`, and `position: sticky` on the heading's block with a `top` equal to the menu bar's height plus the section's padding. No script. Never change how the page scrolls.
3. **The heading.** Three lines or fewer at 1440 px wide, on the page's left edge when it is the left column.
4. **The pictures.** One ratio, no taller than 80% of the window so each is seen whole, with 48 px or more between one caption and the next picture.
5. **The end.** The pinned block comes to rest at the bottom of its column as the last caption arrives, so the two columns end together.
6. **Narrow windows.** Below about 900 px nothing is pinned: the heading goes above and the pictures stack, or become an image strip the user can swipe.
7. **Reduced motion.** Nothing to change. A pinned block does not move.

Check, with a browser tool at 1440 by 900: scroll through the section in steps and confirm the heading's distance from the top of the window stays the same while at least two pictures pass, that it never overlaps the menu bar or the section after it, and that the columns end within 48 px of each other; at 390 px wide confirm nothing in the section is pinned. Report each as measured, or say it was not checked.

## Adding to this list

An effect is added when the owner asks for it or approves it in a finished page or a study. Being on this list means it is good to use, not that it must be used: the owner has kept several openings side by side without choosing one. Each entry says what it is for, what it is not for, how people operate it by hand, what happens under reduced motion and how to check it.
