---
id: photomod-raster-file
name: "PHOTOMOD Raster File"
also_known_as: ["MegaTIFF"]
kinds: ["scientific or geospatial"]
extensions: ["prf", "x-dem"]
mime_types: []
platforms: []
developers: ["Racurs"]
first_released: "~2008"
date_basis: "estimate, with a sourced limit of <=2017"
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

# PHOTOMOD Raster File

The large-image format of PHOTOMOD, mapping software by the company Racurs. A picture is cut into tiles that are kept as separate files.

## How to recognise it

The `.prf` or `.x-dem` file is XML. The tiles are in a folder of the same name.

## Versions and variants

| Kind | What it holds |
|---|---|
| `.prf` | pictures |
| `.x-dem` | heights |

From [GDAL](https://gdal.org/drivers/raster/prf.html).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads both kinds; 8, 16 and 32-bit whole numbers and 32 and 64-bit floating point; no writing; map projection only from a separate `.prj` file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: PHOTOMOD Raster File](https://gdal.org/drivers/raster/prf.html)
- [Racurs](http://www.racurs.ru)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md) and [JP2](../j/jp2.md): what the tiles are stored as

## Technical specification

An XML header lists the tiles. Each tile is a TIFF or JPEG 2000 file, kept below a set size such as 1 GB. One more file holds a small overview. The format was made for pictures over 4 GB.

## Open questions and notes

None recorded yet.

## Sources

- Date: [gdal: `NEWS-2.x.md`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/NEWS-2.x.md) (GDAL 2.2.0 adds the PRF driver)
- [gdal: `doc/source/drivers/raster/prf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/prf.rst)
