---
id: ultima-2-graphics
name: "Ultima II graphics"
also_known_as: ["Ultima II PIC", "Ultima II Upgrade EGA"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["ega", "idx"]
mime_types: []
platforms: ["DOS"]
developers: ["Sierra On-Line"]
first_released: ""
date_basis: "no source"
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

# Ultima II graphics

The pictures and map tiles of Ultima II for the PC, and those of the "Ultima II Upgrade", which fans made for it. The original has four colours, the upgrade sixteen.

## How to recognise it

None of the files has a signature. The original pictures have names without an ending: `PICOUT`, `PICTWN`, `PICCAS`, `PICDNG`, `PICSPA`, `PICMIN` and `PICDRA`. The upgrade keeps its files in folders such as `egatheme.10`, with the ending `.ega`, and tiles in `EGATILES`.

## Versions and variants

| Where | Pixels |
|---|---|
| original pictures | 2 bits, laid out like the memory of a CGA card |
| original tiles, inside `ULTIMAII.EXE` | 2 bits, row by row |
| upgrade pictures (`.ega`) | one byte, values 0–15 |
| upgrade tiles (`EGATILES`) | 4 bits |

Versions for other computers were not looked into.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | shows both kinds while the game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found apart from ScummVM's source: [`pic_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima2/gfx/pic_decoder.cpp), [`ega_picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima2/gfx/ega_picture.cpp) and [`tiles.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima2/data/tiles.cpp).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ultima I graphics](../u/ultima-1-graphics.md) and [Ultima III graphics](../u/ultima-3-graphics.md): the games before and after

## Technical specification

**Original pictures:** 320 × 200, 2 bits a pixel, high bits first, 80 bytes a row. The even rows start at 0, the odd rows at `2000` (hexadecimal). There is no header.

**Original tiles:** 64 records of 66 bytes in `ULTIMAII.EXE`, from `7C40` (hexadecimal) on. Each has 2 bytes in front, the length of a row in bytes (4) and the number of rows (16), then 16 rows of 4 bytes.

**Pictures of the upgrade:** 320 × 200, one byte for each pixel. Next to some lies a file `.idx` of 200 bytes, with the number of the map tile, times 4, for each field of a 20 × 10 grid.

**Tiles of the upgrade:** 65 tiles of 128 bytes, 16 × 16 pixels, 4 bits each, high half first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- The game came out for the Apple II in 1982: <https://en.wikipedia.org/wiki/Ultima_II:_The_Revenge_of_the_Enchantress>. The page doesn't date the version for the PC
- [`pic_decoder.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima2/gfx/pic_decoder.cpp)
- [`ega_picture.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima2/gfx/ega_picture.cpp)
- [`tiles.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/ultima/ultima2/data/tiles.cpp)
