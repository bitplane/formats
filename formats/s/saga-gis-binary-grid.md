---
id: saga-gis-binary-grid
name: "SAGA GIS binary grid"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sdat", "sgrd"]
mime_types: []
platforms: []
developers: ["SAGA User Group"]
first_released: "~2004"
date_basis: "estimate, with a sourced limit of >=2004"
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

# SAGA GIS binary grid

A map grid from SAGA GIS, a free program for geography. Each cell holds a number, such as a height.

## How to recognise it

Two files with the same name: `.sgrd` is text and `.sdat` holds the numbers.

## Versions and variants

`.sg-grd-z` is a ZIP file with both files and a `.prj` file.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes; also reads the ZIP form; not files written from top to bottom, or with a height factor other than 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: SAGA GIS Binary Grid](https://gdal.org/en/stable/drivers/raster/sdat.html)

## Samples

None recorded yet.

## Original software

- [SAGA GIS](https://saga-gis.sourceforge.io/), open source

## Related formats

None known.

## Technical specification

The `.sgrd` text file describes the grid. The `.sdat` file holds only the numbers: single bits, whole numbers of 8, 16 or 32 bits, or floating point of 32 or 64 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/SAGA_GIS>
- [gdal: `doc/source/drivers/raster/sdat.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/sdat.rst)
