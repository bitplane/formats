---
id: pc-animate-plus
name: "PC Animate Plus"
also_known_as: []
kinds: ["animation"]
extensions: ["ani", "ffx"]
mime_types: []
platforms: ["DOS"]
developers: ["Presidio Software"]
first_released: "1992"
date_basis: "sourced limit: the year of version 2.0 of the program"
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

# PC Animate Plus

Animations from PC Animate Plus, a paint and animation program for DOS with 256 colours and Sound Blaster sound. The program can also take over Autodesk FLI animations.

## How to recognise it

TrID's definitions give these bytes, each from 3 or 4 files:

| Ending | Kind | Bytes |
|---|---|---|
| `.ani` | animation | `AN` at the start, `01 00` at offset 10 |
| `.ffx` | Frame F/X | `46 58 7C 00` at the start (`FX`, a bar, a zero) |

The animated pointers of Windows also end in `.ani`, but begin with `RIFF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PC Animate Plus (DOS) | makes and plays the files |
| [na_eofdec](https://nihav.org/eofdec.html) (Rust) | converts `.ani` files to AVI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WinWorld: PC Animate Plus](https://winworldpc.com/product/pc-animate-plus), a description of the program
- [na_eofdec](https://nihav.org/eofdec.html) 0.1.5: `src/input/decoders/pcanimplus.rs`, source of a reader for `.ani` files

## Samples

None recorded yet.

## Original software

- [WinWorld: PC Animate Plus 2.0](https://winworldpc.com/product/pc-animate-plus)

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the program can load these

## Technical specification

From the source of na_eofdec, for `.ani` files. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `AN` |
| 2 | 1 | not known |
| 3 | 1 | version, 5 or 6 |

**Version 6** goes on with:

| Offset | Size | Meaning |
|---|---|---|
| 4 | 2 | flags, not known |
| 6 | 2 | not known |
| 8 | 2 | number of pictures |
| 10 | 2 | 1 |
| 12 | 2, 2 | width and height |
| 16 | 2 | number of colours: 16, 256 or 32,768 |
| 18 | 4 | not known |
| 22 | 4 | place of a list at the end of the file |
| 26 | | the blocks |

**Version 5** always has 320 × 200 pixels. At offset 4 stand the bits for each pixel (2 bytes), then 6 bytes that aren't known, and the blocks begin at 12.

A block begins with a byte for its kind:

| Kind | Meaning |
|---|---|
| 0 | changes with long distances |
| 1 | the same picture again |
| 2 | palette: number of colours (1 byte, 0 for 256), then red, green and blue from 0 to 255 for each |
| 3 | a whole picture |
| 4, 6, 13, 28 | 2 bytes, not known |
| 5, 14 | one byte, then a text that ends with 0: the name of a file with sound (5) or a remark (14) |
| 7 | 3 bytes, not known |
| 9 | changes, row by row |
| 10 | 4 bytes, not known |
| 12 | end of the film |

Pictures with 16 or 256 colours are kept with one byte for each pixel. Pictures with 32,768 colours have 2 bytes, with 5 bits each for red, green and blue.

**Kind 3.** Width and height (2 bytes each), then runs over the whole picture. After a code of 0 to 127, (code + 1) pixels follow. After a higher code, the next pixel is repeated (257 − code) times. With 32,768 colours, each code has one more byte after it that isn't used.

**Kind 9.** Changes are joined with the old pixels by exclusive or. Each row begins with a number (2 bytes):

- 32,768 or more: this row and the next ones stay as they are, (65,536 − number) rows in all
- 0: the picture is finished; one more byte follows
- any other: the row has that many steps

A step has the number of pixels to leave out (1 byte) and a code (1 byte). After a code of 0 to 127, that many pixels follow. After a higher code, one value follows for (256 − code) pixels. With 16 colours, two pixels share a byte, the left one in the low half; but the value for a run has a byte of its own. After the last row come the bytes `00 00 01`.

**Kind 0** (up to 256 colours). Steps with the place in the picture (4 bytes), the number of pixels (2 bytes), the values, which are joined by exclusive or, and a byte that is 0 if another step follows.

The file doesn't say how fast the film runs, as far as is known. na_eofdec takes 10 pictures in a second.

No layout was found for `.ffx` files.

## Open questions and notes

- Searched the web and GitHub by the name of the program and of its maker.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [WinWorld: PC Animate Plus](https://winworldpc.com/product/pc-animate-plus)
- [na_eofdec](https://nihav.org/eofdec.html) 0.1.5, `pcanimplus.rs`
