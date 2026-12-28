---
id: settlers-2-bob
name: "BOB figures (The Settlers II)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["bob"]
mime_types: []
platforms: ["DOS"]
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
needs: ["date"]
---

# BOB figures (The Settlers II)

The walking people of The Settlers II. A figure is made of two layers: a body, thin or fat, and over it a head with what the person carries. The file has all bodies, all upper pictures, and a list of which go together. Some pixels take the colour of the player.

## How to recognise it

The file starts with the bytes F6 01. After them come F5 01, the start of the first block.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libsiedler2](https://github.com/Return-To-The-Roots/libsiedler2) | the library of a new engine for the game, reads the file |
| [Robigo](https://github.com/WelshProgrammer/RobigoEngine) | another new engine, written in Rust |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- libsiedler2, [`ArchivItem_Bob.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bob.cpp) and [`ArchivItem_Bitmap_Player.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Player.cpp)
- Robigo, [BOB composite sprites](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/bob.md) and [the row packing](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/lst.md), chapter "Type 4"

## Samples

- [The Settlers II, demo](https://archive.org/details/TheSettlersIIVeniVidiVici_1020): `settlers2.zip` has `CARRIER.BOB`, `CARRIER2.BOB` and `JOBS.BOB` in the folder `SETTLER2/DATA/BOBS`

## Original software

- [The Settlers II: Veni, Vidi, Vici, demos](https://archive.org/details/TheSettlersIIVeniVidiVici_1020) (Blue Byte, 1996, DOS)
- [Die Siedler II](https://archive.org/details/die-siedler-ii) (1996, DOS): the German CD
- [The Settlers II: Gold Edition](https://archive.org/details/msdos_The_Settlers_II_Gold_Edition_1997) (1997, DOS)
- [French demo](https://archive.org/details/settlers-fr) (1996, DOS), with `CARRIER.BOB`, `CARRIER2.BOB` and `JOBS.BOB` in `DATA/BOBS`

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first. The file starts with 0x01F6. After that it is made of two kinds of block:

- **pixels**: 0x01F5, size, and so many bytes
- **picture**: 0x01F4, height (1 byte), the place of each row in the pixels, and the y of the fixed point (1 byte)

All pictures are 32 pixels wide, and the x of the fixed point is 16. The order in the file is:

1. pixels of the bodies
2. 96 pictures of bodies: 2 builds (thin, fat) × 6 directions × 8 steps
3. six blocks of pixels for the upper pictures, one for each direction
4. the number of upper pictures, then a picture for each
5. the number of whole figures, then for each the number of its upper picture and a shift in y (with sign, 2 bytes each)

The place of a row is counted from the start of the block of pixels that the picture belongs to. An upper picture belongs to the block of the direction it is used for, which only the list of figures tells.

The bodies are sorted by build, then direction, then step. The figures are sorted by what is carried, then by step, build and direction, with the direction changing fastest: number = thing × 96 + step × 12 + build × 6 + direction.

**A row** is read until it has 32 pixels:

| Byte | Meaning |
|---|---|
| 0 to 63 | so many clear pixels |
| 64 to 127 | (value − 64) pixels follow |
| 128 to 191 | the next byte is one of the 4 shades of the player's colour, for (value − 128) pixels |
| 192 to 255 | the next byte is a colour, for (value − 192) pixels |

The palette is in another file. For the player's colour, the reader puts (byte + 128) into the ordinary picture as a stand-in.

## Open questions and notes

- The two readers were made on their own and agree. The second was worked out from the game's program.
- An earlier version of this page left out the number 0x01F6 at the start.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Settlers_II>
- [`LoadBOB.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/LoadBOB.cpp)
- [`ArchivItem_Bob.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bob.cpp)
- [`ArchivItem_Bitmap_Player.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Player.cpp)
- [BOB composite sprites](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/bob.md)
- [the row packing](https://github.com/WelshProgrammer/RobigoEngine/blob/a6c17d13c4c20cc8e3eb300ba88cfc84e5154d64/docs/formats/lst.md)
- <https://en.wikipedia.org/wiki/The_Settlers_II>: maker
