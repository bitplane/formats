---
id: arc-info-ascii-grid
name: "Arc/Info ASCII Grid"
also_known_as: ["Esri ASCII grid", "AAIGrid"]
kinds: ["scientific or geospatial"]
extensions: ["asc"]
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
needs: ["date", "versions", "samples"]
---

# Arc/Info ASCII Grid

A grid of numbers in plain text, such as the heights of a piece of land. Esri made it for exchanging grids from its ARC/INFO mapping program.

## How to recognise it

The file is text and starts with lines of a name and a number, usually `ncols` first. The extension is `.asc`. A file with the same name and the extension `.prj` may give the map projection.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: read and write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Esri grid](https://en.wikipedia.org/wiki/Esri_grid)
- [GDAL: AAIGrid](https://gdal.org/drivers/raster/aaigrid.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Arc/Info Binary Grid](../a/arc-info-binary-grid.md): the same kind of data in the program's own binary form

## Technical specification

From Wikipedia and GDAL. The header gives `ncols` and `nrows`, the position of the lower left corner (`xllcorner`, `yllcorner`), the size of a cell (`cellsize`) and, if wanted, the number that stands for "no data" (`NODATA_value`). The values follow as text, row by row from the top.

Golden Surfer also accepts cells that are not square, written as `dx` and `dy` in place of `cellsize`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ArcInfo>
- [gdal: `doc/source/drivers/raster/aaigrid.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/aaigrid.rst)
- [Wikipedia: Esri grid](https://en.wikipedia.org/wiki/Esri_grid)
