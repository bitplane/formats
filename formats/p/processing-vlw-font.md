---
id: processing-vlw-font
name: "Processing font (VLW)"
also_known_as: ["PFont", "smooth font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["vlw"]
mime_types: []
platforms: []
developers: ["Processing"]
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
needs: ["date", "samples"]
---

# Processing font (VLW)

Fonts for Processing, a programming environment for artists and designers. The file holds letters of one size as grey pictures with soft edges. Libraries for small colour screens took it over, among them TFT_eSPI for Arduino.

## How to recognise it

No fixed mark. The file begins with the number of characters, 4 bytes with the high one first, and then the version, mostly `00 00 00 0B` (11).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Processing](https://github.com/processing/processing4/blob/60b5ec530ead2ea63bcfb7b3ca67ef46a2c7f65d/core/src/processing/core/PFont.java) (Java) | makes and draws them |
| [TFT_eSPI](https://github.com/Bodmer/TFT_eSPI/blob/16e37595040eac69cd628e4bffb56fc30cad6299/Extensions/Smooth_font.cpp) (C++, Arduino) | draws them on small screens |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Processing: `PFont.java`](https://github.com/processing/processing4/blob/60b5ec530ead2ea63bcfb7b3ca67ef46a2c7f65d/core/src/processing/core/PFont.java), source of the maker's reader and writer
- [TFT_eSPI: `Smooth_font.cpp`](https://github.com/Bodmer/TFT_eSPI/blob/16e37595040eac69cd628e4bffb56fc30cad6299/Extensions/Smooth_font.cpp), with a description in a comment

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Adafruit GFX font](../a/adafruit-gfx-font.md): another font for small screens

## Technical specification

From both sources. Numbers have 4 bytes, the high one first, and are signed.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of characters |
| 4 | 4 | version: 8 to 11 |
| 8 | 4 | size of the font |
| 12 | 4 | not used, 0 |
| 16 | 4 | pixels above the baseline |
| 20 | 4 | pixels below it |
| 24 | | characters, 28 bytes each |
| | | pictures |
| | | version 10 and later: name and PostScript name, each with a length of 2 bytes before it |
| | 1 | version 11: 1 if the edges are soft |

**Character:** Unicode number, height, width, how far to move on, rows from the baseline up to the top of the picture, columns from the pen to its left edge, 0.

**Picture.** Width × height bytes, rows from the top. 255 is full and 0 is empty.

## Open questions and notes

- The comment in TFT_eSPI speaks of one byte for the length of a name. Processing's own source writes two.

## Sources

- Date: no source
- [Processing: `PFont.java`](https://github.com/processing/processing4/blob/60b5ec530ead2ea63bcfb7b3ca67ef46a2c7f65d/core/src/processing/core/PFont.java)
- [TFT_eSPI: `Smooth_font.cpp`](https://github.com/Bodmer/TFT_eSPI/blob/16e37595040eac69cd628e4bffb56fc30cad6299/Extensions/Smooth_font.cpp)
