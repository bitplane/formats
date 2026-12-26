---
id: gemf
name: "GEMF map archive"
also_known_as: ["Osmdroid GEMF"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["gemf"]
mime_types: []
platforms: ["Android", "Windows", "Linux"]
developers: ["A. S. Budden"]
first_released: "<=2012"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.9.7 of 16 May 2012"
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

# GEMF map archive

A store for the small pictures (tiles) of a web map, made for map programs on Android. It is meant to be quicker to read than a folder of files, a ZIP file or a database. One file can hold several maps ("sources") and zoom levels.

## How to recognise it

There is no signature. The first four bytes are the version, high byte first (`00 00 00 04`), and the next four are the size of a tile, normally 256 (`00 00 01 00`).

## Versions and variants

| Version | Change |
|---|---|
| 1 | first version, with a header file and a data file |
| 2 | both in one file |
| 3 | places have 8 bytes; more than one source |
| 4 | a map can be split over more than one file |

## What opens it

| Program | What it does |
|---|---|
| [osmdroid](https://github.com/osmdroid/osmdroid) (Java library for Android, open source) | reads and writes the files; version 4 only |
| [GPXSee](https://github.com/tumic0/GPXSee) (open source) | shows versions 3 and 4 |
| [QMapShack](https://github.com/Maproom/qmapshack) (open source) | shows them |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GEMF](https://www.cgtk.co.uk/navigation/gemf): the specification by the author, with sample programs in the public domain
- osmdroid, [`GEMFFile.java`](https://github.com/osmdroid/osmdroid/blob/b491ee4b70dc8bf1e51493fca2c5acc8d02d491a/osmdroid-android/src/main/java/org/osmdroid/util/GEMFFile.java)
- GPXSee, [`gemfmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/gemfmap.cpp)
- QMapShack, [`CMapGEMF.cpp`](https://github.com/Maproom/qmapshack/blob/89cd48205d9d04add2bf8d24e88b5978e8f6ce8e/src/qmapshack/map/CMapGEMF.cpp)

## Samples

- The osmdroid repository has the files `testzoom4.gemf` and `fr_mapnik_12.gemf`.
- The page of the specification offers a set of tiles as an example.

## Original software

None recorded yet.

## Related formats

- [MBTiles](../m/mbtiles.md) and [PMTiles](../p/pmtiles.md): other stores for the tiles of a map

## Technical specification

All numbers are stored high byte first.

**Header:**

| Bytes | Meaning |
|---|---|
| 4 | version, 4 |
| 4 | size of a tile, normally 256 |
| 4 | number of sources |

For each source follow its number (4), the length of its name (4) and the name, without a zero byte at the end. After the sources come the number of ranges (4) and for each range:

| Bytes | Meaning |
|---|---|
| 4 | zoom level |
| 4 + 4 | lowest and highest x |
| 4 + 4 | lowest and highest y |
| 4 | number of the source |
| 8 | place of the range's list of tiles |

A range is a full rectangle of tiles. One zoom level can have several ranges.

**List of tiles:** 12 bytes for each tile, its place (8) and its length (4). The entries go down each column first. The tile x, y is entry (x − lowest x) × (highest y − lowest y + 1) + (y − lowest y).

**Tiles** are whole PNG or JPEG files. A length of 0 means that there is no picture. Several entries may point at the same data, for example at one empty tile.

**Split maps.** The first file is `name.gemf`; the next ones are `name.gemf-1`, `name.gemf-2` and so on. Places count on through all the files as if they were one. A tile never lies partly in one file and partly in the next. osmdroid and Mobile Atlas Creator start a new file at about 1 GB.

## Open questions and notes

- osmdroid's reader goes to the next file only when the place is greater than the length of the first file. A tile exactly at the start of the second file would be looked for in the wrong place. QMapShack compares correctly.

## Sources

- [Mobile Atlas Creator: `GEMFFileCreator.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/impl/gemf/GEMFFileCreator.java)
- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [GEMF](https://www.cgtk.co.uk/navigation/gemf)
- [`GEMFFile.java`](https://github.com/osmdroid/osmdroid/blob/b491ee4b70dc8bf1e51493fca2c5acc8d02d491a/osmdroid-android/src/main/java/org/osmdroid/util/GEMFFile.java)
- [`gemfmap.cpp`](https://github.com/tumic0/GPXSee/blob/325ebbb6d4b72737dc813a436a267b7ffa007639/src/map/gemfmap.cpp)
- [`CMapGEMF.cpp`](https://github.com/Maproom/qmapshack/blob/89cd48205d9d04add2bf8d24e88b5978e8f6ce8e/src/qmapshack/map/CMapGEMF.cpp)
