---
id: sierra-sci-picture
name: "Sierra SCI picture"
also_known_as: ["SCI pic resource", "P56"]
kinds: ["vector", "raster", "game graphics, sprite or bitmap font"]
extensions: ["p56"]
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
needs: ["date", "samples"]
---

# Sierra SCI picture

The backgrounds of Sierra's adventure games with the SCI engine. In the older games a picture is a list of drawing commands: lines, fills and brush strokes. Later a painted bitmap was put into the same list, and in the end only bitmaps were left.

One picture draws on three layers at once. The visual layer is what the player sees. The priority layer says what stands in front of a figure. The control layer says where a figure can walk and what happens there.

## How to recognise it

There is no signature. In a game most pictures are packed together in files such as `RESOURCE.000`. A loose picture is `PIC.` and a number in older games and has the ending `.p56` in later ones. Such a file starts with the byte `81`.

The picture itself starts with the number `26` (hexadecimal, 2 bytes) in SCI1.1 and with `0E` in the 32-bit games. An older one starts with a command, a byte from `F0` on.

## Versions and variants

| Variant | What differs |
|---|---|
| SCI0 | only commands, 16 colours, with pairs of colours in a chessboard pattern |
| SCI1 | commands, with bitmaps and a palette of 256 colours among them |
| SCI1.1 | a header, one bitmap, and commands for the other two layers |
| 32-bit engine (SCI2 and later) | a header and any number of bitmaps, each with its own place and priority |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the pictures while a game runs |
| [SCI Companion](https://github.com/Kawa-oneechan/SCICompanion) | views and edits pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM wiki, SCI0 and SCI01 pic resource](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/SCI0-SCI01_pic_resource): the commands as a program in pseudocode, from the FreeSCI project
- ScummVM: [`picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/picture.cpp) up to SCI1.1, [`celobj32.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/celobj32.cpp) for the 32-bit engine
- SCI Companion: [`Pic.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/Pic.cpp) and [`PicCommands.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/PicCommands.cpp)

## Samples

None recorded yet.

## Original software

- [King's Quest IV](https://archive.org/details/kq4_1988), DOS, 1988: `KQ4.RAR` has this engine; `KQ4_AGI.RAR` is the version with the [older engine](../s/sierra-agi-view.md)
- [Leisure Suit Larry III, demo](https://archive.org/details/LeisureSuitLarryIIIPassionatePattiinPursuitofthePulsatingPectorals_1020), DOS, 1989, 16 colours
- [Leisure Suit Larry 5, demo](https://archive.org/details/LeisureSuitLarry5PassionatePattiDoesALittleUndercoverWorkDemo), DOS, 1991, 256 colours
- [Gabriel Knight: Sins of the Fathers, demo](https://archive.org/details/GabrielKnightSinsoftheFathers_1020), DOS, 1993, 256 colours

The pictures are inside the games' `RESOURCE` files.

## Related formats

- [Sierra SCI view](../s/sierra-sci-view.md): the sprites, with the same packing of bitmaps.
- [Sierra SCI palette](../s/sierra-sci-palette.md): the colours.
- [Sierra AGI picture](../s/sierra-agi-picture.md): the backgrounds of the engine before, also made of commands.

## Technical specification

Numbers have the low byte first.

**Loose files.** Byte 0 is `81` (1, the kind "picture", plus 128). In the games before SCI1.1 byte 1 is the number of further bytes to skip, so the picture starts at 2 plus that number. In SCI1.1 byte 3 plus 26 is the start. In the 32-bit engine the start is at 4.

**Commands.** A byte from `F0` on is a command. What follows, up to the next such byte, belongs to it.

| Command | Meaning |
|---|---|
| `F0` | colour, 1 byte. Drawing on the visual layer is on |
| `F1` | visual layer off |
| `F2` | priority, 1 byte, low 4 bits |
| `F3` | priority layer off |
| `F4` | brush strokes, short distances |
| `F5` | lines, medium distances |
| `F6` | lines, absolute places |
| `F7` | lines, short distances |
| `F8` | fills, absolute places |
| `F9` | choice of the brush, 1 byte |
| `FA` | brush strokes, absolute places |
| `FB` | control value, 1 byte, low 4 bits |
| `FC` | control layer off |
| `FD` | brush strokes, medium distances |
| `FE` | extended command, its number in the next byte |
| `FF` | end |

Lines and strokes with distances start with one absolute place.

- Absolute place, 3 bytes: the high 4 bits of the first byte are bits 8 to 11 of x, the low 4 bits are bits 8 to 11 of y. Then come the low bytes of x and y.
- Short distance, 1 byte: bit 7 is the sign of x and bits 4 to 6 its amount, bit 3 the sign of y and bits 0 to 2 its amount.
- Medium distance, 2 bytes: first y, with bit 7 as the sign and 7 bits for the amount, then x as a signed byte.

The visual layer starts out white, the others with 0. The picture is 320 pixels wide, and the wiki puts its top 10 rows below the top of the screen, under the menu bar. A fill spreads over white on the visual layer. If that layer is off, it spreads over 0 on the priority layer, and if that is off too, on the control layer. It doesn't go on diagonally.

**Brush.** The low 3 bits are the size. `10` means a rectangle instead of a circle, `20` a spray pattern. With the spray pattern, a byte comes before each place: shifted right by one bit, it chooses one of 128 starting points in a fixed table of bits. ScummVM has both tables and the shapes of the circles.

**Colours with 16 colours.** The colour is a number in one of four tables with 40 entries. Each entry is a pair of colours, one in each half of the byte, and the pixels take them in turns like a chessboard. The caller chooses a table. All four start with the same content, which is in the wiki and in both programs.

**Extended commands, 16 colours**

| Number | What follows |
|---|---|
| 0 | pairs: number of an entry from 0 to 159, its new value |
| 1 | number of a table, then its 40 bytes |
| 2 | 41 bytes to skip |
| 3, 5 | 1 byte to skip |
| 4, 6 | nothing |
| 7 | bitmap: absolute place, size (2 bytes), then a cel as in a [Sierra SCI view](../s/sierra-sci-view.md). ScummVM starts the pixels at 8 here |
| 8 | 14 bytes for the priority bands |

**Extended commands, 256 colours and Amiga**

| Number | What follows |
|---|---|
| 0 | changes of the palette. ScummVM skips them |
| 1 | bitmap, as number 7 above |
| 2 | palette: 256 bytes, 4 bytes and 256 times 4 bytes, as in the old kind of [Sierra SCI palette](../s/sierra-sci-palette.md). Amiga: 16 colours with 2 bytes each |
| 3 | two numbers with 2 bytes for even priority bands |
| 4 | 14 bytes for the priority bands |

The priority bands cut the screen into stripes. A figure takes its priority from the stripe that its feet are in.

**SCI1.1**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `26` (38) |
| 2 | 1 | number of priorities, 16 |
| 3 | 1 | number of priority bands, 14 |
| 4 | 1 | 1 if there is a bitmap |
| 5 | 1 | 0 |
| 6 | 2 | vanishing point, x |
| 8 | 2 | vanishing point, y |
| 10 | 2 | angle of view |
| 12 | 4 | size of the commands |
| 16 | 4 | offset of the commands |
| 20 | 4 | offset of a bitmap for the priority layer |
| 24 | 4 | offset of a bitmap for the control layer |
| 28 | 4 | offset of the palette |
| 32 | 4 | offset of the cel header |
| 36 | 4 | unknown |
| 40 | 28 | 14 priority bands, 2 bytes each |
| 68 | 1 | low 4 bits: priority of the picture when it is laid over another one |

The cel header and its packing are those of a SCI1.1 view, with offsets from the start of the picture. ScummVM ignores the transparent colour in it and takes 255.

**32-bit engine**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `0E` (14), size of this header |
| 2 | 1 | number of cels |
| 3 | 1 | whether there are packed cels |
| 4 | 2 | size of a cel header, 42 |
| 6 | 4 | offset of the palette |
| 10 | 2 | width of the screen it was made for |
| 12 | 2 | height of that screen |

If the height is 0, the width is a choice instead: 0: 320 × 200, 1: 640 × 480, 2: 640 × 400. The cel headers follow. They are those of a view, and have three more numbers with 2 bytes each: priority at 36, x at 38 and y at 40.

## Open questions and notes

- The wiki writes `FD` for both the medium strokes and the extended commands. The second must be `FE`, as in both programs.
- The wiki says that without the flag `10` the brush is a rectangle, and with it a circle. Both programs have it the other way round.
- Police Quest 1 is a SCI1.1 game with pictures of the older kind, so ScummVM looks at the first number and not at the engine.

## Sources

- Date: [Wikipedia, Sierra Creative Interpreter](https://en.wikipedia.org/wiki/Sierra_Creative_Interpreter): the first game with the engine came out in 1988. The format is at least as old
- [ScummVM wiki, SCI0 and SCI01 pic resource](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/SCI0-SCI01_pic_resource)
- [ScummVM, `picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/picture.cpp)
- [ScummVM, `celobj32.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/celobj32.cpp)
- [ScummVM, `resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/resource/resource.cpp): loose files
- [SCI Companion, `Pic.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/Pic.cpp)
- [SCI Companion, `PicCommands.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/PicCommands.cpp)
