---
id: game-boy-tile-designer-gbr
name: "Game Boy Tile Designer tile set (GBR)"
also_known_as: ["GBTD tile set"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gbr"]
mime_types: []
platforms: ["Windows"]
developers: ["Harry Mulder"]
first_released: "1997"
date_basis: "the maker's version list: first beta on 25 May 1997"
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

# Game Boy Tile Designer tile set (GBR)

GBR is the file of the Gameboy Tile Designer (GBTD), a freeware Windows program for drawing the tiles of Game Boy games. A file holds one set of up to 768 tiles, all of the same size, with their palettes and the settings of the program.

## How to recognise it

The file starts with the four letters `GBO0`. A map of the sister program starts with `GBO1`, see [Game Boy Map Builder map (GBM)](../g/game-boy-map-builder-gbm.md).

## Versions and variants

| Size of a tile | Points |
|---|---|
| 8 x 8 | 64 |
| 8 x 16 | 128 |
| 16 x 16 | 256 |
| 32 x 32 | 1024 |

The program went from version 0.1 (May 1997) to 2.2 (August 1999). New kinds of records were added on the way, so older files have fewer of them; the first four letters stayed the same.

## What opens it

| Program | What it does |
|---|---|
| [GIMP plug-in for Game Boy tiles and maps](https://github.com/bbbbbr/gimp-tilemap-gb) | opens and exports GBR and GBM |
| [gbtiles](https://github.com/bashaus/gbtiles) | Ruby program, turns GBR and GBM into source code |
| [Gameboy Tile Designer](http://www.devrs.com/gb/hmgd/gbtd.html) | the original program, for Windows 95, 98 and NT 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source code of the program](http://www.devrs.com/gb/hmgd/source.html), on the maker's own pages: `Gbofile.pas` (the records) and `FILES.PAS` (reading and writing), in Delphi
- [lib_gbr.h](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbr.h), [lib_gbr_import.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbr_import.c) and [lib_gbr_ops.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbr_ops.c) of the GIMP plug-in, a separate reader and writer
- [tile_data.rb](https://github.com/bashaus/gbtiles/blob/9088826e44bdef6344bafab8a468323abd467f64/lib/gbtiles/gbr/tile_set/objects/tile_data.rb) of gbtiles

## Samples

None recorded yet.

## Original software

Gameboy Tile Designer. Its maker gives the program away free of charge and offers its source code on the same pages.

## Related formats

- [Game Boy Map Builder map (GBM)](../g/game-boy-map-builder-gbm.md): maps that use these tiles
- [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md): the tiles as the console itself stores them

## Technical specification

Numbers are little-endian. After the four letters `GBO0` the file is a row of records. Each starts with 8 bytes:

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | kind of record |
| 2 | 2 | number of this object |
| 4 | 4 | length of the data that follow |

When a record gets longer than before, the program marks the old one as deleted (kind 00FF hex) and adds the new one at the end of the file.

| Kind (hex) | Object | Content |
|---|---|---|
| 01 | 0 | the program that wrote the file: name (30), version (10), information (80) |
| 02 | 1 | the tiles |
| 03 | 2 | settings of the program |
| 04 | 3 | settings for export |
| 05 | 4 | settings for import |
| 0D | 5 | palettes |
| 0E | 6 | palette of each tile |

**Tiles (02)**

| Offset | Size | Content |
|---|---|---|
| 0 | 30 | name |
| 30 | 2 | width of a tile |
| 32 | 2 | height of a tile |
| 34 | 2 | number of tiles |
| 36 | 4 | which shade each of the four colour numbers has, one byte each |
| 40 | width x height x number | the points, one byte each, values 0 to 3 |

The points run row by row from the top left; the tiles follow one another. The data can be longer than the tiles need: the plug-in found that it never holds fewer than 1024 points.

**Settings (03).** Among them are the number of the tile object, the grid, the colours in use for the two mouse buttons, three bookmarks (FFFF hex when empty) and the colour mode: 0 Game Boy Pocket, 1 Game Boy, 2 Game Boy Color, 3 Super Game Boy, 4 Game Boy Color with filter.

**Palettes (0D)**

| Size | Content |
|---|---|
| 2 | number of the object |
| 2 | number of Game Boy Color palettes, 8 |
| 128 | 8 palettes of 4 colours; each colour is red, green, blue and an empty byte |
| 2 | number of Super Game Boy palettes, 4 |
| 128 | room for 8 palettes in the same form; only the first 4 count |

**Palette of each tile (0E).** The number of the object (2 bytes), the number of tiles (2), then one palette number of 4 bytes for each tile; after that the number of tiles again (2) and the same list for the Super Game Boy.

## Open questions and notes

- gbtiles steps from row to row by the height of a tile instead of its width. This makes no difference for square tiles.
- gbtiles reads the lists of palettes as if each entry had one byte. The maker's program and the GIMP plug-in use the sizes given above.

## Sources

- Date: [Gameboy Tile Designer](http://www.devrs.com/gb/hmgd/gbtd.html)
- [Source code of the program](http://www.devrs.com/gb/hmgd/source.html)
- [lib_gbr.h](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbr.h)
- [lib_gbr_import.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbr_import.c)
- [lib_gbr_ops.c](https://github.com/bbbbbr/gimp-tilemap-gb/blob/23a91da48dc862d6f2c796d098dd6be859da8887/src/lib_gbr_ops.c)
- [tile_data.rb](https://github.com/bashaus/gbtiles/blob/9088826e44bdef6344bafab8a468323abd467f64/lib/gbtiles/gbr/tile_set/objects/tile_data.rb)
