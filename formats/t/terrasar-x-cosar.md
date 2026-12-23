---
id: terrasar-x-cosar
name: "TerraSAR-X / COSAR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["cos"]
mime_types: []
platforms: []
developers: ["DLR"]
first_released: "2007"
date_basis: "sourced"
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

# TerraSAR-X / COSAR

Radar pictures from the German satellite TerraSAR-X, launched in 2007.

## How to recognise it

`CSAR` (`43 53 41 52`) at 28.

## Versions and variants

| Number at 32 | Kind | Values |
|---|---|---|
| 1 | COSAR | 16-bit whole numbers |
| 2 | COSSC | floating point |

From GDAL. Most TerraSAR-X pictures come as [GeoTIFF](../g/geotiff.md) instead.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads COSAR and COSSC files, and whole product folders; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: COSAR](https://gdal.org/en/stable/drivers/raster/cosar.html)
- The full description is DLR document TX-GS-DD-3307, "Level 1b Product Format Specification". It was not looked up.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoTIFF](../g/geotiff.md): used for the other TerraSAR-X pictures

## Technical specification

High byte first. A file has one or more bursts, which are strips of the picture. The header gives the number of samples in a line at 8 and the bytes in a line at 20. Four lines of notes come first in a burst. Each sample has two parts, a real and an imaginary one, with 16 bits each in COSAR files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TerraSAR-X>
- [gdal: `doc/source/drivers/raster/cosar.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/cosar.rst)
- [GDAL: `cosar_dataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/cosar/cosar_dataset.cpp)
