---
id: navicomputer-map-nmap
name: "NaviComputer map"
also_known_as: ["NMAP"]
kinds: ["raster", "document, catalogue or container"]
extensions: [".nmap"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "platform", "samples", "original software"]
---

# NaviComputer map

Maps for the navigation program NaviComputer. A map is a SQLite database with square picture tiles of a web map.

## How to recognise it

The file is a SQLite 3 database, so it starts with `SQLite format 3`. It has the tables `MapInfo`, `Tiles` and `TilesData`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Mobile Atlas Creator | writes these maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mobile Atlas Creator: the code that writes the file](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/NaviComputer.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MBTiles](../m/mbtiles.md)

## Technical specification

From the code of Mobile Atlas Creator.

| Table | Columns |
|---|---|
| `MapInfo` | `MapType` (text), `Zoom`, `MinX`, `MaxX`, `MinY`, `MaxY` |
| `Tiles` | `id` (key), `X`, `Y`, `Zoom` |
| `TilesData` | `id` (same number as in `Tiles`), `Tile` (the picture file as a blob) |

`MapInfo` has one row for each zoom level that has tiles. `MapType` is the name of the map source. The least and greatest tile numbers of that level follow.

The tiles use the numbers of web maps in the Mercator projection with 256-pixel tiles. The writer allows zoom levels up to 18. The blob holds the tile as the map source delivered it, or converted to the picture type that the user chose. There is an index on `X`, `Y` and `Zoom`. Three triggers keep the two tile tables in step.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Mobile Atlas Creator: the code that writes the file](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/NaviComputer.java)
