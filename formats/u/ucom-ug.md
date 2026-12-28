---
id: ucom-ug
name: "Ucom UG picture"
also_known_as: ["UG"]
kinds: ["raster"]
extensions: ["ug"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Ucom"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Ucom UG picture

A picture with 16 colours for the PC-98 from the visual novel maker Ucom. The packing is like that of the format Pi, but it runs down the picture in narrow columns.

## How to recognise it

There is no signature. GARbro goes by the ending `.ug`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageUG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ucom/ImageUG.cs): header, palette and the changed packing
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs): the shared parts of the unpacking

## Samples

None recorded yet.

## Original software

Games of the maker. Which of them have this format was not checked.

- [Green Oasis](https://archive.org/details/green-oasis), 20 January 1992, NEC PC-98, floppy disk images
- [Jinsei Quiz Game da!](https://archive.org/details/jinsei-quiz-game-da), 6 March 1992, NEC PC-98, floppy disk images
- [Cross Changer](https://archive.org/details/cross-changer), 14 July 1994, NEC PC-98, floppy disk images

## Related formats

- [Pi (image format)](../p/pi-image-format.md): the packing that this one is like

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | left edge, in steps of 8 pixels |
| 0x02 | 2 | top edge |
| 0x04 | 2 | right edge, in steps of 8 pixels, still part of the picture |
| 0x06 | 2 | bottom edge, still part of the picture |
| 0x08 | 32 | 16 colours of 2 bytes: green in bits 8 to 11, red in 4 to 7, blue in 0 to 3 |
| 0x28 | | packed pixels |

The width is (right − left + 1) × 8, the height is bottom − top + 1.

The codes for colours, the lengths and the rules for repeated codes are those of [Pi (image format)](../p/pi-image-format.md). The order of the pixels is different. A pair is two pixels side by side. The pairs run from top to bottom in a column 2 pixels wide, then in the next column to the right. Before the start, two columns to the left of the picture are filled with the first pair. The codes for the place mean:

| Bits | Copy from |
|---|---|
| 00 | the pair above if both pixels of the last pair are the same, otherwise 2 pairs above |
| 01 | the column to the left |
| 10 | the column to the left, 2 rows down |
| 110 | the column to the left, 2 rows up |
| 111 | two columns to the left |

"Above" the top of a column is the end of the column before it.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageUG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ucom/ImageUG.cs)
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs)
