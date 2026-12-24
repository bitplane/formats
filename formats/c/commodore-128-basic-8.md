---
id: commodore-128-basic-8
name: "Commodore 128 BASIC 8"
also_known_as: ["BRUS"]
kinds: ["raster"]
extensions: ["brus", "pict"]
mime_types: []
platforms: ["Commodore 128"]
developers: ["Walrusoft", "Patech Software"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Commodore 128 BASIC 8

Pictures from BASIC 8, which gave the Commodore 128 more commands for graphics. Louis Wallace and David Darus of Walrusoft wrote it, and Patech Software sold it.

## How to recognise it

The files have `BRUS` at 2.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed brush, header BRUS, up to 720 by 700 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/BASIC_8>
- [GoDot: Basic8Mode1 saver](https://www.godot64.de/german/s_b8mode1.htm): the header, the colours and the packing (in German)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [I Paint](../c/commodore-128-i-paint.md): the same format with colours added

## Technical specification

From GoDot's description and RECOIL's source:

| Offset | Content |
|---|---|
| 0 | load address `$0000` |
| 2 | `42 52 55 53`, the letters BRUS |
| 6 | 4, a picture |
| 7 | first column, in units of 8 pixels, normally 0 |
| 8 | first line, 2 bytes, normally 0 |
| 10 | 1 if the file is packed, otherwise 0 |
| 11 | colour mode, 0 to 4 |
| 12 | width in units of 8 pixels |
| 13 | height in lines, 2 bytes, low byte first |
| 15 | background, foreground and border, one byte each; not used |
| 18 | bitmap, row by row, one bit for each pixel |

| Colour mode | Pixels that share two colours |
|---|---|
| 0 | none, the picture has no colours |
| 1 | 8 × 2 |
| 2 | 8 × 4 |
| 3 | 8 × 8 |
| 4 | 8 × 16 |

After the bitmap come `43 4F 4C 52` (COLR) and the colours, one byte for each group: the background in the high half, the foreground in the low half. In mode 1 the first row of colours is for lines 0 and 2, the next for lines 1 and 3, and so on.

If the file is packed, bit 7 of a byte tells what follows, and the low 7 bits are the count. If bit 7 is set, the next byte is repeated; if not, that many plain bytes follow.

RECOIL reads only packed files with colour mode 2, up to 90 units wide and 700 lines high. If no COLR follows the bitmap, it shows the picture in black and white. If COLR follows, it takes the order of the colours from [I Paint](../c/commodore-128-i-paint.md).

## Open questions and notes

- GoDot's saver writes pictures of 640 × 200 pixels, 16,000 bytes, with names that start with `PICT.`. It says that programs for the C128 always stretch them to 640 × 400.

## Sources

- Date: <https://en.wikipedia.org/wiki/BASIC_8>
- [recoil: `recoil.fu` line 10245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10245)
- [GoDot: Basic8Mode1 saver](https://www.godot64.de/german/s_b8mode1.htm)
