---
id: harvester-cft
name: "Harvester font (CFT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cft"]
mime_types: []
platforms: ["DOS"]
developers: ["DigiFX Interactive"]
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
needs: ["date", "samples"]
---

# Harvester font (CFT)

The fonts of the horror adventure Harvester (1996). All letters stand side by side in one wide picture. Two tables say where each begins and how wide it is.

## How to recognise it

There is no signature. The file starts with a name, filled up to 64 bytes. The size is at least 1108 + width × height of the picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`cft_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/cft_font.cpp) and [`text.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/text.cpp)

## Samples

None recorded yet.

## Original software

- [Harvester, USA](https://archive.org/details/harvester-us-1996-dos-1.0): 1996, for DOS, images of the three discs

The files are not visible in the file lists.

## Related formats

- [Harvester bitmap](../h/harvester-bitmap.md): the pictures of the same game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 64 | name |
| 0x040 | 2 | height of the font |
| 0x042 | 256 × 2 | left edge of each character in the picture |
| 0x242 | 256 × 2 | width of each character, 0 if there is none |
| 0x442 | 2 | width of the space |
| 0x444 | 4 | not explained |
| 0x448 | 4 | width of the picture |
| 0x44C | 4 | height of the picture |
| 0x450 | 4 | not explained |
| 0x454 | | pixels |

A pixel is a byte with a colour number, by rows from the top. 0 is clear. The last row of the picture is not drawn.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- ScummVM treats the underscore as a space.

## Sources

- Date: <https://en.wikipedia.org/wiki/Harvester_%28video_game%29>
- [`cft_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/cft_font.cpp)
- [`text.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/text.cpp)
