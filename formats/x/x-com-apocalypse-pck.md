---
id: x-com-apocalypse-pck
name: "PCK sprites (X-COM: Apocalypse)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pck", "tab"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Mythos Games"]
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
needs: ["date"]
---

# PCK sprites (X-COM: Apocalypse)

The sprites of X-COM: Apocalypse. As in the older games of the series, the pixels are in a `.pck` file and the places in a `.tab` file, but what is inside is different. There are kinds for sprites, for shadows and for the tiles of the small map, and the file doesn't say which one it is.

## How to recognise it

There is no signature. Places in the `.tab` file have 4 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenApoc](https://github.com/OpenApoc/OpenApoc) | a new engine for the game, loads the sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenApoc, [`pck.cpp`](https://github.com/OpenApoc/OpenApoc/blob/f2c6c5e7e23b0d5d6b43435540fa43216ec1e8b5/framework/apocresources/pck.cpp): the reader
- [UFOpaedia: Image Formats (Apocalypse)](https://www.ufopaedia.org/index.php/Image_Formats_%28Apocalypse%29) (not checked: the site refuses automated readers)

## Samples

- Demo, linked below: `XCOM3/SCENARIO/ANIMATE.PCK`, `FEATURE.PCK`, `GROUND.PCK`, `LEFT.PCK`, `RIGHT.PCK`, `SFEATURE.PCK` and `SGROUND.PCK`, of April 1997
- Full game, linked below: for example `XCOM3/MAPS/01SENATE/MAPUNITS/FEATURE.PCK` (503,212 bytes) and `GROUND.PCK` (163,084 bytes); the other maps have such a folder too

## Original software

- [X-COM: Apocalypse, demo](https://archive.org/details/XcomapocDemo): 1997
- [X-COM: Apocalypse](https://archive.org/details/xcomapocalypse): 1997, image of the CD

None of them was opened for this page.

## Related formats

- [PCK sprites (UFO: Enemy Unknown)](../x/x-com-pck.md): the older format

## Technical specification

The low byte comes first. The `.tab` file has 4 bytes for each sprite. In some files they count in units of 4 bytes. OpenApoc finds out by the last one: if it times 4 still fits into the `.pck` file, the unit is 4 bytes.

All pixel places count in a picture of 640 pixels in a row, so place 1283 is column 3 of row 2.

**Sprite**: a header of 12 bytes with six numbers of 2 bytes: method, a number not known, and the left, right, top and bottom edge. OpenApoc takes right and bottom as width and height.

- method 0: no picture
- method 1: pieces with place (4 bytes), column (1), number of pixels (2), a filler byte, and the pixels. A place of 0xFFFFFFFF ends the sprite
- method 3: rows with number of pieces (1), 2 bytes not known, and row (1). Each piece has the number of pixels to skip (1), the number of pixels (1), and the place of the pixels in the file `xcom.blk` (3). A row header of 0xFF bytes ends the sprite

**Tile of the small map**, 8 by 8 pixels: pieces with place (2 bytes), number of pixels (2) and the pixels. A place of 0xFFFF ends the tile.

**Shadow**: 4 bytes not known, width and height (2 bytes each), then pairs of a count and a pattern. Each pattern stands for 4 pixels, and the count says how often it is repeated. 0xFF in the place of a count ends the shadow.

| Pattern | Pixels in shadow |
|---|---|
| 0 | none |
| 1 | 1st and 3rd |
| 2 | 2nd and 4th |
| 3, 4, 5, 6 | only the 1st, 2nd, 3rd or 4th |

## Open questions and notes

- The layout rests on one reader. The wiki that also describes it refuses automated readers and was not opened. A code search and a repository search on GitHub in December 2026 found no other reader with a different origin.

## Sources

- Date: <https://en.wikipedia.org/wiki/X-COM:_Apocalypse>
- [`pck.cpp`](https://github.com/OpenApoc/OpenApoc/blob/f2c6c5e7e23b0d5d6b43435540fa43216ec1e8b5/framework/apocresources/pck.cpp)
- [UFOpaedia: Image Formats (Apocalypse)](https://www.ufopaedia.org/index.php/Image_Formats_%28Apocalypse%29)
- Date and maker: <https://en.wikipedia.org/wiki/X-COM:_Apocalypse>
