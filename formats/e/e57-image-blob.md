---
id: e57-image-blob
name: "E57 image blob"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["e57"]
mime_types: []
platforms: []
developers: ["ASTM International"]
first_released: "~2011"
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

# E57 image blob

E57 is a file format for 3D laser scans. Besides the cloud of measured points, it can hold photographs taken by the scanner. These are ordinary JPEG or PNG pictures inside the file.

## How to recognise it

Extension `.e57`. Files begin with `ASTM-E57`.

## Versions and variants

Only version 1.0, ASTM E2807, was found.

## What opens it

| Program | What it does |
|---|---|
| GDAL 3.13 and later | reads the pictures only, not the points; a JPEG or PNG mask becomes a mask band |
| libE57 (C++, open source) | the reference library for the whole format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ASTM E2807: Standard Specification for 3D Imaging Data Exchange](https://store.astm.org/e2807-11r19e01.html), sold by ASTM
- [GDAL: E57](https://gdal.org/en/stable/drivers/raster/e57.html)
- [libE57](http://www.libe57.org/)

## Samples

- [libE57 test data](http://www.libe57.org/data.html); whether any have pictures was not checked

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

An XML part describes everything in the file; the pictures are stored as whole JPEG or PNG files that the XML points to.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/e57.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/e57.rst)
- [libE57](http://www.libe57.org/)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (LIDAR Point Cloud data)
