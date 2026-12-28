---
id: oruxmaps-map
name: "OruxMaps map (OTRK2.XML)"
also_known_as: ["OruxMaps", "OruxMapsImages.db"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["xml", "db", "omc2"]
mime_types: []
platforms: ["Android"]
developers: ["OruxMaps"]
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.8 beta 1 of 24 August 2010"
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

# OruxMaps map (OTRK2.XML)

A map for use without a connection in the Android program OruxMaps. A map is a folder with a text file that describes it and with its pictures, either as single files or in a database.

## How to recognise it

The folder has a file whose name ends in `.otrk2.xml`. Its outermost element is `OruxTracker`.

## Versions and variants

- **Files:** each zoom level has a folder of its own, with its own `.otrk2.xml` file and a folder `set` for the pictures. Mobile Atlas Creator gives these files `versionCode` 2.1.
- **Database:** all pictures are in one SQLite database, `OruxMapsImages.db`, and all zoom levels in one text file. Mobile Atlas Creator gives it `versionCode` 3.0.

## What opens it

| Program | What it does |
|---|---|
| [GPXSee](https://github.com/tumic0/GPXSee) (open source) | shows both kinds |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- GPXSee, [`oruxmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/oruxmap.cpp)
- Mobile Atlas Creator, [`OruxMaps.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/OruxMaps.java) and [`OruxMapsSqlite.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/OruxMapsSqlite.java)

OruxMaps has a manual, which wasn't opened for this page.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RMaps, BigPlanet and OsmAnd map database (SQLITEDB)](../r/rmaps-sqlitedb.md), [osmdroid tile database (SQLITE)](../o/osmdroid-sqlite.md), [MBTiles](../m/mbtiles.md): other databases with tiles

## Technical specification

**Text file (XML):**

| Element | Meaning |
|---|---|
| `OruxTracker` | the whole file; `versionCode` is the version |
| `MapCalibration` | one map or zoom level: `layers` is `true` if it only holds or stands for other levels, `layerLevel` is the zoom level |
| `MapName` | name |
| `MapChunks` | `xMax` and `yMax` are the numbers of tiles across and down, `img_width` and `img_height` the size of a tile; `datum`, `projection`, and `file_name`, the first part of the picture names |
| `MapDimensions` | `width` and `height` of the picture in pixels, without the empty part of the last tiles |
| `MapBounds` | edges of the map in degrees |
| `CalibrationPoints` | points with `corner` (`TL`, `TR`, `BL`, `BR`), `lon` and `lat` |

In the database kind, an outer `MapCalibration` holds one more `OruxTracker` for each zoom level. In the other kind the main file only has the name, and GPXSee looks into each folder beside it for a file with the name of the folder.

**Picture files:** `set/name_x_y.omc2`. They are ordinary PNG or JPEG files with another ending.

**Database:** a table `tiles` with the columns `x`, `y`, `z` and `image`. `z` is the zoom level.

In both kinds x and y count from 0 at the top left corner of the map, not of the world.

## Open questions and notes

- By the list of versions on the maker's site, OruxMaps 1.0.0 is of 10 August 2009, and the maker's program for making maps, OruxMapsDesktop, of September 2009. Whether they already had this format is not said.

## Sources

- [Mobile Atlas Creator: `README.HTM`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/README.HTM)
- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [`oruxmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/oruxmap.cpp)
- [`OruxMaps.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/OruxMaps.java)
- [`OruxMapsSqlite.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/OruxMapsSqlite.java)
- Developer: [OruxMaps, copy of January 2013](https://web.archive.org/web/20130114095302/http://www.oruxmaps.com/), copyright line and list of versions (Spanish)
