---
id: geopackage-raster
name: "GeoPackage raster"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["gpkg"]
mime_types: ["application/geopackage+sqlite3"]
platforms: []
developers: ["Open Geospatial Consortium"]
first_released: "2014"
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

# GeoPackage raster

GeoPackage is an open format for maps, by the Open Geospatial Consortium. A file is an SQLite database. It can hold shapes, and pictures cut into tiles.

## How to recognise it

Extension `.gpkg`.

## Versions and variants

First published in February 2014. The latest release is from February 2024 (Wikipedia).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes the tiles; needs SQLite, and PNG, JPEG or WebP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: GeoPackage raster](https://gdal.org/en/stable/drivers/raster/gpkg.html)
- [Wikipedia: GeoPackage](https://en.wikipedia.org/wiki/GeoPackage)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), [JPEG](../j/jpeg.md), [WebP](../w/webp.md): used for the tiles

## Technical specification

From GDAL's documentation: a set of tables whose names begin with `gpkg_` describe the contents. Each tile is a small PNG or JPEG picture, stored as one entry in a table. WebP is allowed as an extension.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GeoPackage>
- [gdal: `doc/source/drivers/raster/gpkg.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/gpkg.rst)
- [GDAL: GeoPackage raster](https://gdal.org/en/stable/drivers/raster/gpkg.html)
