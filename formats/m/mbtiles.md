---
id: mbtiles
name: "MBTiles"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mbtiles"]
mime_types: []
platforms: []
developers: ["Mapbox"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of <=2011"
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

# MBTiles

A map cut into small square tiles, all kept in one database file. It was defined by Mapbox. The tiles are ordinary pictures or drawing data.

## How to recognise it

It is an SQLite database, so it begins with `SQLite format 3`. A file can also carry an official MBTiles number in the database header, but does not have to. The extension is `.mbtiles`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | not found | First version | [Mapbox](https://github.com/mapbox/mbtiles-spec) |
| 1.1 | not found | The kind of tile must be named; allows interactive maps (UTFGrid) | [list of changes](https://github.com/mapbox/mbtiles-spec/blob/master/CHANGELOG.md) |
| 1.2 | not found | UTFGrid moved to its own document | [list of changes](https://github.com/mapbox/mbtiles-spec/blob/master/CHANGELOG.md) |
| 1.3 | not found | Describes vector tiles | [list of changes](https://github.com/mapbox/mbtiles-spec/blob/master/CHANGELOG.md) |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads, writes and changes files, with picture tiles and with vector tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. Any SQLite program can also take out the tiles one by one.

## Documentation

- [MBTiles 1.3](https://github.com/mapbox/mbtiles-spec/blob/master/1.3/spec.md), the full specification by Mapbox; older versions are in the same place

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [WebP](../w/webp.md): kinds of tile

## Technical specification

The database has two tables that must be there:

| Table | Columns | Meaning |
|---|---|---|
| `metadata` | `name`, `value` | facts about the map. `name` and `format` are required; format is `png`, `jpg`, `webp` or `pbf` (vector tiles) |
| `tiles` | `zoom_level`, `tile_column`, `tile_row`, `tile_data` | one tile per row; the data is a complete picture file |

Rows are counted from the bottom, while most web maps count from the top. The map always uses the usual web projection (Spherical Mercator). The tables `grids` and `grid_data` for interactive maps are optional.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/mapbox/mbtiles-spec>
- [gdal: `doc/source/drivers/raster/mbtiles.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mbtiles.rst)
- [MBTiles 1.3](https://github.com/mapbox/mbtiles-spec/blob/master/1.3/spec.md)
- [List of changes](https://github.com/mapbox/mbtiles-spec/blob/master/CHANGELOG.md)
