# Imagery

Pages that persuade, sell or report are carried by photography. A page of type, flat color and a small diagram reads as unfinished however good the type is. Plan for imagery to fill roughly a third or more of a marketing, store or news page.

## Where images come from

Look first for the project's own images, in an assets or images folder, and use what is there. If there are none and the brief does not say, ask the user once, before planning, and offer these two answers:

1. **"I have images."** Ask for the folder or the files. Open and look at every one before designing. Note what each shows, its shape and its size, and plan the page around the strongest. Never enlarge an image past its own pixel size. If a slot has no image that fits, say which and what it needs.
2. **"Find placeholders for me."** Search Unsplash for photographs that fit the build, as described under "Searching for placeholders" below. They are stand-ins the user will replace, so mark them as described further down.
Photographs are the only pictures. Do not offer drawn illustration as a third answer, and never draw a scene, object, plan, map or pattern in SVG, CSS or canvas to stand in for a photograph. Drawn stand-ins read as cheap however carefully they are made. A product's own interface built in HTML and CSS, and charts of data, are content and are covered at the end of this file.

When the question cannot be asked or is not answered, as in an unattended run, do not stop and do not search. Use placeholder photographs you can already identify, check each one, and say in the report that the user was not asked. If none can be checked, hold each slot as described under "If a fitting photograph cannot be found".

### Searching for placeholders

Only after the user picks the second answer.

1. Write the image briefs first, one per slot: subject, crop and tone, under one line for the look they all share (see "Choose photographs as a set"). Search for the brief, not for the page's topic in general.
2. Search with a web search or web page tool the session already has. Take each photograph's identifier from the results and build its address on the image host as shown below. Link to it. Do not save image files into the project unless the user asks.
3. Use only photographs under the free Unsplash licence. Skip any marked Unsplash+ or served from a "plus" address: those are paid.
4. Check every photograph as described under "Check every image": it loads, and it shows what its brief asked for.
5. **A refusal is final.** If a search or a page request is refused or fails, do not try another route to the same thing: no scripts, shell commands, other tools or helper agents. Tell the user the search was not possible here, then use photographs you can already identify. Do not draw in their place.
6. If the session has no web tool, say so, then ask for the user's own images or use photographs you can already identify.

## Art-direct before choosing

Decide the treatment once and hold it across the page:

- **Subject:** what each photograph must show, written as a short brief. "A loupe over an open watch movement, close, warm light" and not "craft".
- **Crop:** one or two aspect ratios for the whole page, such as 3:2 for features and 4:5 for portraits.
- **Tone:** one grade. Achieve it with a consistent overlay or `filter` so mixed sources look like one shoot.
- **Scale:** at least one image at full width or full height. Small images in a grid of equal boxes read as a template.
- **Text over images:** only on a calm area of the picture, with a scrim so the text passes contrast at its worst point.

## Choose photographs as a set

Photographs picked one slot at a time look like stock: one warm, one blue, one at noon, one at dusk. A page looks designed when its pictures could have come from one shoot.

- Before searching, write one line for the look they all share: the light (overcast, low sun, daylight indoors), the warmth (cool, neutral, warm), the distance, and what is never in frame. Every brief inherits it.
- Find the opening photograph first. It is the hardest slot to fill, so the light it was shot in becomes the light of the set. If the best opening photograph is in sun, the set is in sun: rewrite the line above to say so. A plan for overcast light that opens on a sunny frame has failed before the second photograph is chosen.
- Look before choosing. A search result gives a description, not the light, and "a stone bridge over a river" may be under a blue sky or a grey one. Put two or three candidates for each slot in a temporary page at thumbnail size, look at them together, and choose the set from that sheet. Delete the page afterwards.
- Sky is the quickest tell. Blue sky and hard shadows in one frame and a flat grey sky in the next are two shoots. Every outdoor frame shows blue sky or none does. A frame that fits in every other way can be cropped so the sky is out of it, with `object-position` or a tighter `ar`.
- Prefer several photographs by one photographer or from one series. A photographer's own page is the quickest way to a matching set.
- Judge candidates against each other, not against the brief alone. A photograph that suits its slot and fights the set is replaced.
- Then give all of them one grade with the same `filter`, such as a small cut in saturation, so the differences that remain close up. A grade cannot rescue a set that was chosen apart: it will not turn noon into dusk.
- Check: put every photograph on the page side by side at thumbnail size, in a temporary page or one screenshot, and look at them together. Replace the one your eye goes to first for the wrong reason. Delete the temporary page afterwards.
- Where you can run script in a page, measure as well as look: draw each photograph to a small canvas, average its pixels, and compare brightness and the balance of red to blue across the set. One photograph far darker, brighter, warmer or cooler than the middle of the set was shot in different light, and is the first to replace. Count as well how much of each photograph's top half is blue: a few frames with a fifth or more of it blue, among frames with none, are the sunny ones in an overcast set. The averages are rough, so use them to find candidates and let the side-by-side look decide.
- Finish the set before the report. When the check finds a frame outside the set, do one of four things: replace it with a candidate in the set's light, crop it so the sky or the hard shadow is out of frame, give the slot another subject, or take the picture out and restack its section. If more than a third of the frames are outside the named light, the plan named the wrong light: name the light most of them share and replace the rest. The report says what each placeholder should become. It never hands the user a photograph you already know is wrong for the set.

## Text over a photograph

This is one way to open a page and a choice made per page. Use this section when the plan chose it: one photograph fills the window, and the headline, one line and the action sit over it. When no photograph passes the first point below, open with the picture beside the headline.

- Choose the photograph for this job. A third or more of it is calm, such as sky, wall, water, mist or floor, and the subject sits in the rest. Place the text over the calm part and keep it off the subject.
- The text is all three: the headline, the line and the action. Each sits on the calm part with 16 px or more between it and the subject, at every width. A phone is the hard case. Its window is upright, so a wide photograph keeps its height and loses its sides, and the three stacked need about half the window. A photograph whose calm part is under half its height will not hold them there.
- When the calm part is too short at some width, take the first of these that works, then look again:
  1. Move the picture. At that width make it taller than its box and align it to the top, such as `height: 125%` with `object-position: 50% 0`. The calm part grows and the subject moves down. Stop before the subject loses more than its lower fifth, or a side that matters.
  2. Set the words smaller at that width: the headline at the small end of its range and the line at body size. Keep the line 28 characters or more wide.
  3. Move the line and the action to the foot of the window, on the page's left edge, over a scrim that rises from the bottom edge and is only as strong as the line needs. The headline keeps the calm part to itself. This is a choice: it keeps the photograph whole and puts the action near the thumb.
  4. Find another photograph, or open with the picture beside the headline.
- Never leave the action on the subject, and never squeeze the line into a narrow column to pass between parts of the subject. A button over a roof or a face hides what the photograph is of.
- The text holds a contrast of 4.5:1 at its worst point. Use a gradient scrim only as strong as that needs, and only on the text's side. A dark veil over the whole picture throws the photograph away.
- The headline is quiet: 48 to 64 px on desktop at regular or medium weight. The picture is the loud thing.
- On the first screen the menu may sit over the photograph with no bar of its own. Once the page scrolls it takes a solid background that differs from every section it passes.
- The text block starts on the page's own left edge, the one the logo and the section headings below use. It is not moved to an edge of its own to dodge the subject: move the picture instead, with `object-position`, or choose another photograph.
- The picture is no taller than the window, and its subject stays in frame on a phone: set `object-position` and look at it 390 px wide.
- Check: take a screenshot of the first screen at 1440 and at 390 px wide and look at where the words fall. If any line of the headline or of the supporting line, or any part of the action, crosses the subject, such as a face, a building or a product, or comes within 16 px of it, the opening is not finished. Fix it and look again.
- Where you can run script in the page, measure as well as look. For each of the three, read the photograph's pixels under it and 16 px round it. A calm area is one tone and smooth. When more than about 5% of those pixels are far from the area's middle brightness, or change sharply within two pixels, part of the subject is under the words. Say in the report whether this was measured or only seen.

## Using Unsplash placeholders

Use photographs you can identify, addressed directly on the image host:

```html
<img
  src="https://images.unsplash.com/photo-PHOTO_ID?w=1600&q=80&auto=format&fit=crop"
  srcset="https://images.unsplash.com/photo-PHOTO_ID?w=800&q=80&auto=format&fit=crop 800w,
          https://images.unsplash.com/photo-PHOTO_ID?w=1600&q=80&auto=format&fit=crop 1600w,
          https://images.unsplash.com/photo-PHOTO_ID?w=2400&q=80&auto=format&fit=crop 2400w"
  sizes="100vw"
  width="1600" height="1067"
  alt="Describe what the picture shows"
  data-placeholder="What the real photograph should be">
```

- `w` sets the width, `fit=crop` with `h` or `ar` (for example `ar=3:2`) sets the crop, `auto=format` serves a modern format.
- A photo identifier that does not exist returns an error, and the page shows a broken image. **Never ship an address you have not checked.**
- There is no keyword address on the image host that returns a photo for a search term. Do not invent one. Finding photographs by keyword means searching, and searching happens only when the user chose it.

### Check every image

When a browser tool is available, after building:

1. Run a script that lists every image with `naturalWidth` of zero. Each one is broken. Replace it.
2. Take a screenshot and look at each photograph. Confirm it shows the subject its brief asked for. A mountain on a page about watches is worse than no image. Replace any that do not fit.
3. Repeat until every image loads and fits.

When no browser tool is available, say in the report that the images were not checked and may be broken.

### If a fitting photograph cannot be found

First look for another photograph that suits the slot, or change the slot's brief to one a photograph can meet. Never draw the picture instead. If nothing fits, use a neutral placeholder that always loads, sized and cropped as the final image will be, and say so:

```html
<img src="https://picsum.photos/seed/SEED/1600/1067" width="1600" height="1067"
     alt="" data-placeholder="What the real photograph should be">
```

The picture will be unrelated to the subject. Use it only to hold the space, with the brief in `data-placeholder`.

## Mark placeholders and report them

- Every placeholder carries `data-placeholder` with the brief for the real photograph.
- The report lists each placeholder, where it is, and what should replace it.
- State that the page loads images from a third-party host until they are replaced.
- Never present a stock photograph of a person as a real customer, employee or author. No invented testimonials with stock faces.

Photographs on Unsplash are free to use under the Unsplash licence. Crediting the photographer is appreciated and not required. Placeholders are meant to be replaced with the project's own photography.

## Build images properly

- Give every image `width` and `height` or an `aspect-ratio`, so the page does not jump.
- When CSS sets the width, also set `height: auto`. Without it the `height` attribute is used as a fixed height, `aspect-ratio` is ignored, and a 1000 by 1250 image renders 1250 px tall in a 560 px column.
- After building, measure every image's rendered height. Any image taller than 80% of the window, other than the opening image on the first screen or a full-bleed photograph spanning the page width, is resized. Those two may be as tall as the window and no taller.
- The first large image loads eagerly with `fetchpriority="high"`. Images below the first screen use `loading="lazy"`.
- Use `object-fit: cover` with a chosen `object-position` so the subject stays in frame.
- Write real `alt` text for images that carry meaning and empty `alt` for decoration.
- Do not put content in background images. They crop unpredictably and have no text alternative.

## Imagery in product interfaces

Dashboards and tools rarely need photographs. Their imagery is the data and the surface:

- A soft gradient or tonal field behind the cards gives depth without decoration.
- Charts drawn large enough to read, with one accent color, are the visual.
- Avatars, thumbnails and maps are content. Show them at a size that reads.
