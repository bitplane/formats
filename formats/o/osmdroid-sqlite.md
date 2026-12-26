---
id: osmdroid-sqlite
name: "osmdroid tile database (SQLITE)"
also_known_as: ["Osmdroid SQLite"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["sqlite", "db"]
mime_types: []
platforms: ["Android"]
developers: ["osmdroid project"]
first_released: "<=2011"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.9 preview 4 of 14 January 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date"]
---

# osmdroid tile database (SQLITE)

A database with the small pictures (tiles) of a web map, used by the Android library osmdroid. The library reads ready-made maps in this form and also keeps its own store of fetched tiles in it.

## How to recognise it

The file is a SQLite database and begins with `SQLite format 3`. It has a table `tiles` with the columns `key`, `provider` and `tile`.

## Versions and variants

The library's own store, `cache.db`, has one more column, `expires`.

## What opens it

| Program | What it does |
|---|---|
| [osmdroid](https://github.com/osmdroid/osmdroid) (Java library for Android, open source) | reads the files and writes its own store |
| [GPXSee](https://github.com/tumic0/GPXSee) (open source) | shows the maps |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- osmdroid, [`DatabaseFileArchive.java`](https://github.com/osmdroid/osmdroid/blob/b491ee4b70dc8bf1e51493fca2c5acc8d02d491a/osmdroid-android/src/main/java/org/osmdroid/tileprovider/modules/DatabaseFileArchive.java) and [`SqlTileWriter.java`](https://github.com/osmdroid/osmdroid/blob/b491ee4b70dc8bf1e51493fca2c5acc8d02d491a/osmdroid-android/src/main/java/org/osmdroid/tileprovider/modules/SqlTileWriter.java)
- GPXSee, [`osmdroidmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/osmdroidmap.cpp)
- Mobile Atlas Creator, [`OsmdroidSQLite.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/OsmdroidSQLite.java)

## Samples

- The osmdroid repository has the files `testzoom4.sqlite` and `usgstopo-grandcanyon.sqlite`.

## Original software

None recorded yet.

## Related formats

- [GEMF map archive](../g/gemf.md): another store that osmdroid reads
- [RMaps, BigPlanet and OsmAnd map database (SQLITEDB)](../r/rmaps-sqlitedb.md), [MBTiles](../m/mbtiles.md): other databases with tiles

## Technical specification

**Table `tiles`:**

| Column | Meaning |
|---|---|
| `key` | one number for zoom level, x and y |
| `provider` | name of the source of the map |
| `tile` | a whole PNG or JPEG file |
| `expires` | only in `cache.db`: when the tile is out of date |

The key is made in two steps, where `<<` moves the bits to the left:

`key = (((zoom << zoom) + x) << zoom) + y`

x counts from the west and y from the north. In a ready-made map `key` alone is the main key of the table; in `cache.db` it is `key` together with `provider`.

## Open questions and notes

None recorded yet.

## Sources

- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [`DatabaseFileArchive.java`](https://github.com/osmdroid/osmdroid/blob/b491ee4b70dc8bf1e51493fca2c5acc8d02d491a/osmdroid-android/src/main/java/org/osmdroid/tileprovider/modules/DatabaseFileArchive.java)
- [`SqlTileWriter.java`](https://github.com/osmdroid/osmdroid/blob/b491ee4b70dc8bf1e51493fca2c5acc8d02d491a/osmdroid-android/src/main/java/org/osmdroid/tileprovider/modules/SqlTileWriter.java)
- [`osmdroidmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/osmdroidmap.cpp)
- [`OsmdroidSQLite.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/OsmdroidSQLite.java)
