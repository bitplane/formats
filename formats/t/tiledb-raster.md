---
id: tiledb-raster
name: "TileDB raster"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["TileDB"]
first_released: "~2017"
date_basis: "estimate, with a sourced limit of >=2017"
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

# TileDB raster

A folder of files that holds a large grid of numbers, such as a satellite picture or a map. The free TileDB library reads and writes it.

## How to recognise it

A folder, not a single file.

## Versions and variants

The format has a version number of its own. It was 23 when this page was written; that version came with TileDB 2.30. The [version history](https://github.com/TileDB-Inc/TileDB/blob/main/format_spec/array_format_history.md) lists the changes.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes, through the TileDB library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format specification](https://github.com/TileDB-Inc/TileDB/blob/main/format_spec/FORMAT_SPEC.md)
- [GDAL: TileDB](https://gdal.org/en/stable/drivers/raster/tiledb.html)

## Samples

None recorded yet.

## Original software

- [TileDB](https://github.com/TileDB-Inc/TileDB), free software

## Related formats

None known.

## Technical specification

Low byte first in most places. The grid is cut into tiles. Each time data is written, a new part (a "fragment") is added to the folder, so older states can still be read. Tiles can be packed or encrypted.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/TileDB-Inc/TileDB>
- [gdal: `doc/source/drivers/raster/tiledb.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/tiledb.rst)
- <https://raw.githubusercontent.com/TileDB-Inc/TileDB/main/format_spec/FORMAT_SPEC.md>
