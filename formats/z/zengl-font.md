---
id: zengl-font
name: "ZenGL font (ZFI)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["zfi"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Andrey Kemka"]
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
needs: ["date", "samples", "specification"]
---

# ZenGL font (ZFI)

The fonts of ZenGL, a library for 2D games written in Pascal. The `.zfi` file only says where each letter is. The letters are in pictures next to it.

## How to recognise it

The file starts with `ZGL_FONT_INFO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ZenGL | the library itself; its tool ZenFont makes the files |
| [fontbuilder](https://github.com/andryblack/fontbuilder) | writes them from other fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ZenGL: [`zgl_font.pas`](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/src/zgl_font.pas), the reader, [`zgl_text.pas`](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/src/zgl_text.pas), which places the letters, and [`zgl_font_gen.pas`](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/tools/ZenFont%28LCL%29/zgl_font_gen.pas), the writer
- fontbuilder, [`zfiexporter.cpp`](https://github.com/andryblack/fontbuilder/blob/0318856fda600a5011dd44c4ba2c67b9cc00c65c/src/exporters/zfiexporter.cpp)

## Samples

None recorded yet.

## Original software

- [ZenFont](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/tools/ZenFont%28LCL%29/zgl_font_gen.pas), as source

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 13 | `ZGL_FONT_INFO` |
| 13 | 2 | number of pictures |
| 15 | 2 | number of letters |
| 17 | 4 | height of the highest letter |
| 21 | 4 | greatest shift in y |
| 25 | 4 | margin around each letter in the picture: left, top, right, bottom |
| 29 | 54 each | letters |

**Letter**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | Unicode number |
| 4 | 4 | number of the picture, from 0. Only the first 2 bytes count |
| 8 | 1 | width |
| 9 | 1 | height |
| 10 | 4 | shift in x, with sign |
| 14 | 4 | shift in y, with sign; down is positive |
| 18 | 4 | step to the next letter |
| 22 | 4 × 8 | corners in the picture: left top, right top, right bottom, left bottom |

Each corner is two floating-point numbers, x and y, from 0 to 1. y is 1 at the top of the picture and 0 at the bottom. The corners are those of the letter with its margin.

The lower edges of all letters are on one line before the shift in y is added.

**Pictures.** They are called `name-page0`, `name-page1` and so on, with the name of the font. ZenGL tries every picture format it knows. ZenFont writes TGA.

## Open questions and notes

- At offset 4 the program copies 4 bytes of its memory: 2 for the number of the picture, then the width and the height. These two follow once more as single bytes.

## Sources

- Date: no source
- ZenGL: [`zgl_font.pas`](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/src/zgl_font.pas), [`zgl_text.pas`](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/src/zgl_text.pas)
- fontbuilder, [`zfiexporter.cpp`](https://github.com/andryblack/fontbuilder/blob/0318856fda600a5011dd44c4ba2c67b9cc00c65c/src/exporters/zfiexporter.cpp)
- [`zgl_font_gen.pas`](https://github.com/skalogryz/zengl/blob/4b4f281d0a000d18cd5c9fa141d97f7e8ed76895/tools/ZenFont%28LCL%29/zgl_font_gen.pas)
