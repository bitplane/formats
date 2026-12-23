---
id: pmtiles
name: "PMTiles"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pmtiles"]
mime_types: ["application/vnd.pmtiles"]
platforms: []
developers: ["Protomaps"]
first_released: "~2021"
date_basis: "estimate, the project was started in February 2021"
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

# PMTiles

A map cut into small square tiles, kept in one file. It is made so that a web page can fetch single tiles from a plain web server.

## How to recognise it

Version 3 begins `PMTiles` and the byte 3. Version 2 begins `PM` and the version number.

## Versions and variants

| Version | What changed |
|---|---|
| 2 | 512,000-byte header area; no longer recommended |
| 3 | 127-byte header, packed directories |
| 3.1 | adds AVIF tiles |
| 3.2 | text rewritten to be clearer |
| 3.3 | recommends a MIME type |
| 3.5 | adds MapLibre vector tiles |
| 3.6 | adds a code for terrain heights |

From the project's [change log](https://github.com/protomaps/PMTiles/blob/main/spec/v3/CHANGELOG.md) and [version 2 text](https://github.com/protomaps/PMTiles/blob/main/spec/v2/spec.md).

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes files of PNG, JPEG or WebP tiles, since version 3.14; map tiles made of shapes are handled by a separate driver |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PMTiles version 3 specification](https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md)
- [GDAL: raster PMTiles driver](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pmtiles.rst)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [WebP](../w/webp.md): what picture tiles are stored as

## Technical specification

Low byte first. After the header come the root directory (within the first 16 KB), JSON data about the map, further directories and the tiles. A directory says where each tile is.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/protomaps/PMTiles>
- [gdal: `doc/source/drivers/raster/pmtiles.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pmtiles.rst)
- <https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md>
