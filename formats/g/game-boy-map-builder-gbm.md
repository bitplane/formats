---
id: game-boy-map-builder-gbm
name: "Game Boy Map Builder map (GBM)"
also_known_as: ["GBMB map"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Harry Mulder"]
first_released: "1998"
date_basis: "the maker's version list: first release on 25 April 1998"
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

# Game Boy Map Builder map (GBM)

GBM is the file of the Gameboy Map Builder (GBMB), a freeware Windows program that puts together maps and whole pictures from Game Boy tiles. The file says which tile lies where; the tiles themselves are in a [GBR file](../g/game-boy-tile-designer-gbr.md), which the map names.

## How to recognise it

The file starts with the four letters `GBO1`. Each record after that starts with the six letters `HPJMTL`.

## Versions and variants

The program went from version 0.1 (April 1998) to 1.8 (October 1999). In version 1.8 each place of the map got its own palette.

## What opens it

| Program | What it does |
|---|---|
| [GIMP plug-in for Game Boy tiles and maps](https://github.com/bbbbbr/gimp-tilemap-gb) | opens a map as a picture, with the help of its GBR file, and exports maps |
| [gbtiles](https://github.com/bashaus/gbtiles) | Ruby program, turns GBR and GBM into source code |
| [Gameboy Map Builder](http://www.devrs.com/gb/hmgd/gbmb.html) | the original program, for Windows 95, 98 and NT 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source code of the program](http://www.devrs.com/gb/hmgd/source.html), on the maker's own pages: `ProGboFile.pas` (the records) and `FILES.PAS` (reading and writing), in Delphi
- [lib_gbm.h](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbm.h), [lib_gbm_import.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbm_import.c) and [lib_gbm_ops.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbm_ops.c) of the GIMP plug-in, a separate reader and writer

## Samples

None recorded yet.

## Original software

Gameboy Map Builder. Its maker gives the program away free of charge and offers its source code on the same pages.

## Related formats

- [Game Boy Tile Designer tile set (GBR)](../g/game-boy-tile-designer-gbr.md): the tiles

## Technical specification

Numbers are little-endian, except the cells of the map. After the four letters `GBO1` the file is a row of records. Each starts with 20 bytes:

| Offset | Size | Content |
|---|---|---|
| 0 | 6 | `HPJMTL` |
| 6 | 2 | kind of record; FFFF hex for a deleted one |
| 8 | 2 | number of this object |
| 10 | 2 | number of the object it belongs to |
| 12 | 4 | meant for a check sum, always 0 |
| 16 | 4 | length of the data that follow |

| Kind (hex) | Object | Content |
|---|---|---|
| 01 | 0 | the program that wrote the file: name (128), version (10), information (128) |
| 02 | 1 | the map |
| 03 | 2 | the cells of the map |
| 04 | 3 | the properties that the user has defined: kind (4), size (4), name (32) each |
| 05 | 4 | their values, 2 bytes each: property by property, then row by row |
| 06 | 5 | their usual values for each tile, 2 bytes each |
| 07 | 6 | settings of the program |
| 08 | 7 | colours for marking properties |
| 09 | 8 | settings for export |
| 0A | 9 | properties for export |

**Map (02)**

| Offset | Size | Content |
|---|---|---|
| 0 | 128 | name |
| 128 | 4 | width in tiles |
| 132 | 4 | height in tiles |
| 136 | 4 | number of properties |
| 140 | 256 | name of the GBR file |
| 396 | 4 | number of tiles |
| 400 | 4 | number of colours for properties |

**Cells (03).** Three bytes for each cell, row by row from the top left. Unlike all other numbers, the highest byte comes first. The 24 bits are, counted from the lowest:

| Bits | Content |
|---|---|
| 0-9 | number of the tile |
| 10-13 | palette for the Game Boy Color |
| 16-18 | palette for the Super Game Boy |
| 22 | tile is mirrored left to right |
| 23 | tile is mirrored top to bottom |

A palette value of 0 means the palette that the GBR file gives for the tile. Other values are the number of the palette plus 1.

The program allows maps of up to 1023 x 1023 cells.

## Open questions and notes

- A comment in the maker's source, and the GIMP plug-in, give the tile number only the bits 0 to 8. The code of the program takes 10 bits when it reads the cell, which is needed for its 768 tiles.
- The plug-in found that the record with the cells can be longer than the map needs; the reason is not known.

## Sources

- Date: [Gameboy Map Builder](http://www.devrs.com/gb/hmgd/gbmb.html)
- [Source code of the program](http://www.devrs.com/gb/hmgd/source.html)
- [lib_gbm.h](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbm.h)
- [lib_gbm_import.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbm_import.c)
- [lib_gbm_ops.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbm_ops.c)
