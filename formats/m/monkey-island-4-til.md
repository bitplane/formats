---
id: monkey-island-4-til
name: "Escape from Monkey Island background (TIL)"
also_known_as: ["TIL0"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["til"]
mime_types: []
platforms: ["Windows", "PlayStation 2", "Classic Mac OS"]
developers: ["LucasArts"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Escape from Monkey Island background (TIL)

The backgrounds of Escape from Monkey Island (LucasArts, 2000). A picture of 640 × 480 pixels is cut into tiles of 256 × 256, the usual size for the graphics cards of that time, and a list in front says where each piece goes.

## How to recognise it

In the game's archives (`.lab`, `.m4b`) the whole file is packed with gzip, so it starts `1F 8B`. After unpacking it starts with the letters `TIL0`.

## Versions and variants

The PC version has 32 bits a pixel, the PlayStation 2 version 16 bits. The bit depth is in the file.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `til2bmp` turns a file, also straight from the archive, into BMP |
| [EMI Background Viewer](https://quickandeasysoftware.net/readmes/EMIBackgroundViewer.html) (Windows) | shows and saves the backgrounds of both versions; closed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/bitmap.cpp), function `loadTile`, and [`gfx_opengl.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/gfx_opengl.cpp) for the use of the list
- scummvm-tools: [`til2bmp.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/grim/emi/til2bmp.cpp), an older and simpler reading that puts five tiles in fixed places

## Samples

None recorded yet.

## Original software

Escape from Monkey Island, Windows, Macintosh and PlayStation 2, sold again by [GOG](https://www.gog.com/en/game/escape_from_monkey_island).

## Related formats

- [Sith engine bitmap (BM)](../s/sith-engine-bm.md): the picture format of the earlier LucasArts games. The part with the tiles has the same header

## Technical specification

All numbers are 32 bits, little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TIL0` |
| 4 | 4 | offset of the picture part |
| 8 | 4 | number of corner points |
| 12 | 4 | number of layers |
| 16 | 4 | number of rectangles |
| 20 | 16 | zeros |
| 36 | 16 each | corner points: four floating point numbers, x and y on the screen and x and y in the tile |
| | 8 each | layers: first rectangle and number of rectangles |
| | 12 each | rectangles: number of the tile, first corner point, number of corner points |

**Picture part.** A header of 128 bytes with the number of tiles at offset 16 and the bits a pixel at offset 36, the same places as in [BM files](../s/sith-engine-bm.md). Then for each tile its width, its height and its pixels by rows, not packed.

- **32 bits:** red, green, blue and alpha, one byte each
- **16 bits:** red in the lowest 5 bits, then green, then blue, and alpha in the highest bit

A normal background has five tiles. The first two make the upper part, the last two the lower one, of which only 224 rows are used. The third serves the right edge of both: its left half goes to the upper part, its right half to the lower one.

## Open questions and notes

- `til2bmp` expects at least five tiles and gives up on others. ScummVM follows the list.

## Sources

- <https://wiki.scummvm.org/index.php/Escape_from_Monkey_Island>
- [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/bitmap.cpp)
- [`gfx_opengl.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/grim/gfx_opengl.cpp)
- [`til2bmp.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/grim/emi/til2bmp.cpp)
