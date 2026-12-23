---
id: esri-compact-cache
name: "Esri Compact Cache"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["bundle"]
mime_types: []
platforms: []
developers: ["Esri"]
first_released: "~2010"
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

# Esri Compact Cache

A store of map tiles for Esri's ArcGIS. Each `.bundle` file holds up to 128 by 128 small pictures, which saves having a separate file for every tile.

## How to recognise it

A folder with a file named `conf.xml`, and `.bundle` files below it in the folder `_alllayers`. A tile package (`.tpkx`) is a ZIP file with the same bundles.

## Versions and variants

| Version | Difference | Source |
|---|---|---|
| 1 | index in a separate file; also used in `.tpk` packages; not published | Esri, GDAL |
| 2 | index inside the bundle, with the size of each tile | Esri |

## What opens it

| Program | What it does |
|---|---|
| ArcGIS | original program: reads and writes |
| GDAL (`ESRIC`) | reads version 2, and `.tpkx` from GDAL 3.8; not version 1 or `.tpk` |
| Esri's sample code (Python 2) | builds version 2 bundles from tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Compact Cache V2](https://github.com/Esri/raster-tiles-compactcache/blob/master/CompactCacheV2.md), Esri: full description
- [Tile Package Specification](https://github.com/Esri/tile-package-spec), Esri
- [GDAL: ESRIC](https://gdal.org/en/stable/drivers/raster/esric.html)

## Samples

- [Sample cache](https://github.com/Esri/raster-tiles-compactcache/tree/master/sample_cache), Esri

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Each bundle has a header, an index with the place and size of each tile, and the tiles, which are ordinary picture files. `conf.xml` gives the size and picture format of the tiles and their place on the map.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/esric.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/esric.rst)
- [Esri: raster-tiles-compactcache](https://github.com/Esri/raster-tiles-compactcache)
