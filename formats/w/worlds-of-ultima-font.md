---
id: worlds-of-ultima-font
name: "Worlds of Ultima font"
also_known_as: ["U6.SET"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lzc", "set"]
mime_types: []
platforms: ["DOS"]
developers: ["Origin Systems"]
first_released: "<=1990"
date_basis: "sourced limit: the year of The Savage Empire"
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

# Worlds of Ultima font

A font with letters of different widths from the two Worlds of Ultima games: The Savage Empire (1990) and Martian Dreams. Ultima VI has one as well, `u6.set`, for its scenes with text.

## How to recognise it

There is no signature. After unpacking, the letters start at offset 772 at the earliest.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the games, with code from Nuvie |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`wou_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/fonts/wou_font.cpp) and [`font_manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/fonts/font_manager.cpp)

## Samples

None recorded yet.

## Original software

- [Worlds of Ultima: The Savage Empire](https://archive.org/details/000102-WorldsOfUltimaTheSavageEmpire), Origin Systems, 1990, DOS, disk images
- [Ultima Worlds of Adventure 2: Martian Dreams](https://archive.org/details/000071-UltimaWorldsOfAdventure2MartianDreams), 1991, DOS, disk images

## Related formats

- [Ultima VI graphics](../u/ultima-6-graphics.md): the plain 8 × 8 font of Ultima VI, and the packing

## Technical specification

The data is usually packed with the LZW packing of Ultima VI. In the Worlds of Ultima games it is the first item of a library file. Unpacked:

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 1 | height |
| 0x001 | 1 | not explained |
| 0x002 | 1 | the value of a pixel that belongs to a letter |
| 0x003 | 1 | not explained |
| 0x004 | 256 | width of each character |
| 0x104 | 256 | low byte of the place of each character |
| 0x204 | 256 | high byte of the place |

The place is counted from the start of the unpacked data. A character has width × height bytes, by rows from the top. A pixel is drawn if its byte is the value at offset 2. Everything else is clear.

The system font of the same games is a different one: 128 letters of 8 bytes, as in Ultima VI. It is the fourth item of `system.lzc`.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date: <https://en.wikipedia.org/wiki/Worlds_of_Ultima:_The_Savage_Empire>
- [`wou_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/fonts/wou_font.cpp)
- [`font_manager.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/nuvie/fonts/font_manager.cpp)
