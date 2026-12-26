---
id: riegl-rdb
name: "RIEGL laser scan database (RDB)"
also_known_as: ["RDB", "RDBX", "RDB 2"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["rds", "rdx", "rdbx"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["RIEGL"]
first_released: "<=2018"
date_basis: "sourced limit: a database in PDAL's documentation was made on 6 April 2018, [PDAL](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.rdb.md)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# RIEGL laser scan database (RDB)

RIEGL's programs keep point clouds from laser scanners in a format of their own, the RIEGL database. There are two generations. The older one uses pairs of files in the folders of a project. The newer one, RDB 2, is a single file with the ending rdbx that can hold any number of values for each point, with descriptions of these values and a history of changes. The raw data of the scanners are described at [RIEGL scan data (RXP, 3DD) and RiSCAN PRO project](../r/riegl-rxp.md).

## How to recognise it

Older kind: a file `.rds` and a file `.rdx` with the same name, and `P3D` in that name, in a folder of a RiSCAN PRO or RiPROCESS project. The version stands at the start of each file, after [Safe Software](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/rdb/rdb.htm); how it is written is not said. Newer kind: the ending `.rdbx`.

## Versions and variants

| Kind | Files | Versions |
|---|---|---|
| older | `.rds` with the points, `.rdx` with an index; optional `*RGB.rds` with colours and `*TST.rds` with times | data 1.0 to 6.0; index 1.0 without and 1.1 with the box around the points |
| RDB 2 | `.rdbx` | not known |

## What opens it

| Program | What it does |
|---|---|
| PDAL (open source, with RIEGL's closed library RDBLib) | reads RDB 2 files |
| FME (Safe Software) | reads the older kind |
| Cyclone 3DR (Leica Geosystems) | imports `.rdbx` |
| RiSCAN PRO, RiPROCESS (RIEGL) | the maker's own programs |

RDBLib is free of charge, but the download is only open to RIEGL's customers.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PDAL: the reader for RDB](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.rdb.md): values, metadata and history, with examples
- [Safe Software: RIEGL Laser Scan Database reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/rdb/rdb.htm): the older kind
- [RIEGL: RDBLib](https://www.riegl.com/en-uk/products/detail/rdblib)
- [Leica Geosystems: import into Cyclone 3DR](https://rcdocs.leica-geosystems.com/cyclone-3dr/2026.1/ImportC)

## Samples

- [A small file among PDAL's tests](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/plugins/rdb/test/data/autzen-thin-srs.rdbx) (not opened)

## Original software

None recorded yet.

## Related formats

- [RIEGL scan data (RXP, 3DD)](../r/riegl-rxp.md): the raw data of the scanners

## Technical specification

The order of the bytes is not public as far as we found. What an RDB 2 file holds can be seen in PDAL's documentation.

**Values of the points.** Each kind of value has a name and a description of its own:

| Item | Meaning |
|---|---|
| name, title, description | for example `riegl.xyz`, "XYZ" |
| length | how many numbers belong together, 3 for a position |
| resolution | step between two stored values, 0.00025 for a position in metres |
| smallest, largest, default and invalid value | |
| scale and unit | |
| kind of storage | for example "variable" |
| compression option | for example "shuffle" |

Usual names are `riegl.xyz`, `riegl.timestamp`, `riegl.amplitude`, `riegl.reflectance`, `riegl.deviation`, `riegl.pulse_width`, `riegl.target_index`, `riegl.target_count`, `riegl.class`, `riegl.rgba` and `riegl.surface_normal`.

**Metadata.** Objects with a name, written as JSON in PDAL's output. `riegl.geo_tag` ties the points to the Earth: it has the coordinate system and a matrix of 4×4 numbers, row by row, with the shift in the fourth column. Points are stored in a local system. The matrix, applied to a point, gives its place on the Earth.

**History.** Every change is a transaction with a number, a title, the program that made it, start and end time. The first one also names the settings of the file: points per block (65536 in the example), strength of the compression (10) and the value by which the points are sorted.

The file also has an identifier (UUID), the number of points and the box around them.

## Open questions and notes

- We looked for a description of the bytes or a reader without RIEGL's library, by web search and in GitHub's list of projects, and found none.
- That the "primary attribute" in the settings is the one by which the points are sorted is our reading of the name.

## Sources

- [PDAL: the reader for RDB](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.rdb.md)
- [Safe Software: RIEGL Laser Scan Database reader](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/rdb/rdb.htm)
- [RIEGL: RDBLib](https://www.riegl.com/en-uk/products/detail/rdblib)
- [Leica Geosystems: import into Cyclone 3DR](https://rcdocs.leica-geosystems.com/cyclone-3dr/2026.1/ImportC)
