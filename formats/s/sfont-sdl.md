---
id: sfont-sdl
name: "SFont"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["png"]
mime_types: []
platforms: []
developers: ["Karl Bartel"]
first_released: "<=2003"
date_basis: "sourced limit: copyright in the source"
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

# SFont

A font for games that is only a picture. All letters stand in one row, and a pink line above them shows where each begins and ends. SFont by Karl Bartel is the small library for SDL that draws text with it.

## How to recognise it

A picture in any format, mostly PNG. Its top row has only two colours, one of them pink: red 255, green 0, blue 255.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SFont](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/README) (C, for SDL) | draws text with it |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/image/sfont.py) (Python) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SFont: README](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/README), a description with a drawing
- [SFont: `SFont.c`](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/SFont.c), the library itself

## Samples

- Two fonts are in the [source of SFont](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/README)

## Original software

- [SFont](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/README). Its README also names SFontMaker, a program that adds the pink line

## Related formats

- [PILfont](../p/pilfont.md): letters in a picture and their places in another file

## Technical specification

From the README and the source.

- The top row of pixels is the marker. Pink parts are the gaps between letters, and other parts are as wide as the letter below them.
- The letters stand below the top row. They are the printable ASCII characters in order, beginning with `!` (33). There is no space. The library uses the width of `!` for it.
- A letter can reach into the gaps: the library copies from the middle of the gap on its left to the middle of the gap on its right. The pen only moves on by the width without the gaps.
- The picture begins with a gap.
- The colour of the lowest left pixel counts as the background.

## Open questions and notes

None recorded yet.

## Sources

- [SFont: README](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/README)
- [SFont: `SFont.c`](https://github.com/karlb/sfont/blob/0db49edf6e7540e2d88936d9f8c67f143ebfe4ca/SFont.c)
