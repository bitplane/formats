---
id: saga2-engine-graphics
name: "SAGA2 engine graphics"
also_known_as: ["SAGA2 sprite set", "HRES resource file"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["hrs"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["The Dreamers Guild"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# SAGA2 engine graphics

The graphics of Dinotopia: Living the Adventure and The Faery Tale Adventure II, both by The Dreamers Guild. A resource file with groups holds sprite sets, pictures for the panels, tiles, colour schemes and palettes, all in 256 colours.

## How to recognise it

A resource file starts with the four letters `HRES`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays The Faery Tale Adventure II |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`hresmgr.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/hresmgr.cpp) for the resource file, [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/sprite.cpp) and [`blitters.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/blitters.cpp) for the sprites and tiles, [`playmode.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/playmode.cpp) for the pictures, [`tile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/tile.cpp) for the tiles

## Samples

None recorded yet.

## Original software

Dinotopia: Living the Adventure and The Faery Tale Adventure II.

## Related formats

- [SAGA engine graphics](../s/saga-engine-graphics.md), by the same studio

## Technical specification

Numbers are little-endian. The four-letter names are read high letter first.

### Resource file

An entry has 12 bytes: a name of four letters, an offset and a size. The first entry, at the start of the file, is `HRES` and points to the table of groups. The 32-bit number right before that table is the offset of the first group. Each group has a table of its own entries.

| Group | Holds |
|---|---|
| `SPRI` | sprite sets |
| `FRML` | frame lists |
| `POSE` | poses |
| `SCHM` | colour schemes |
| `TILE` | tiles, terrain and palettes |
| `IMAG` | pictures |

### Sprite set

A 32-bit count, then a 32-bit offset for each sprite. At each offset:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | x to add to the position, signed |
| 6 | 2 | y to add, signed |
| 8 | | packed pixels |

The pixels are pairs: a byte with the number of clear pixels, a byte with the number of plain ones, and the plain ones, until width × height is reached. Colours go through a scheme of 11 ranges of 8 colours, so one sprite can be drawn in many colourings. A scheme has 44 bytes: 11 range numbers, a colour for speech and a name of 32 bytes.

### Picture

Width, height and a packing flag, 2 bytes each, then the pixels. A packed picture works on rows, with the width rounded up to an even number. A signed byte of 0 or more is followed by that many plain bytes plus one. A negative one repeats the next byte, 1 minus the value times. −128 is skipped.

### Tiles

A tile set has a 32-bit count and records of 28 bytes. A record starts with the offset of the picture in 4 bytes; the byte at 5 is its height. A tile picture is 64 pixels wide. Each row is a clear count, a plain count and the plain pixels, again and again. It ends with the clear count that reaches 64, which is there even if it is 0; no plain count follows it.

### Palette

256 colours of red, green and blue, 3 bytes each. The game's own sums treat 63 as the highest value.

## Open questions and notes

- ScummVM's wiki gives 1995 for Dinotopia. Wikipedia gives 1996.
- One search for a description outside ScummVM found none.

## Sources

- Date: <https://wiki.scummvm.org/index.php/Dinotopia>
- [`hresmgr.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/hresmgr.cpp)
- [`sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/sprite.cpp)
- [`blitters.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/blitters.cpp)
- [`playmode.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/playmode.cpp)
- [`tile.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/saga2/tile.cpp)
