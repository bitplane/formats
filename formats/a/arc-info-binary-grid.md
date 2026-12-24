---
id: arc-info-binary-grid
name: "Arc/Info Binary Grid"
also_known_as: ["Esri grid", "ARC/INFO GRID"]
kinds: ["scientific or geospatial"]
extensions: ["adf"]
mime_types: []
platforms: []
developers: ["Esri"]
first_released: "~1991"
date_basis: "estimate, with a sourced limit of >=1982"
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

# Arc/Info Binary Grid

The working format of Esri's ARC/INFO mapping program for grids of numbers, such as heights. A grid is a folder with several files, not one file.

## How to recognise it

The folder holds files with fixed names, among them `hdr.adf` and `w001001.adf`. `hdr.adf` starts with `GRID1.2` and a zero byte.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| GRID1.2 | not found | The only version GDAL's author saw, from ArcView 3; the file names match ARC/INFO 7 | [GDAL's description](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/arcinfo_grid_format.rst) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: read only; built by reverse engineering, layout written up beside it |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: Arc/Info Binary Grid Format](https://gdal.org/drivers/raster/arcinfo_grid_format.html), by Frank Warmerdam
- [Wikipedia: Esri grid](https://en.wikipedia.org/wiki/Esri_grid)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Arc/Info ASCII Grid](../a/arc-info-ascii-grid.md): the text form for exchange

## Technical specification

From Frank Warmerdam's description, which he worked out from files. Numbers are big-endian.

| File | Content |
|---|---|
| `hdr.adf` | header: kind of number, size of cells, size and number of tiles |
| `dblbnd.adf` | position of the used part: four 8-byte decimal numbers |
| `sta.adf` | smallest, largest and mean value and the standard deviation |
| `vat.adf` | link to a table with names or other facts for each value |
| `w001001.adf` | the values, in tiles |
| `w001001x.adf` | where each tile starts and how long it is, counted in units of 2 bytes |

Values are 4-byte whole or decimal numbers.

In `hdr.adf` the kind of number is at 16 (1 whole, 2 decimal), 0 at offset 20 means packed, the size of a cell is at 256 and 264 (8-byte decimals), the tiles per row at 288, the tiles per column at 292, the width of a tile at 296 (normally 256) and its height at 304 (usually 4). The number of columns and rows really used follows from `dblbnd.adf`: its width and height divided by the size of a cell, counted from the top left.

`w001001x.adf` has a header of 100 bytes, then 8 bytes for each tile: place and size. `w001001.adf` also has a header of 100 bytes. A tile starts with its size, 2 bytes, again in units of 2 bytes and without these two. Decimal numbers and whole numbers that aren't packed follow directly. In a packed grid the tile goes on with a kind (1 byte), the length of the smallest value (1 byte) and the smallest value, which has a sign whatever its length. It is added to every value of the tile.

| Kind (hexadecimal) | Data |
| --- | --- |
| 00 | none: all have the smallest value |
| 01, 04, 08, 10, 20 | plain values of 1, 4, 8, 16 or 32 bits, highest first |
| CF, D7 | runs: a byte n below 128 is followed by n plain values, of 2 bytes in CF and 1 byte in D7; above 127 it means 256 − n cells without a value |
| DF | the same, but no values follow: n cells have the smallest value |
| E0, F0, F8, FC | runs: a count byte, then the value to repeat, of 4 bytes in E0, 2 in F0 and 1 in F8 and FC |
| FF | 1 bit per value, packed like a fax (CCITT RLE) |

In the text about DF one sentence, copied from D7, says that a byte follows for each value. The next one says there is none.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ArcInfo>
- [gdal: `doc/source/drivers/raster/aig.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/aig.rst)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 45
- [gdal: `doc/source/drivers/raster/arcinfo_grid_format.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/arcinfo_grid_format.rst)
- [Wikipedia: Esri grid](https://en.wikipedia.org/wiki/Esri_grid)
