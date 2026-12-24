---
id: blade-runner-graphics
name: "Blade Runner pictures (IMG, SHP)"
also_known_as: ["Blade Runner IMG", "Blade Runner SHP"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["img", "shp"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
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
needs: ["samples"]
---

# Blade Runner pictures (IMG, SHP)

The two still picture formats of Westwood's adventure game Blade Runner (1997), both with 16 bits a pixel. `IMG` files are full pictures such as the splash screen, `SHP` files are sets of small ones such as buttons, mouse pointers and the parts of the user interface. Both lie in the game's `MIX` archives.

## How to recognise it

An `IMG` file starts with three letters that name the packing, `LCW` or `LZO`, and the size of the picture directly after them. A `SHP` file has no mark: it starts with the number of shapes, and the size field of each shape is width × height × 2.

## Versions and variants

`IMG` can be packed in two ways, LCW and LZO. ScummVM reads only LCW and stops at LZO.

The `SHP` files have nothing in common with the [SHP format](../w/westwood-shp.md) of Westwood's older games except the ending.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files; reads `IMG` with LCW packing and all `SHP` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/image.cpp), [`shape.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/shape.cpp) and [`decompress_lcw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/decompress_lcw.cpp)
- One search found no other description of these two. The game's older free engine, [replicant](https://github.com/madmoose/replicant), has no code for them.

## Samples

None recorded yet.

## Original software

Blade Runner (Westwood Studios, Windows, 1997), sold again since by [GOG](https://www.gog.com/en/game/blade_runner).

## Related formats

- [Westwood CPS](../w/westwood-cps.md): the same LCW packing in older games
- [Westwood SHP](../w/westwood-shp.md): older sprites with the same ending

## Technical specification

All numbers are little-endian. A pixel has 16 bits: red in bits 10 to 14, green in 5 to 9, blue in 0 to 4.

**IMG**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `LCW` or `LZO` |
| 3 | 4 | width |
| 7 | 4 | height |
| 11 | to the end | packed pixels, width × height × 2 bytes after unpacking |

LCW is the packing described on the page for [CPS](../w/westwood-cps.md). If the packed data starts with a zero byte, that byte is skipped, and the long copies count back from the current place instead of from the start.

**SHP**

A 32-bit number of shapes, then the shapes one after another:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | size of the pixels in bytes, width × height × 2 |
| 12 | size | pixels, row by row, not packed |

In a shape, bit 15 of a pixel means that it is clear.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Blade_Runner>
- [`image.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/image.cpp)
- [`shape.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/shape.cpp)
- [`decompress_lcw.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/decompress_lcw.cpp)
- [replicant](https://github.com/madmoose/replicant)
