---
id: sierra-sci-palette
name: "Sierra SCI palette"
also_known_as: ["SCI palette resource"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pal"]
mime_types: []
platforms: ["DOS", "Windows", "Amiga", "Classic Mac OS"]
developers: ["Sierra On-Line"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the first game with 256 colours"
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

# Sierra SCI palette

The colours of Sierra's adventure games with 256 colours. A game has a main palette, number 999. Each [Sierra SCI view](../s/sierra-sci-view.md) and [Sierra SCI picture](../s/sierra-sci-picture.md) can bring its own, in the same layout.

## How to recognise it

There is no signature. The old kind starts with `00 01`, the new kind usually with `0E`. A loose file has the ending `.pal` and starts with the byte `8B`.

## Versions and variants

| Variant | What differs |
|---|---|
| old (SCI1) | always 256 colours, after a table |
| new (SCI1.1 and later) | a header of 37 bytes, any number of colours, with 3 or 4 bytes each |
| Amiga | a file `spal` with 32 colours |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | uses the palettes while a game runs |
| [SCI Companion](https://github.com/Kawa-oneechan/SCICompanion) | shows and edits them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM wiki, SCI1 palettes](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/SCI1_palettes): the old kind, and how a palette is merged into the one in use
- ScummVM: [`palette16.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/palette16.cpp) and [`palette32.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/palette32.cpp)
- SCI Companion: [`PaletteOperations.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/PaletteOperations.cpp)

## Samples

None recorded yet.

## Original software

- [Leisure Suit Larry 5, demo](https://archive.org/details/LeisureSuitLarry5PassionatePattiDoesALittleUndercoverWorkDemo), DOS, 1991, 256 colours
- [Gabriel Knight: Sins of the Fathers, demo](https://archive.org/details/GabrielKnightSinsoftheFathers_1020), DOS, 1993, 256 colours

The palettes are inside the games' `RESOURCE` files.

## Related formats

- [Sierra SCI view](../s/sierra-sci-view.md) and [Sierra SCI picture](../s/sierra-sci-picture.md) use these colours.

## Technical specification

**Old kind**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 256 | for each colour, its number in the palette in use. Normally 0, 1, 2 … |
| 256 | 4 | time stamp, 0 in the files |
| 260 | 1024 | 256 colours with 4 bytes each: flag, red, green, blue |

Bit 0 of the flag says that the colour is used.

**New kind**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | usually `0E` |
| 1 | 9 | unknown. SCI Companion calls it garbage |
| 10 | 1 | number of palettes, 0 or 1 |
| 11 | 2 | 0 |
| 13 | 2 | size of the rest, from 15 to the end of the colours |
| 15 | 10 | unknown |
| 25 | 1 | number of the first colour |
| 26 | 3 | unknown |
| 29 | 2 | number of colours |
| 31 | 1 | default for the flag "used" |
| 32 | 1 | 0: 4 bytes for each colour, 1: 3 bytes |
| 33 | 4 | version, 0 or a number |
| 37 | | the colours |

A colour with 4 bytes has flag, red, green and blue. With 3 bytes it has red, green and blue, and counts as used. Each value goes from 0 to 255.

Numbers have the low byte first. On the Macintosh the number of colours has the high byte first, except in Hoyle Classic Card Games and Slater & Charlie Go Camping.

**Loose files.** Byte 0 is `8B` (11, the kind "palette", plus 128). In the games before SCI1.1 byte 1 is the number of further bytes to skip. From SCI1.1 on the palette starts at 4 plus the value of byte 3.

**Amiga.** 32 times 2 bytes: the low half of the first byte is red, the high half of the second is green, the low half of the second is blue. In games with 64 colours the other 32 have half the brightness.

## Open questions and notes

- ScummVM takes a palette as the old kind if it starts with `00 01`, or with `00 00` and has 0 as the number at 29. The engine version doesn't settle it.
- According to ScummVM, the first byte should be the size of the header, but the value is wrong in nearly all files and the real size is 13. What comes from 15 on then belongs to the single palette.
- According to the wiki, colour 0 is always black and colour 255 always white.
- Still to find: what the unknown bytes mean

## Sources

- Date: [Wikipedia, Sierra Creative Interpreter](https://en.wikipedia.org/wiki/Sierra_Creative_Interpreter): the first game with 256 colours came out in 1990. The format is at least as old
- [ScummVM wiki, SCI1 palettes](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/SCI1_palettes)
- [ScummVM, `palette16.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/palette16.cpp)
- [ScummVM, `palette32.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/palette32.cpp)
- [ScummVM, `resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/resource/resource.cpp): loose files
- [SCI Companion, `PaletteOperations.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/PaletteOperations.cpp)
