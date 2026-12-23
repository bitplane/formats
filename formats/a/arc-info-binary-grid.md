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

Values are 4-byte whole or decimal numbers. A tile of whole numbers starts with a byte that tells how it is packed: not at all, with fewer bits, or in one of several run-length ways.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ArcInfo>
- [gdal: `doc/source/drivers/raster/aig.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/aig.rst)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 45
- [gdal: `doc/source/drivers/raster/arcinfo_grid_format.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/arcinfo_grid_format.rst)
- [Wikipedia: Esri grid](https://en.wikipedia.org/wiki/Esri_grid)
