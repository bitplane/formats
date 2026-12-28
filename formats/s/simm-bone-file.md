---
id: simm-bone-file
name: "SIMM bone file"
also_known_as: ["SIMM polyhedron"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["phd", "dat"]
mime_types: []
platforms: []
developers: ["MusculoGraphics"]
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
needs: ["samples", "date", "original software"]
---

# SIMM bone file

Surfaces of bones for SIMM, a program that models muscles and joints.

## How to recognise it

Plain text without a signature. The first line has two numbers, the vertices and the polygons. The lines of the vertices have six numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SIMM (closed) | the program itself |
| 3D Object Converter (Windows, closed) | reads `.phd`, by its list |

## Documentation

- [Format of bone files](https://media.isbweb.org/data/delp/bones/format_of_bone_files.txt), in the data archive of the International Society of Biomechanics
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [SIMM 7.0, user guide](https://archive.org/details/manualzilla-id-5742631), Motion Analysis Corporation and MusculoGraphics, 2013: chapter 3 on the input files, chapter 4 on the program Norm, which prepares bone files

## Samples

The bone files that this description belongs to are in the same archive. They were not looked for here.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

| Lines | Content |
|---|---|
| 1 | number of vertices, number of polygons |
| one per vertex | x y z of the point, x y z of the normal |
| one per polygon | number of its corners, then the vertices, counted from 1 |

A second text file says which bones make up a part of the body, between `beginsegment` and `endsegment`. The description uses the ending `.dat`; `.phd` comes from the list of 3D Object Converter.

## Open questions and notes

The description speaks only of "the musculoskeletal modeling software". The [guide of SIMM 7.0](https://archive.org/details/manualzilla-id-5742631) describes bone files as lists of polygons too. The two were not compared in detail.

## Sources

- Date: no source
- [Format of bone files](https://media.isbweb.org/data/delp/bones/format_of_bone_files.txt)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
