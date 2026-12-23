---
id: vertical-mapper-nwt-grid
name: "Vertical Mapper NWT grid"
also_known_as: ["Northwood Grid", "MapInfo Grid"]
kinds: ["scientific or geospatial"]
extensions: ["grd", "grc"]
mime_types: []
platforms: []
developers: ["Northwood"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# Vertical Mapper NWT grid

Grids of numbers or of classes laid over a map. They come from Vertical Mapper by Northwood and are common in the mapping program MapInfo Pro.

## How to recognise it

Files with values (`.grd`) start with `HGPC1`, files with classes (`.grc`) with `HGPC8`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Grid (`.grd`) | not found | A number for each cell, with colours to show it in | [GDAL](https://gdal.org/drivers/raster/nwtgrd.html) |
| Classified grid (`.grc`) | not found | A class for each cell | as above |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads both kinds; writes only `.grd`, as 32-bit floating-point |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://gdal.org/drivers/raster/index.html>
- [GDAL: NWT_GRD and NWT_GRC](https://gdal.org/drivers/raster/nwtgrd.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The date is an estimate. No source for it was found.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/nwtgrd.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/nwtgrd.rst)
- [GDAL: `frmts/northwood`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/northwood)
