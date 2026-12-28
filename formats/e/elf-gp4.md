---
id: elf-gp4
name: "Elf GP4 (GP4, ADA)"
also_known_as: ["GP4"]
kinds: ["raster", "animation"]
extensions: ["gp4", "ada"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Elf"]
first_released: "<=1994"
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

# Elf GP4 (GP4, ADA)

Pictures with 16 colours from the later PC-98 games of the Japanese makers Elf and Silky's. The pixels are stored in columns that are 4 pixels wide. An `.ada` file is such a picture with animation data around it.

## How to recognise it

There is no signature. All four numbers at the start are big-endian: place across and down, then width and height, each less 1. Place and size together stay within 640 x 400. The packed data starts at offset 40.

## Versions and variants

| File | Holds |
|---|---|
| `.gp4` | one picture |
| `.ada` | 4 bytes, a whole GP4 picture, then the frames and the program of an animation |

## What opens it

| Program | What it does |
|---|---|
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns GP4 into PNG |
| [lime-juice](https://github.com/FuzionCD/lime-juice) | turns GP4 into PNG and PNG into GP4 |
| [gp4-viewer](https://github.com/dragonxash/gp4-viewer) | shows GP4 in a browser and writes PNG or MAG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

[ELFGLD](https://www.vector.co.jp/soft/dos/art/se021654.html), a closed program for the PC-98 of 1995, is one more.

## Documentation

- [lime-juice, `gp4-ada.md`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/doc/gp4-ada.md): a full description of both files, copied from the SuperSakura project
- [libai5, `gp4.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gp4.c): the reader behind elf-tools
- [libai5, `anim.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/anim.c): the animation data
- [gp4-viewer, `gp4_to_mag.py`](https://github.com/dragonxash/gp4-viewer/blob/56005befc5455689821250f5f0dbf9a8d3c00e8f/gp4_to_mag.py): a reader made after the one of libai5; its page gives the year of the game

## Samples

None recorded yet.

## Original software

- [Words Worth](https://archive.org/details/words-worth-pc98), elf, 22 July 1993, for the PC-98. Whether it holds pictures of this kind was not checked

## Related formats

- [Pi](../p/pi-image-format.md): an older format for the same computers with a like idea: colours are coded by how recently they followed the colour before
- [Elf GPH](elf-gph.md): from Elf's games for Windows

## Technical specification

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place from the left |
| 2 | 2 | place from the top |
| 4 | 2 | width less 1 |
| 6 | 2 | height less 1 |
| 8 | 32 | 16 colours |
| 40 | | packed pixels |

All numbers are big-endian. In a colour the bits are, from the top: 5 for green, 5 for red, 5 for blue and one that isn't used. The computer uses the upper 4 of each 5.

The width should be a multiple of 4. Some files of one game say 201; their last column is empty, and readers round down.

### Pixels

The data is a stream of bits, read from the top bit of each byte. The picture is filled column by column from the left. A column is 4 pixels wide and goes from top to bottom.

A table has 17 rows of 16 colours. At the start, row n holds n, n + 1, n + 2 and so on, starting again at 0 after 15. Rows 0 to 15 belong to the colour that was coded last. Row 16 is used for the first coded pixel of each column.

Each step starts with one bit:

- **0:** four pixels follow, from left to right. For each, count the 1 bits up to the next 0 bit. That is the place in the table row of the colour coded last. The colour found there is the pixel, and it moves to the front of its row.
- **1:** copy rows of 4 pixels from an earlier place. A distance follows, then a length. Copied pixels don't change the table or the colour coded last.

| Bits | Distance |
|---|---|
| `0` and 4 bits (n) | the column before, 8 - n rows up. If n is above 8, it lies further down |
| `10` and 3 bits (n) | the same column: 16 rows up for 0, 8 for 1, else 8 - n |
| `11`, then n times a 1, a 0, and 4 bits (m) | 2 + n columns back, 8 - m rows up |

| Bits | Length |
|---|---|
| `00`, `01` | 2, 3 |
| `10` and 2 bits | 4 to 7 |
| `110` and 3 bits | 8 to 15 |
| `111` and 6 bits | 16 to 78. If all 6 bits are set, 10 more bits follow, and the length is 79 plus their value |

### ADA

The numbers here are little-endian. The first 2 bytes are the place of the animation data, the next 2 the size of the file less 1. The last byte of the file is 1A hex. The picture follows at offset 4.

The animation data has a byte with the number of sequences and a 2-byte place for each, counted from the start of the animation data. Up to the first sequence there are drawing commands of 33 bytes each. The first byte says what a command does:

| Upper half of the byte | Command |
|---|---|
| 1 | copy a part of the picture |
| 2 | copy it, with a clear colour |
| 3 | swap two parts |
| 4 | set one colour |
| 5 | put a part over a background |
| 6 | fill |
| 8 | set all 16 colours, 2 bytes each |

For copying there follow the left edge (1 byte, times 8), top edge (2), right edge (1, times 8), bottom edge (2) of the source, then the left (1, times 8) and top (2) of the target. Right and bottom are inside the part. The source is counted on a screen of 640 x 400 on which the picture stands at its own place.

A sequence is a small program that ends with the byte FF:

| Byte (decimal) | What it does |
|---|---|
| 0 | wait one step |
| 1 | check whether the animation should stop |
| 2, n | wait n steps |
| 3 | start again |
| 4 | end |
| 5, n and 6 | start and end of a part that is repeated n times |
| 7, n and 8 | the same for a second, inner repeat |
| 20 and up | run a drawing command: the byte less 20 is its number |
| 150, then 2 bytes | load a palette |

The places of the sequences are wrong in many files and point into the sequence before (a remark in libai5).

## Open questions and notes

- SuperSakura's description takes the first byte of a command for a set of flags, with 40 hex for the clear colour, and leaves the sequences open. libai5 reads the byte as a command and the sequences as programs, but it was made for the later Windows games. Both agree on the size of 33 bytes, the edges and the palettes marked with 80 hex.
- Which colour is clear isn't in the file; it is mostly colour 8.

## Sources

- [lime-juice, `gp4-ada.md`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/doc/gp4-ada.md)
- [libai5, `gp4.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gp4.c)
- [libai5, `anim.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/anim.c)
- [gp4-viewer, `gp4_to_mag.py`](https://github.com/dragonxash/gp4-viewer/blob/56005befc5455689821250f5f0dbf9a8d3c00e8f/gp4_to_mag.py)
