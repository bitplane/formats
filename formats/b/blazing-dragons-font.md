---
id: blazing-dragons-font
name: "Blazing Dragons font (fntfiles.dat)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat", "chr"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Illusions Gaming Company"]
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

# Blazing Dragons font (fntfiles.dat)

Three fonts of the PlayStation adventure Blazing Dragons (1996) in one file. The letters are tiles of 8 × 8 pixels. A list leads from a character to a tile. Where the lists and tiles are, only the game's program says.

## How to recognise it

There is no signature. The file is called `fntfiles.dat`, inside the game's archive `bigfile.dat`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM, [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dragons/font.cpp)

## Samples

None recorded yet.

## Original software

- [Blazing Dragons, American edition](https://archive.org/details/psx_blazdrgn), Crystal Dynamics, 1996, for the PlayStation

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. For each font there are two parts in the file:

- **the list:** 2 bytes for each entry. The tile for character c is in entry c − (entry 3) + 5. So entry 3 holds the first character, and the tiles start at entry 5
- **the tiles:** 64 bytes each, 8 rows of 8 pixels from the top. A pixel is a byte with a colour number

The places are in the program `dragon.exe`, in a table that starts somewhere else in each language version. It has 28 bytes for each part, the list and then the tiles of each font: a file name (16 bytes), the place in `fntfiles.dat` (4), the size (4), and 4 unknown bytes.

The file `boxfont.chr` has tiles of the same kind for the frame around a text.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Blazing_Dragons_%28video_game%29>
- [`font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dragons/font.cpp)
