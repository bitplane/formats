---
id: autoshade-rendering-slide
name: "AutoShade rendering slide"
also_known_as: ["RND file"]
kinds: ["vector", "raster image"]
extensions: ["rnd"]
mime_types: []
platforms: ["DOS"]
developers: ["Autodesk"]
first_released: "~1987"
date_basis: "year of AutoShade, Wikipedia"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1044"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it", "mime type"]
---

# AutoShade rendering slide

A finished picture from AutoShade, Autodesk's program that put light and shade on drawings from AutoCAD. The file is a list of what the display driver was told to draw: colours, filled polygons and, in later versions, lines of pixels.

## How to recognise it

The file starts with `AutoShade Rendering Slide`, a line end (`0D 0A`) and `Written by: `. The name of the display device follows.

## Versions and variants

There are two kinds. Files for 256 colours or fewer have a colour table, and polygons with a colour number. Files from a "continuous colour" device give each polygon its own red, green and blue, with a shade for each corner.

## What opens it

No program for current systems was found.
Animator Pro (DOS) | reads files of up to 256 colours

## Documentation

- [RND.DOC](https://github.com/n1ckfg/Animator-Pro/blob/6d0b68cd94bb5cfde2cdd05e9a7c8ee1e1cb3cbb/src/PJ/doc/RND.DOC): Autodesk's own description, an appendix of the AutoShade manual, passed on inside the company in January 1991
- [RND.C](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/RND.C), [RND.H](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/RND.H), [RNDUTIL.C](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/RNDUTIL.C) and [POLYGON.C](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/POLYGON.C): the reader of Animator Pro, by Peter Kennard, October 1991

## Samples

None recorded yet.

## Original software

AutoShade for DOS. A program called `readrnd` was on its disks as an example of a reader. The source of Animator Pro is public, with permission of its author Jim Kent.

## Related formats

- [AutoCAD Slide](../a/autocad-slide.md): the simple slide of AutoCAD
- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md): Autodesk's later 3D program
- [TGA](../t/tga.md) and [TIFF](../t/tiff.md): AutoShade could also write its pictures in these formats
- [Animator Pro PIC](../a/animator-pro-pic.md): the picture format of the program that reads these slides

## Technical specification

Numbers are little-endian. The header has 128 bytes:

| Offset | Size | What it is |
|---|---|---|
| 0 | 110 | text: `AutoShade Rendering Slide`, line end, `Written by: ` and the device name, then `0D 0A 1A 00` |
| 110 | 1 | type of machine, 1 |
| 111 | 1 | version of the format, 1 |
| 112 | 2 | width in pixels |
| 114 | 2 | height in pixels |
| 116 | 2 | number of colours in the table |
| 118 | 2 | highest intensity of a colour value |
| 120 | 2 | number of shades of each colour |
| 122 | 2 | width of a pixel, for the aspect ratio |
| 124 | 2 | height of a pixel |
| 126 | 2 | number for testing the byte order |

Records follow until the end of the file. Each starts with one byte that says what it is:

| Code | What it is | Data |
|---|---|---|
| 6 | clear the picture | none |
| 7 | the colour table starts | none |
| 8 | one colour | number, red, green, blue: 2 bytes each, from 0 to the highest intensity |
| 9 | the colour table ends | none |
| 10 | polygon | flags, fill colour, edge colour, number of corners (2 bytes each), then the corners |
| 12 | range of shades | lowest and highest shade (8-byte floating point), contrast (2 bytes), then background red, green, blue and the ambient light (8-byte floating point) |
| 13 | shaded polygon | flags; red, green, blue of the fill, the same of the edge, and a shade factor (all 8-byte floating point); number of corners, the corners, and a shade factor for each corner |
| 14 | line of pixels | x, y, number of repeats, number of bytes, then the pixels: 8, 24 or 32 bits each, as the device wanted them |

A polygon has 10 corners at most. If it needs more, bit 0 of the flags says that it goes on in the next record, and bit 1 marks such a continuation. Bits 2 and 3 mark polygons for the left or right eye only. Bit 4 says that a shaded polygon has its shade factors. These bits are from the reader's header file; the description calls the flags unused.

The y coordinate counts from the bottom of the picture. Later polygons cover earlier ones. The repeat number of a line of pixels says how often the same bytes are drawn side by side.

## Open questions and notes

The description and the reader don't agree everywhere:

- The description shows the corners as ten x values followed by ten y values. The reader takes x and y in pairs, and only as many as the polygon has.
- The description says that polygons use a space of 8192x8192 units. The reader takes the numbers as pixels.
- The description gives 42 bytes for the range of shades, but its fields add up to 50.
- The description puts a flags field in front of a line of pixels. The reader's header file says that it isn't in the file.

## Sources

- Date: [Wikipedia: AutoShade](https://en.wikipedia.org/wiki/AutoShade)
- [RND.DOC](https://github.com/n1ckfg/Animator-Pro/blob/6d0b68cd94bb5cfde2cdd05e9a7c8ee1e1cb3cbb/src/PJ/doc/RND.DOC)
- [RND.C](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/RND.C)
- [RND.H](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/RND.H)
- [RNDUTIL.C](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/RNDUTIL.C)
- [POLYGON.C](https://github.com/AnimatorPro/Pristine/blob/5fda0dd347accca81a2f382e7ccfd0bee918ddd0/Pristine-Pro/PICDRIVE/RND/POLYGON.C)
