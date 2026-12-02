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

## Opening image that grows

On the first screen, the main photograph starts slightly small or slightly cropped and settles to its full size over 600 to 900 ms as the page loads. Once, on load, never again on scroll. Animate `transform` or `clip-path`, not width and height. Under reduced motion the image is simply there.

Suits a page whose first screen is one large photograph. Skip it when the first screen already has another moving part.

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

An effect is added when the owner asks for it or approves it in a finished page. Each entry says what it is for, what it is not for, how people operate it by hand, what happens under reduced motion and how to check it.
