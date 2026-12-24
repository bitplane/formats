---
id: adafruit-gfx-font
name: "Adafruit GFX font"
also_known_as: ["GFXfont"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["h"]
mime_types: []
platforms: ["Arduino"]
developers: ["Adafruit"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date"]
---

# Adafruit GFX font

Fonts for small screens on Arduino boards, as C source code. They belong to Adafruit's graphics library, and a font is built into the program. The tool `fontconvert` makes them from TrueType fonts.

## How to recognise it

A C file with the words `GFXfont` and `GFXglyph`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Adafruit GFX library](https://github.com/adafruit/Adafruit-GFX-Library) (C++) | draws with them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/gfxfont.py) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adafruit GFX library: `gfxfont.h`](https://github.com/adafruit/Adafruit-GFX-Library/blob/2f0b8dfb1ac8f1d8efefe6eca3d9b04dd8df4cf3/src/gfxfont.h), the definition
- [monobit: `gfxfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/gfxfont.py), source of a reader

## Samples

- [Adafruit GFX library](https://github.com/adafruit/Adafruit-GFX-Library), folder `Fonts`

## Original software

- [Adafruit GFX library](https://github.com/adafruit/Adafruit-GFX-Library), with `fontconvert`

## Related formats

- [Processing font (VLW)](../p/processing-vlw-font.md): another font for such screens, with soft edges

## Technical specification

From the header and the source of monobit. There are three parts:

1. an array of bytes with the pictures of all characters
2. an array of `GFXglyph`, one for each character
3. one `GFXfont`: names of the first two, first and last character, rows from line to line

A `GFXglyph` has six numbers: place of the picture in the array, width, height, how far to move on, and x and y from the pen on the baseline to the upper left pixel. y is negative for a letter that stands on the line.

**Picture.** One bit for each pixel, rows from the top, the highest bit first. Rows follow each other without gaps. Only the end of a character is filled up to a full byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Adafruit GFX library: `gfxfont.h`](https://github.com/adafruit/Adafruit-GFX-Library/blob/2f0b8dfb1ac8f1d8efefe6eca3d9b04dd8df4cf3/src/gfxfont.h)
- [monobit: `gfxfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/gfxfont.py)
