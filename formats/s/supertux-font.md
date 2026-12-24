---
id: supertux-font
name: "SuperTux font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["stf"]
mime_types: []
platforms: []
developers: ["SuperTux"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SuperTux font

Fonts of SuperTux, a free jump-and-run game. The file is a short text that names pictures and tells which letters are in them, in order. The pictures have one cell for each letter.

## How to recognise it

A text that begins with `(supertux-font`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperTux](https://github.com/SuperTux/supertux/blob/372379e60b53ceb8d77dc9d74e3a69d2e17bf2dd/src/video/bitmap_font.cpp) (C++) | the game itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SuperTux: `bitmap_font.cpp`](https://github.com/SuperTux/supertux/blob/372379e60b53ceb8d77dc9d74e3a69d2e17bf2dd/src/video/bitmap_font.cpp), source of the reader

## Samples

- The game's fonts are in the [source of SuperTux](https://github.com/SuperTux/supertux)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source. The text is made of brackets, each with a word and values, as in Lisp.

| Word | Meaning |
|---|---|
| `glyph-width` | width of a cell in pixels, if a `surface` has none of its own |
| `glyph-height` | height. Must be there |
| `glyph-border` | empty pixels around every cell |
| `rtl` | text runs from right to left |
| `surface` | one set of letters |

In a `surface`:

| Word | Meaning |
|---|---|
| `glyphs` | name of the picture |
| `shadows` | name of a second picture with the shadows |
| `chars` | one or more lines of text: the letters in the order of the cells |
| `glyph-width` | width of a cell |
| `monospace` | whether all letters have the full width |

Cells go from left to right and from top to bottom. A letter begins at its cell plus one border, and the next cell is width + 2 × border further on. If letters have their own width, the game cuts off columns at both sides where all pixels have an opacity of 64 of 255 or less. Figures always keep the full width.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [SuperTux: `bitmap_font.cpp`](https://github.com/SuperTux/supertux/blob/372379e60b53ceb8d77dc9d74e3a69d2e17bf2dd/src/video/bitmap_font.cpp)
