---
id: sierra-sci-view
name: "Sierra SCI view"
also_known_as: ["SCI view resource", "V56"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["v56"]
mime_types: []
platforms: ["DOS", "Windows", "Amiga", "Atari ST", "Classic Mac OS"]
developers: ["Sierra On-Line"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the first game with the engine"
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

# Sierra SCI view

The sprites of the adventure games that Sierra On-Line made with its second engine, the Sierra Creative Interpreter (SCI). A view holds one or more loops, and each loop holds one or more pictures, which Sierra calls cels. The first game with the engine was King's Quest IV in 1988. The layout changed twice, and the cels went from 16 to 256 colours.

## How to recognise it

There is no signature. In a game most views are packed together in files such as `RESOURCE.000`, with a list in `RESOURCE.MAP`. A single view can also lie next to them, as `VIEW.` and a number in older games and with the ending `.v56` in later ones. Such a file starts with the byte `80`.

## Versions and variants

| Variant | What differs |
|---|---|
| 16 colours (SCI0, and some SCI1 games) | runs of one byte each: count and colour |
| Amiga, 32 or 64 colours | runs of one byte, with other bits for count and colour |
| 256 colours (SCI1) | copied bytes, repeated bytes and gaps |
| SCI1.1 | new headers. Control bytes and colours lie in two separate places |
| 32-bit engine (SCI2 and later) | as SCI1.1, with fields for higher resolutions and tables of rows |
| Macintosh, SCI1.1 and later | the high byte comes first, and SCI1.1 cels are packed row by row |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the views while a game runs |
| [SCI Companion](https://github.com/Kawa-oneechan/SCICompanion) | views and edits views |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM wiki, SCI0 view resource](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/SCI0_view_resource): the oldest kind, from the FreeSCI project
- ScummVM: [`view.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/view.cpp) for all kinds up to SCI1.1, [`celobj32.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/celobj32.cpp) for the 32-bit engine
- SCI Companion: [`View.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/View.cpp) and [`View.h`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/View.h)

## Samples

- `3759.V56` and `4101.V56` in `gkdemo.zip` of the [Gabriel Knight demo](https://archive.org/details/GabrielKnightSinsoftheFathers_1020)

## Original software

- [King's Quest IV](https://archive.org/details/kq4_1988), DOS, 1988: `KQ4.RAR` has this engine; `KQ4_AGI.RAR` is the version with the [older engine](../s/sierra-agi-view.md)
- [Leisure Suit Larry III, demo](https://archive.org/details/LeisureSuitLarryIIIPassionatePattiinPursuitofthePulsatingPectorals_1020), DOS, 1989, 16 colours
- [Leisure Suit Larry 5, demo](https://archive.org/details/LeisureSuitLarry5PassionatePattiDoesALittleUndercoverWorkDemo), DOS, 1991, 256 colours
- [Gabriel Knight: Sins of the Fathers, demo](https://archive.org/details/GabrielKnightSinsoftheFathers_1020), DOS, 1993, 256 colours

Most views are inside the games' `RESOURCE` files.

## Related formats

- [Sierra SCI picture](../s/sierra-sci-picture.md), [Sierra SCI cursor](../s/sierra-sci-cursor.md), [Sierra SCI palette](../s/sierra-sci-palette.md) and [Sierra SCI font](../s/sci-font.md): the other picture resources of the engine.
- [Sierra AGI view](../s/sierra-agi-view.md): the sprites of the engine before.
- [Robot animation (Sierra SCI32)](../s/sierra-robot.md): animations with sound in the 32-bit games.

## Technical specification

Numbers have the low byte first, except in the later Macintosh versions. Offsets count from the start of the view, which is after the extra header of a loose file.

**Loose files.** Byte 0 is `80` (0, the kind "view", plus 128). In the games before SCI1.1 byte 1 is the number of further bytes to skip, so the view starts at 2 plus that number. From SCI1.1 on byte 3 plus 26 is the start.

**SCI0 and SCI1**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of loops |
| 1 | 1 | flags. `80`: 256 colours. `40`: see the notes |
| 2 | 2 | mirror bits. If bit n is set, loop n is drawn mirrored |
| 4 | 2 | version, not used |
| 6 | 2 | offset of a palette, or 0 |
| 8 | 2 for each loop | offset of the loop |

A mirrored loop has the same offset as the loop that it mirrors. In the games with 256 colours the palette is a [Sierra SCI palette](../s/sierra-sci-palette.md). In the SCI1 games with 16 colours the offset leads to 8 tables of 16 bytes that swap colours. ScummVM takes the value `100` (hexadecimal) as none.

A loop has the number of cels (2 bytes), 2 unknown bytes and the offset of each cel (2 bytes each). A cel:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 1 | shift to the right, signed |
| 5 | 1 | shift down |
| 6 | 1 | transparent colour |
| 7 | | packed pixels with 16 colours. With more colours there is one unknown byte here, and the pixels start at 8 |

The cel stands on its place: it is centred on the x position plus the shift, and its lower edge is at the y position plus the shift.

The pixels go from left to right and from the top down. A run can go on in the next row.

- 16 colours: the high 4 bits of a byte are the count, the low 4 bits the colour.
- Amiga, 32 colours: the low 3 bits are the count, the high 5 bits the colour. With a count of 0, the high 5 bits are a number of transparent pixels.
- Amiga, 64 colours: the high 2 bits are the count, the low 6 bits the colour. With a count of 0, the low 6 bits are a number of transparent pixels.
- 256 colours: the high 2 bits of a control byte say what to do, and the low 6 bits are a number n.

| High 2 bits | Meaning |
|---|---|
| 00 | copy the next n bytes |
| 01 | copy the next n + 64 bytes |
| 10 | repeat the next byte n times |
| 11 | n transparent pixels |

**SCI1.1 and the 32-bit engine**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of this header, without these two bytes |
| 2 | 1 | number of loops |
| 3 | 1 | 1: the view must not be scaled |
| 4 | 1 | 1 |
| 5 | 1 | 32-bit engine, made for: 0: 320 × 200, 1: 640 × 480, 2: 640 × 400 |
| 6 | 2 | number of cels with pixels |
| 8 | 4 | offset of the palette, or 0 |
| 12 | 1 | size of a loop header, 16 or more |
| 13 | 1 | size of a cel header, 32 or more |
| 14 | 2 | 32-bit engine: width of the screen it was made for, or 0 |
| 16 | 2 | 32-bit engine: height of that screen, or 0 |

The loop headers follow this header. In a loop header, byte 0 is the number of the loop that this one repeats, or 255. Byte 1 says whether it is mirrored, byte 2 is the number of cels, and the 4 bytes at 12 are the offset of the first cel header. The cel headers of a loop lie one after another:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | shift to the right, signed |
| 6 | 2 | shift down, signed |
| 8 | 1 | transparent colour |
| 9 | 1 | packing. 32-bit engine: 0: none, `8A`: packed |
| 10 | 2 | flags of the 32-bit engine |
| 12 | 4 | size of all data |
| 16 | 4 | size of the control bytes |
| 20 | 4 | offset of a palette |
| 24 | 4 | offset of the control bytes, or of the plain pixels |
| 28 | 4 | offset of the colours. 0 if the pixels aren't packed |
| 32 | 4 | 32-bit engine: offset of the table of rows |

The packing has the same control bytes as SCI1 with 256 colours. The bytes to copy or to repeat come from the place at 28.

The table of rows has two lists with 4 bytes for each row: first where the control bytes of the row start, counted from the place at 24, then where its colours start, counted from the place at 28.

In views of the 32-bit engine a cel can also have a list of link points: offset at 36, number at 40. Each has 6 bytes: x, y and a number.

**Macintosh, SCI1.1.** For each row there are pairs: a number of transparent pixels, then a number of pixels to copy. They have 1 byte each in King's Quest VI, Freddy Pharkas and Slater & Charlie Go Camping, and 2 bytes in other games. The colours 0 and 255 are swapped.

## Open questions and notes

- For ScummVM the flag `40` in byte 1 means that the cels are not packed in runs. SCI Companion names it "is compressed" and does nothing with it.
- ScummVM draws every SCI1.1 loop that repeats another one mirrored. SCI Companion and ScummVM's part for the 32-bit engine look at byte 1.
- The wiki takes the first 2 bytes together as the number of loops.
- SCI Companion writes a byte 0 before the packed pixels with 16 colours, because Sierra's files have one there.
- SCI Companion doesn't write the code 01, because a program of Sierra's fails with it.
- The packing of the resource files themselves isn't described here.

## Sources

- Date: [Wikipedia, Sierra Creative Interpreter](https://en.wikipedia.org/wiki/Sierra_Creative_Interpreter): the first game with the engine came out in 1988. The format is at least as old
- [ScummVM wiki, SCI0 view resource](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/SCI0_view_resource)
- [ScummVM, `view.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/view.cpp)
- [ScummVM, `celobj32.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/celobj32.cpp)
- [ScummVM, `resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/resource/resource.cpp): loose files
- [SCI Companion, `View.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/View.cpp)
- [SCI Companion, `View.h`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/View.h)
