---
id: ilwis-vector-map
name: "ILWIS vector map (MPS, MPA, MPP)"
also_known_as: ["Ilwis 2.x Vectors"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["mps", "mpa", "mpp", "grf"]
mime_types: []
platforms: ["Windows"]
developers: ["ITC"]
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
needs: ["date", "samples"]
---

# ILWIS vector map (MPS, MPA, MPP)

Maps of lines, areas and points from ILWIS, a program for land information and satellite pictures.

## How to recognise it

Only the endings are known. One map is a set of files that belong together.

## Versions and variants

| Map | Main file | Files with it in version 2 |
|---|---|---|
| lines ("segment map") | `.mps` | `.cd#`, `.sg#`, `.sc#`, `.dom`, `.dm#` |
| areas ("polygon map") | `.mpa` | `.pl#`, `.pc#`, `.tp#` and the files of a line map |
| points | `.mpp` | `.pn#`, `.tbt`, `.tb#`, `.dom`, `.dm#` |
| vectors of version 2 | `.grf` | `.gr#` |

A file `.csy` can add the map projection.

Version 3 changed the files. Lines are in `.mps` and `.mps#`, areas in `.mpa`, `.mpap#` and a file for the topology, points in `.mpp` and `.pt#`.

## What opens it

| Program | What it does |
|---|---|
| [ILWIS 3](https://github.com/Ilwis/ilwis386/tree/b8b74515b5b42c7ea83d4796232b8867587a6bfc) (Windows, C++, source open) | the program itself |
| [CATALYST](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html) (closed) | imports the maps, without their symbols |

## Documentation

- [Ilwis Vectors](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html) in the help of CATALYST: the files of each kind of map
- [List of formats](http://www.leestudio.net/Network/format.htm): has `.cd#`, `.gr#` and `.grf` as "Ilwis 2.x Vectors"
- Source code of ILWIS 3, which reads and writes the maps: [lines](https://github.com/Ilwis/ilwis386/blob/b8b74515b5b42c7ea83d4796232b8867587a6bfc/Sources/Engine/DataExchange/SegmentMapStoreFormat20.cpp) and [areas](https://github.com/Ilwis/ilwis386/blob/b8b74515b5b42c7ea83d4796232b8867587a6bfc/Sources/Engine/DataExchange/PolygonMapStoreFormat20.cpp) of version 2, [points](https://github.com/Ilwis/ilwis386/blob/b8b74515b5b42c7ea83d4796232b8867587a6bfc/Sources/Engine/Map/Point/Pntstore.cpp)

## Samples

None recorded yet.

## Original software

- [ILWIS 3.7 and 3.8](https://github.com/52North/Ilwis3Downloads/tree/aab17dc2f7b775573b312d88ba14677661bc8840) for Windows
- [ILWIS at ITC](https://www.itc.nl/ilwis/), its maker: free and with open source code since July 2007

## Related formats

- [ILWIS raster map](../i/ilwis-raster-map.md): raster maps of the same program

## Technical specification

The main file is a text with named entries in sections. `SegmentMapStore` and `PolygonMapStore` name the files with the data. In the version 2 files:

- The file of coordinates has 172 bytes first, then pairs of 16-bit numbers, x and y.
- The entries `Alfa`, `Beta1` and `Beta2` turn them into places on the map: x times Alfa plus Beta1, y times Alfa plus Beta2.
- The file of codes has 4 or 8 bytes for each line.

The [help of CATALYST](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html) describes the columns of the tables in version 3.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Ilwis Vectors](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html)
- [List of formats](http://www.leestudio.net/Network/format.htm)
- [ILWIS at ITC](https://www.itc.nl/ilwis/)
- [Source code of ILWIS 3](https://github.com/Ilwis/ilwis386/tree/b8b74515b5b42c7ea83d4796232b8867587a6bfc)
