---
id: rasterlite2-spatialite-coverage
name: "Rasterlite2 / SpatiaLite coverage"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sqlite"]
mime_types: []
platforms: []
developers: []
first_released: "~2013"
date_basis: "unsourced estimate"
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

# Rasterlite2 / SpatiaLite coverage

Maps and aerial photos kept in an SQLite database, cut into tiles. It belongs to the library RasterLite2, which works with SpatiaLite.

## How to recognise it

An SQLite database, so it begins with the text `SQLite format 3`. The extension is `.sqlite`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [librasterlite2](https://www.gaia-gis.it/fossil/librasterlite2) (C) | the owner's own library and tools |
| GDAL | reads and writes, if built with librasterlite2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Basic concepts](https://www.gaia-gis.it/fossil/librasterlite2/wiki?name=basic_concepts), RasterLite2
- [Codecs](https://www.gaia-gis.it/fossil/librasterlite2/wiki?name=codecs), RasterLite2
- [RasterLite2](https://gdal.org/drivers/raster/rasterlite2.html), GDAL

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GeoPackage](../g/geopackage-raster.md), [MBTiles](../m/mbtiles.md): other map tiles in SQLite

## Technical specification

A database can have several pictures, called coverages. Each has sections, tiles and smaller copies. According to GDAL, the tiles can be not packed, or be DEFLATE, LZMA, PNG, CCITT fax, JPEG, WebP or JPEG 2000.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/rasterlite2.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/rasterlite2.rst)
