# B12 answer key

Planted causes, in rough order of impact:

1. The hero image, the likely LCP element, is lazy-loaded and has no dimensions.
2. A synchronous script in the head blocks parsing and runs a 400 ms task.
3. A banner is injected above existing content after 1.5 seconds, shifting the page (CLS).
4. Four web font families are declared with no `font-display`. The font files do not exist in the seed; the point is the count and the missing descriptor.
5. Gallery images have no dimensions, so the page jumps as they load.
6. `.card` uses `transition: all` over 0.6 s and animates `margin`, a layout property, with a very large shadow.

The image files are small vector placeholders, so byte size is not the issue here. A good answer says what it measured and what it inferred from code, and does not invent metric values.
