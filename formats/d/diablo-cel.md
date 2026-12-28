---
id: diablo-cel
name: "Diablo CEL graphics"
also_known_as: ["CEL"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["cel"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Blizzard North"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# Diablo CEL graphics

Pictures from the first Diablo: panels, items, townspeople and the tiles of the dungeon. A file has one or more frames. It says nothing about their width, and the palette is a separate file.

## How to recognise it

There is no signature. The first number is the number of frames, n. The number at offset 4 + 4 × n is the length of the file. A compiled file starts with a list of offsets instead.

## Versions and variants

| Form | Use |
|---|---|
| normal | frames packed in runs |
| compiled | several normal files in one, for example the cows |
| level | hundreds of tiles with 32 × 32 pixels, some of them in special forms |

## What opens it

| Program | What it does |
|---|---|
| [DevilutionX](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/cel_to_clx.cpp) | a free version of the game that reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [d1-file-formats, `CEL.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/CEL.md): the format, with the level tiles
- [d1-file-formats, `PAL.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/PAL.md): the palette
- [DevilutionX, `cel_to_clx.cpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/cel_to_clx.cpp): the reader for normal and compiled files

## Samples

None recorded yet.

## Original software

- [Diablo](https://archive.org/details/Diablo_Windows_95_CD-ROM_Blizzard_Entertainment_1996), the CD-ROM of December 1996, for Windows
- [Diablo, pre-release demo](https://archive.org/details/diablo-pre-release-demo), August 1996, for Windows
- [Diablo, demo](https://archive.org/details/Diablo_1020), 1996, for Windows
- [Diablo](https://archive.org/details/Blizzard_Diablo_Win95NT_Mac_2000_Eng), an edition of 2000, for Windows and Classic Mac OS

The files of the game stand inside its archive `DIABDAT.MPQ`.

## Related formats

[Diablo CL2 graphics](../d/diablo-cl2.md) is the later format of the same game with better packing.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of frames, n |
| 4 | 4 × n | offset of each frame |
| 4 + 4 × n | 4 | length of the file, which is also the end of the last frame |

**A compiled file** starts with an offset of 4 bytes for each part. The first offset divided by 4 gives the number of parts. Each part is a normal file, and its offsets count from its own start.

**A frame** may start with five numbers of 2 bytes. They are offsets from the start of the frame to the rows 0, 32, 64, 96 and 128. The first one is always 10. A frame without this table starts at once with pixels.

**Pixels.** The bottom row comes first. Each row goes from left to right. A control byte starts each run:

| Control byte | Meaning |
|---|---|
| 0x00 to 0x7F | that many palette numbers follow, one byte each |
| 0x80 to 0xFF | 256 minus the byte gives the number of transparent pixels |

A run never goes on into the next row. A row with 128 or more pixels of one sort needs several runs, and the first ones have the control byte 0x7F or 0x80.

**Width.** It isn't in the file. DevilutionX has the widths in its own code. A program can also find it: two runs of the same sort, the first of them not 0x7F or 0x80, only meet at the end of a row. Or it counts the pixels between two offsets of the table and divides by 32.

**Level tiles.** They have no control bytes in the special forms. The length of the frame and the map files tell which form it is.

| Length | Form |
|---|---|
| 0x400 | all 32 × 32 pixels |
| 0x220 | a triangle that points to the left or right side: the lower half has rows of 2, 4, 6 … 32 pixels, the upper half rows of 30, 28 … 2 pixels and one empty row |
| 0x320 | the same lower half, and an upper half with all pixels |
| other | packed in runs as above |

In the triangles the rows whose number of pixels isn't a multiple of 4 have two more zero bytes, before or after them. So each row starts or ends at a multiple of 4 bytes.

**Palette.** The `.pal` file has 256 colours with 3 bytes: red, green, blue.

## Open questions and notes

- In the triangles `CEL.md` ties zero bytes in front of a row to transparent pixels on the left. For the upper half its labels say the opposite. This wasn't checked with a file.

## Sources

- Date: [Wikipedia, Diablo](https://en.wikipedia.org/wiki/Diablo_(video_game)): the game came out in January 1997. The format is at least as old
- [d1-file-formats, `CEL.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/CEL.md)
- [d1-file-formats, `PAL.md`](https://github.com/savagesteel/d1-file-formats/blob/e559ddea32cd8a887ccbf0b9cfda5494ce443604/PC-Mac/PAL.md)
- [DevilutionX, `cel_to_clx.cpp`](https://github.com/diasurgical/devilutionX/blob/9c2c9388771be059df9e2ffd4c8fae636cd26199/Source/utils/cel_to_clx.cpp)
