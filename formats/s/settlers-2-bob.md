---
id: settlers-2-bob
name: "BOB figures (The Settlers II)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["bob"]
mime_types: []
platforms: ["DOS"]
developers: []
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
needs: ["date", "developer", "samples", "original software"]
---

# BOB figures (The Settlers II)

The walking people of The Settlers II. A figure is made of two layers: a body, thin or fat, and over it a head with what the person carries. The file has all bodies, all upper pictures, and a list of which go together. Some pixels take the colour of the player.

## How to recognise it

The first number is 0x01F5, low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libsiedler2](https://github.com/Return-To-The-Roots/libsiedler2) | the library of a new engine for the game, reads the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- libsiedler2, [`ArchivItem_Bob.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bob.cpp) and [`ArchivItem_Bitmap_Player.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Player.cpp): the only reader opened

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first. The file is made of two kinds of block:

- **pixels**: 0x01F5, size, and so many bytes
- **picture**: 0x01F4, height (1 byte), the place of each row in the pixels, and the y of the fixed point (1 byte)

All pictures are 32 pixels wide, and the x of the fixed point is 16. The order in the file is:

1. pixels of the bodies
2. 96 pictures of bodies: 2 builds (thin, fat) × 6 directions × 8 steps
3. six blocks of pixels for the upper pictures, one for each direction
4. the number of upper pictures, then a picture for each
5. the number of whole figures, then for each the number of its upper picture and a shift in y (with sign)

The figures are sorted by what is carried, then by step, build and direction, with the direction changing fastest.

**A row** is read until it has 32 pixels:

| Byte | Meaning |
|---|---|
| 0 to 63 | so many clear pixels |
| 64 to 127 | (value − 64) pixels follow |
| 128 to 191 | the next byte is one of the shades of the player's colour, for (value − 128) pixels |
| 192 to 255 | the next byte is a colour, for (value − 192) pixels |

The palette is in another file. For the player's colour, the reader puts (byte + 128) into the ordinary picture as a stand-in.

## Open questions and notes

- This page rests on one reader. No second one was opened.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Settlers_II>
- [`ArchivItem_Bob.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bob.cpp)
- [`ArchivItem_Bitmap_Player.cpp`](https://github.com/Return-To-The-Roots/libsiedler2/blob/62d848dfcfc9d6be715953377b838ac24f995106/src/ArchivItem_Bitmap_Player.cpp)
