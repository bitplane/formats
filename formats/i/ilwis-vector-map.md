---
id: ilwis-vector-map
name: "ILWIS vector map (MPS, MPA, MPP)"
also_known_as: ["Ilwis 2.x Vectors"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["mps", "mpa", "mpp", "grf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "samples", "specification"]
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
| ILWIS (Windows) | the program itself |
| [CATALYST](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html) (closed) | imports the maps, without their symbols |

## Documentation

- [Ilwis Vectors](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html) in the help of CATALYST: the files of each kind of map
- [List of formats](http://www.leestudio.net/Network/format.htm): has `.cd#`, `.gr#` and `.grf` as "Ilwis 2.x Vectors"

## Samples

None recorded yet.

## Original software

- [ILWIS](https://52north.org/), free since July 2007

## Related formats

- [ILWIS raster map](../i/ilwis-raster-map.md): raster maps of the same program

## Technical specification

The [help of CATALYST](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html) describes the columns of the tables in version 3, but not the bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Ilwis Vectors](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N221.html)
- [List of formats](http://www.leestudio.net/Network/format.htm)
