---
id: harvester-bitmap
name: "Harvester bitmap"
also_known_as: ["BM", "ABM"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["bm", "abm"]
mime_types: []
platforms: ["DOS", "Windows"]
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

# Harvester bitmap

Pictures and animations from the adventure game Harvester. `.bm` files hold one picture and `.abm` files a series of them. The colours are in a separate file.

## How to recognise it

There is no signature. A `.bm` file is 12 bytes longer than its width times its height, which are its first two numbers.

## Versions and variants

| Extension | Holds |
|---|---|
| `.bm` | one picture, not compressed |
| `.abm` | a series of pictures, each compressed or not |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) (open source) | shows them while it runs the game; support is marked as being tested |
| [HarvesterHarvester](https://github.com/icepanorama/harvesterharvester) (open source) | takes the files out of the game's `.dat` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None from the maker found. The author of ScummVM's code wrote down what he found, and the code itself can be read:

- [Alex Bevilacqua: Reverse Engineering Harvester, part 3](https://alexbevi.com/blog/2026/03/23/reverse-engineering-harvester-with-ghidra-and-codex-part-3-file-formats/): layouts of `.bm`, `.abm` and `.pal`, checked against the game's program and files
- [ScummVM: `bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/bitmap.cpp)

## Samples

None recorded yet.

## Original software

- [Harvester, USA](https://archive.org/details/harvester-us-1996-dos-1.0): 1996, for DOS, images of the three discs

The files are not visible in the file lists.

## Related formats

Other games also have `.bm` pictures, in formats of their own: [Dark Forces BM](../d/dark-forces-bm.md) and [Sith engine BM](../s/sith-engine-bm.md).

## Technical specification

All numbers are little-endian. Pixels are one byte each, a number in the palette. They run from left to right and from top to bottom. When the game draws a picture over another, 0 is transparent.

### One picture, `.bm`

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | not used by the game or by ScummVM, meaning not known; zero in a file its author looked at |
| 12 | | pixels |

### Series, `.abm`

The file starts with the number of pictures (4 bytes) and a size (4 bytes) from which the game works out how much memory it needs to unpack a picture. Each picture then has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | horizontal place, may be negative |
| 4 | 4 | vertical place, may be negative |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 1 | not 0 if compressed |
| 17 | 4 | length of the data |
| 21 | 4 | not used by ScummVM, meaning not known |
| 25 | | data |

In compressed data a byte below 128 means: copy that many bytes. From 128 up, take the lowest 7 bits as a count and repeat the next byte that often. Runs may go on from one row into the next.

### Palette, `.pal`

768 bytes: red, green and blue for each of 256 colours. Only the top 6 bits of each byte count. Colour 0 is always shown as black.

## Open questions and notes

- The article leaves out the 4 bytes at 21 and puts the data at 21. ScummVM's code, by the same author, skips them, and is followed here.

## Sources

- Date: [Wikipedia: Harvester](https://en.wikipedia.org/wiki/Harvester_(video_game)) (year of the game, maker, systems)
- [Alex Bevilacqua: Reverse Engineering Harvester, part 3](https://alexbevi.com/blog/2026/03/23/reverse-engineering-harvester-with-ghidra-and-codex-part-3-file-formats/)
- [HarvesterHarvester](https://github.com/icepanorama/harvesterharvester)
- [ScummVM: `bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/bitmap.cpp), [`art.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/art.cpp), [`palette_utils.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/harvester/palette_utils.h)
