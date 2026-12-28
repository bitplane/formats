---
id: sierra-sci-cursor
name: "Sierra SCI cursor"
also_known_as: ["SCI cursor resource"]
kinds: ["icon or cursor"]
extensions: ["cur"]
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

# Sierra SCI cursor

The mouse pointer in Sierra's older adventure games with the SCI engine. It has 16 × 16 pixels in black, white and later grey. Later games take their pointers from a [Sierra SCI view](../s/sierra-sci-view.md) instead.

## How to recognise it

There is no signature. The resource always has 68 bytes. A loose file is `CURSOR.` and a number in older games, and has the ending `.cur` in later ones. It starts with the byte `88`.

## Versions and variants

SCI0 and SCI1 differ in the hot spot and in one colour.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows the pointers while a game runs |
| [SCI Companion](https://github.com/Kawa-oneechan/SCICompanion) | views and edits them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM wiki, Cursor resource](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/Cursor_resource)
- ScummVM: [`cursor.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/cursor.cpp)
- SCI Companion: [`Cursor.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/Cursor.cpp)

## Samples

None recorded yet.

## Original software

- [King's Quest IV](https://archive.org/details/kq4_1988), DOS, 1988: `KQ4.RAR` has this engine; `KQ4_AGI.RAR` is the version with the [older engine](../s/sierra-agi-view.md)
- [Leisure Suit Larry III, demo](https://archive.org/details/LeisureSuitLarryIIIPassionatePattiinPursuitofthePulsatingPectorals_1020), DOS, 1989, 16 colours

The pointers are inside the games' `RESOURCE` files.

## Related formats

- [Sierra SCI view](../s/sierra-sci-view.md), [Sierra SCI picture](../s/sierra-sci-picture.md) and [Sierra SCI font](../s/sci-font.md): other resources of the engine.
- [ICO](../i/ico.md): the `.cur` files of Windows are something else.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | hot spot, x |
| 2 | 2 | hot spot, y |
| 4 | 32 | mask A, 16 rows with 2 bytes each |
| 36 | 32 | mask B, 16 rows with 2 bytes each |

The top row comes first. The highest bit of the 2 bytes is the leftmost pixel.

| A | B | SCI0 | SCI1 |
|---|---|---|---|
| 0 | 0 | black | black |
| 0 | 1 | white | white |
| 1 | 0 | transparent | transparent |
| 1 | 1 | white | light grey (colour 7) |

In SCI0 the first 4 bytes are no coordinates. They only choose between the middle (8, 8) and the corner (0, 0).

**Loose files** have the byte `88` (8, the kind "cursor", plus 128) and a byte with the number of further bytes to skip before the 68 bytes.

## Open questions and notes

- The table of colours is the one of ScummVM and SCI Companion. The wiki has others. For SCI0 it says: A 0 is transparent, A 1 is black or white. For SCI1: 00 transparent, 01 white, 10 black, 11 light grey.
- For the hot spot in SCI0, the wiki and ScummVM look at byte 3. SCI Companion looks at byte 2 and writes `FF` there.

## Sources

- Date: [Wikipedia, Sierra Creative Interpreter](https://en.wikipedia.org/wiki/Sierra_Creative_Interpreter): the first game with the engine came out in 1988. The format is at least as old
- [ScummVM wiki, Cursor resource](https://wiki.scummvm.org/index.php?title=SCI/Specifications/Graphics/Cursor_resource)
- [ScummVM, `cursor.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/graphics/cursor.cpp)
- [ScummVM, `resource.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sci/resource/resource.cpp): loose files
- [SCI Companion, `Cursor.cpp`](https://github.com/Kawa-oneechan/SCICompanion/blob/b367bf7a25074646d30f8bdff9a06a6f5c0c196b/SCICompanionLib/Src/Resources/Cursor.cpp)
