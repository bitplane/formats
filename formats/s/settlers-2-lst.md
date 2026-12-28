---
id: settlers-2-lst
name: "The Settlers II LST archive"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["lst"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["Blue Byte Software"]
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
needs: ["date", "documentation"]
---

# The Settlers II LST archive

Archives of the strategy game The Settlers II. They hold pictures, shadows, figures in player colours, palettes, letters and sounds in numbered places. Each kind of picture has its own way of packing clear parts.

## How to recognise it

The file starts with the bytes `20 4E`, the number 20000. The next 4 bytes are the number of places.

## Versions and variants

| Kind | Content |
|---|---|
| 1 | sound |
| 2 | picture with packed clear parts |
| 3 | letters, see [The Settlers II font](../s/settlers-2-font.md) |
| 4 | picture with player colours |
| 5 | palette |
| 7 | shadow |
| 14 | picture that isn't packed |

This table lists only the kinds that this page describes or names. The same kinds of pictures are in other files of the game too.

## What opens it

| Program | What it does |
|---|---|
| [libsiedler2](https://github.com/Return-To-The-Roots/libsiedler2) | the library of Return To The Roots, an open rebuild of the game; reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- libsiedler2: [`LoadLST.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/LoadLST.cpp) (the archive), [`ArchivItem_Bitmap_RLE.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_RLE.cpp) (kind 2), [`ArchivItem_Bitmap_Player.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Player.cpp) (kind 4), [`ArchivItem_Bitmap_Shadow.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Shadow.cpp) (kind 7) and [`ArchivItem_Bitmap_Raw.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Raw.cpp) (kind 14)
- [LST notes](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/lst.md) of RobigoEngine: the archive and all four kinds of pictures, in words

## Samples

- Many in the [demo](https://archive.org/details/settlers-fr), such as `DATA/BOBS/BOAT.LST` and `DATA/CBOB/ROM_BOBS.LST`, dated 4 June 1996
- `BOAT.LST`, `MAP00.LST`, `CREDITS.LST` and others in `SETTLER2/DATA` of [The Gold Edition](https://archive.org/details/msdos_Settlers_II_The_Gold_Edition_1997)

## Original software

- [The Settlers II: The Gold Edition](https://archive.org/details/msdos_Settlers_II_The_Gold_Edition_1997), DOS, 1997, the full game
- [The Settlers II, demo 1.02](https://archive.org/details/settlers-fr), DOS, 1996, in French

## Related formats

- [BOB figures (The Settlers II)](../s/settlers-2-bob.md): the figures of the same game
- [The Settlers II font](../s/settlers-2-font.md): its letters

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `20 4E` |
| 2 | 4 | number of places |

Then each place starts with a 2-byte number: 0 means that it is empty, and nothing follows; 1 means that a 2-byte kind and the content follow.

### Header of kinds 2, 4 and 7

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | horizontal position of the zero point, with sign |
| 2 | 2 | vertical position of the zero point, with sign |
| 4 | 4 | 0 |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | 1 |
| 14 | 4 | size of the packed data |

The packed data starts with a 2-byte number for each row, from the top: the place of the row, counted from the start of the packed data. Pixels run from left to right.

### Rows of kind 2

A row takes turns between pixels and gaps, until its width is reached:

1. a byte with the number of pixels, then the pixels, one palette number each
2. a byte with the number of clear pixels

A byte 0xFF ends the row. One more 0xFF ends the picture.

### Rows of kind 7

The same, but without the bytes for the pixels. Only the counts are there, because all shadow pixels look the same.

### Rows of kind 4

The two highest bits of a byte say what it does, the other six are a count n:

| Bits | Meaning |
|---|---|
| 00 | n clear pixels |
| 01 | n palette numbers follow |
| 10 | n pixels in the player's colour; one byte with the shade (0 to 3) follows |
| 11 | n times the colour of the next byte |

There is no end mark; the row is done when its width is reached. libsiedler2 gives the pixels in player colours the palette numbers 128 to 131 until the real colour is known.

### Kind 14

| Size | Meaning |
|---|---|
| 2 | 1 |
| 4 | number of pixels |
| | the pixels, one palette number each, from the top left |
| 2 | horizontal position of the zero point, with sign |
| 2 | vertical position of the zero point, with sign |
| 2 | width |
| 2 | height |
| 8 | not known; `00 00 02 01 F4 06 70 00` when libsiedler2 writes it |

### Kind 5

A 2-byte number 0x0100, then 256 colours of 3 bytes: red, green, blue, 0 to 255.

## Open questions and notes

- RobigoEngine and libsiedler2 agree on everything that both describe.
- Pictures don't name their palette. The game knows which one belongs to which file.

## Sources

- [`LoadLST.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/LoadLST.cpp)
- [`ArchivItem_Bitmap_RLE.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_RLE.cpp)
- [`ArchivItem_Bitmap_Player.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Player.cpp)
- [`ArchivItem_Bitmap_Shadow.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Shadow.cpp)
- [`ArchivItem_Bitmap_Raw.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Raw.cpp)
- [LST notes](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/lst.md)
