---
id: pilfont
name: "PILfont"
also_known_as: ["PIL bitmap font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pil"]
mime_types: []
platforms: []
developers: ["Fredrik Lundh", "Pillow"]
first_released: "<=1997"
date_basis: "sourced limit: the first date in the source that names the font"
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

# PILfont

Dot fonts for the Python Imaging Library, now Pillow. A font is two files: a `.pil` file that tells where each letter is, and a picture with all of them. The program `pilfont` made them from BDF and PCF fonts.

## How to recognise it

`PILfont` and a new line, `0A`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/ImageFont.py) (Python) | reads and writes it. The picture can be PNG, GIF or PBM |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/image/pilfont.py) (Python) | reads and writes it, with a picture named `.pbm` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pillow: `ImageFont.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/ImageFont.py) and [`FontFile.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/FontFile.py), source of the reader and the writer

## Samples

None recorded yet.

## Original software

- [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/FontFile.py)

## Related formats

- [SFont](../s/sfont-sdl.md): another font in a picture

## Technical specification

From the source of Pillow.

1. `PILfont` and a new line.
2. A line of fields with semicolons between them. Pillow writes `;;;;;;`, the height of a line, and `;`.
3. Perhaps more lines, which are skipped.
4. `DATA` and a new line.
5. 256 records of 20 bytes, one for each character from 0 on.

A record has ten signed numbers of two bytes, the high one first:

| Offset | Meaning |
|---|---|
| 0 | how far to move on, across and down |
| 4 | where to put the letter: left, top, right, bottom, from the point where the pen is |
| 12 | where it is in the picture: left, top, right, bottom |

Missing characters have zeros only.

**Picture.** It has the same name but another ending: Pillow tries `.png`, `.gif` and `.pbm` in this order. It must be black and white or grey. When Pillow writes one, it is black and white and at most 800 pixels wide, with rows of letters that are all as high as the highest letter.

## Open questions and notes

- The writer saves a PNG picture, but names it `.pbm`.

## Sources

- [Pillow: `ImageFont.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/ImageFont.py)
- [`FontFile.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/FontFile.py)
