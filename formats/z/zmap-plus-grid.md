---
id: zmap-plus-grid
name: "ZMap Plus grid"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Landmark"]
first_released: "~1980"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZMap Plus grid

A text file with a grid of numbers, such as the height or depth of the ground. Landmark made it for its oil and gas programs, and many other programs in that field can read and write it.

## How to recognise it

A text file. Lines that start with `!` are comments. The first other line starts with `@` and has the word `GRID`.

## Versions and variants

Files with points or outlines also exist, according to the description below. GDAL reads grids only.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes grids |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: ZMap](https://gdal.org/en/stable/drivers/raster/zmap.html)
- [Description by David Baker](https://lists.osgeo.org/pipermail/gdal-dev/2011-June/029173.html), sent to the GDAL mailing list in 2011

## Samples

- [US Geological Survey, Open-File Report 03-230](https://pubs.usgs.gov/of/2003/ofr-03-230/DATA/), with `.dat` files

## Original software

None found.

## Related formats

- [Surfer grid](../g/golden-software-surfer-grid.md): another format for grids of heights
- [Z-MAP Plus vector data](../z/zmap-plus-vector.md), contours, faults and points of the same program.

## Technical specification

Three lines after the comments give the width of each number in characters, the value that means "no data", the number of rows and columns, and the edges of the grid. A line with `@` ends the header. The numbers go down the columns, starting at the upper left. Each new column starts on a new line.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/zmap.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/zmap.rst)
- <https://lists.osgeo.org/pipermail/gdal-dev/2011-June/029173.html>
