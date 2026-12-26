---
id: rmaps-sqlitedb
name: "RMaps, BigPlanet and OsmAnd map database (SQLITEDB)"
also_known_as: ["RMaps SQLite", "BigPlanet SQLite", "OsmAnd SQLite"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["sqlitedb"]
mime_types: []
platforms: ["Android"]
developers: []
first_released: "<=2009"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.6 of 27 October 2009"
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

# RMaps, BigPlanet and OsmAnd map database (SQLITEDB)

A database with the small pictures (tiles) of a web map. The Android programs RMaps and BigPlanet Tracks used it first, and others such as OsmAnd and Maverick took it over.

## How to recognise it

The file is a SQLite database and begins with `SQLite format 3`. It has a table `tiles` with the columns `x`, `y`, `z`, `s` and `image`.

## Versions and variants

- Mobile Atlas Creator writes the plain kind.
- OsmAnd adds more columns to the table `info`, see below.

## What opens it

| Program | What it does |
|---|---|
| [OsmAnd](https://github.com/osmandapp/OsmAnd) (Android, open source) | shows the maps and saves tiles in them |
| [GPXSee](https://github.com/tumic0/GPXSee) (open source) | shows the maps |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OsmAnd: SQLite database with online raster maps](https://osmand.net/docs/technical/osmand-file-formats/osmand-sqlite/)
- OsmAnd, [`SQLiteTileSource.java`](https://github.com/osmandapp/OsmAnd/blob/8e1e148d1acb181b4306f2d6e70a17fcf91b5ea2/OsmAnd/src/net/osmand/plus/resources/SQLiteTileSource.java)
- GPXSee, [`sqlitemap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/sqlitemap.cpp)
- Mobile Atlas Creator, [`RMapsSQLite.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/RMapsSQLite.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MBTiles](../m/mbtiles.md): the same idea with other tables
- [osmdroid tile database (SQLITE)](../o/osmdroid-sqlite.md), [OruxMaps map (OTRK2.XML)](../o/oruxmaps-map.md): other databases with tiles

## Technical specification

**Table `tiles`:**

| Column | Meaning |
|---|---|
| `x`, `y` | number of the tile, from the west and from the north |
| `z` | 17 − zoom level |
| `s` | number of a source; Mobile Atlas Creator writes 0 |
| `image` | a whole PNG or JPEG file |

The first four together are the key. Zoom level 17 is stored as 0 and level 18 as −1.

**Table `info`:** `minzoom` and `maxzoom`, in the same reversed numbers.

**More columns in `info` for OsmAnd:**

| Column | Meaning |
|---|---|
| `tilenumbering` | `BigPlanet` for the reversed zoom levels; any other text, such as `simple`, for plain ones. Without the column they are reversed. |
| `url` | address for missing tiles, with `{0}` for the zoom level, `{1}` for x and `{2}` for y |
| `ellipsoid` | 1 if the map uses an ellipsoid in place of a sphere |
| `inverted_y` | 1 if y counts from the south |
| `timecolumn` | `yes` if the table `tiles` has a column `time`, with the time when the tile was stored |
| `expireminutes` | after how many minutes a tile is out of date |
| `tilesize` | 256 or 512 |
| `referer`, `useragent`, `randoms`, `rule`, `title` | more settings for fetching tiles |

## Open questions and notes

None recorded yet.

## Sources

- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [OsmAnd: SQLite database with online raster maps](https://osmand.net/docs/technical/osmand-file-formats/osmand-sqlite/)
- [`SQLiteTileSource.java`](https://github.com/osmandapp/OsmAnd/blob/8e1e148d1acb181b4306f2d6e70a17fcf91b5ea2/OsmAnd/src/net/osmand/plus/resources/SQLiteTileSource.java)
- [`sqlitemap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/sqlitemap.cpp)
- [`RMapsSQLite.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/RMapsSQLite.java)
