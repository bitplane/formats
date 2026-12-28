---
id: dino-crisis-2-dat
name: "Dino Crisis 2 DAT and DBS graphics"
also_known_as: ["DAT", "DBS", "ITEM.DAT", "MAP.DAT", "FILE.DAT"]
kinds: ["raster", "game graphics, sprite or bitmap font", "texture", "document, catalogue or container"]
extensions: ["dat", "dbs", "tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Capcom"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the Windows version"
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

# Dino Crisis 2 DAT and DBS graphics

The data files of the PC version of the game Dino Crisis 2. Among other things they hold textures and backgrounds in the way the PlayStation keeps them in its graphics memory, plain or packed with LZSS.

## How to recognise it

There is no signature. The first 2,048 bytes are a table with entries of 32 bytes, each with a small number and a length. Unused entries are zero or start with `dummy header`.

## Versions and variants

| Files | Layout |
|---|---|
| `CORE*.DAT`, `DOOR*.DAT`, `E*.DAT`, `ST*.DAT` and others | a table and its parts |
| `.tex` | the same table, with pairs of a plain picture and its palette; an entry that starts with `dumm` ends the list |
| `ST*.DBS` | several of these one after the other, one for each view of the camera |
| `FILE.DAT`, `ITEM.DAT`, `MAP.DAT` | pictures of a fixed size, no table |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures of the `.tex` files |
| [dino-crisis2-pc-recomp](https://github.com/andruxaster/dino-crisis2-pc-recomp) | its script `dc2dat.py` takes the parts out and writes the pictures as PNG files. Most commits of this repository are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`dc2dat.py`](https://github.com/andruxaster/dino-crisis2-pc-recomp/blob/ef8ec9ef45f89ebfff65f7e34979396c4247f555/tools/dc2dat.py): the table, the kinds of parts and the fixed files
- [`dc2lzss.py`](https://github.com/andruxaster/dino-crisis2-pc-recomp/blob/ef8ec9ef45f89ebfff65f7e34979396c4247f555/tools/dc2lzss.py): the packing
- [Game Extractor, `Plugin_TEX_5.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_5.java): the table in the `.tex` files
- [Game Extractor, `Viewer_TEX_5_PXL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_5_PXL.java): their pictures

## Samples

None recorded yet.

## Original software

- [Dino Crisis 2](https://store.steampowered.com/app/4249140) at Steam (Windows, 2026) and at [GOG](https://www.gog.com/en/game/dino_crisis_2)
- [Dino Crisis 2 PC](https://archive.org/details/dino-crisis-2-pc_202506)

None of them was opened for this page. Whether the new editions keep the old files is not known.

## Related formats

- [Dino Crisis 2 PXL picture](../d/dino-crisis-2-pxl.md): the plain pictures of the same game
- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md): another way to keep pictures for the PlayStation's graphics memory

## Technical specification

Numbers have the low byte first. A colour has 2 bytes: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14.

**Table.** Up to 64 entries of 32 bytes. The parts start at offset 2,048, in the order of the entries. Each is filled up to a multiple of 2,048.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind of part |
| 4 | 4 | length |
| 8 | 8 | for pictures and palettes: x, y, width and height in the graphics memory, 2 bytes each |
| 16 | 16 | not known |

| Kind | Holds |
|---|---|
| 1 | picture, plain |
| 2 | palette, plain |
| 6 | picture, packed, in tiles |
| 8 | picture, packed, in rows |
| 0, 3, 4, 5, 7 | other data and sounds |

The graphics memory has 1,024 × 512 cells of 2 bytes, and the width counts cells. A cell holds two pixels of 8 bits or four of 4 bits, the low bits first. The part doesn't say which of the two it is, or which palette belongs to it. The script takes the textures of the rooms (kind 6 in `ST*.DAT`) as 4 bits and the backgrounds in `DBS` files as 8 bits.

In kind 6 the unpacked picture is a series of tiles of 32 × 32 cells, 2,048 bytes each, from left to right and then from top to bottom. In the `.tex` files the plain pictures (kind 1) have the same tiles: 64 × 32 pixels of 8 bits. There the palette with 256 colours is the next part.

**Packing.** This is LZSS. A byte holds eight marks, the lowest bit first. Mark 1: one plain byte follows. Mark 0: two bytes follow. The first and the low 4 bits of the second are the distance; the second byte has its upper bits. The high 4 bits of the second byte plus 2 are the length. The distance is counted back from the end of the output, so 1 is the last byte written. What lies before the start of the output is read as 0. There is no mark for the end.

**Files of a fixed size:**

| File | Size of an entry | Pixels | Palette |
|---|---|---|---|
| `FILE.DAT` | 14,336 | 128 × 96, 8 bits | 256 colours at 12,288 |
| `ITEM.DAT` | 10,240 | 128 × 64, 8 bits | 256 colours at 8,192 |
| `MAP.DAT` | 67,584 | twice 256 × 256, 4 bits, the low half first | 16 colours at 65,536 |

## Open questions and notes

- `DBS` files also hold small masks of 18 × 18 pixels with 16 bits each: 16 × 16 and a border of one pixel.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dino_Crisis_2>
- [Game Extractor, `Plugin_TEX_5.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_5.java)
- [Game Extractor, `Viewer_TEX_5_PXL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_5_PXL.java)
- [`dc2dat.py`](https://github.com/andruxaster/dino-crisis2-pc-recomp/blob/ef8ec9ef45f89ebfff65f7e34979396c4247f555/tools/dc2dat.py)
- [`dc2lzss.py`](https://github.com/andruxaster/dino-crisis2-pc-recomp/blob/ef8ec9ef45f89ebfff65f7e34979396c4247f555/tools/dc2lzss.py)
