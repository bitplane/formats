---
id: simm-bone-file
name: "SIMM bone file"
also_known_as: ["SIMM polyhedron"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["phd", "dat"]
mime_types: []
platforms: ["IRIX", "Windows"]
developers: ["MusculoGraphics"]
first_released: "<=1996"
date_basis: "sourced limit: bone files of February 1996 at the International Society of Biomechanics"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# SIMM bone file

Surfaces of bones for SIMM, a program that models muscles and joints.

## How to recognise it

Plain text without a signature. The first line has two numbers, the vertices and the polygons. The lines of the vertices have six numbers.

## Versions and variants

SIMM 2.0 loads bone files of three kinds, by its [install notes](http://web.archive.org/web/20010501115511/http://www.musculographics.com:80/download/SIMM2.0.1InstallNotes.txt): binary, the old text form, and a new text form with a bounding box and normals of the vertices.

## What opens it

| Program | What it does |
|---|---|
| SIMM (closed) | the program itself |
| 3D Object Converter (Windows, closed) | reads `.phd`, by its list |

## Documentation

- [Format of bone files](https://media.isbweb.org/data/delp/bones/format_of_bone_files.txt), in the data archive of the International Society of Biomechanics
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [SIMM 7.0, user guide](https://archive.org/details/manualzilla-id-5742631), Motion Analysis Corporation and MusculoGraphics, 2013: chapter 3 on the input files, chapter 4 on the program Norm, which prepares bone files
- [SIMM 4.0 User Guide](http://web.archive.org/web/20060512074355/http://www.musculographics.com/download/SIMM4.0UserGuide.pdf) and [SIMM 6.0 User Guide](http://web.archive.org/web/20121202083940/http://www.musculographics.com:80/download/SIMM6.0UserGuide.pdf), saved from the maker's site. They were not read for this page.

## Samples

- [Bones of the lower limb](https://media.isbweb.org/data/delp/bones/): pelvis, femur, tibia, fibula, patella, talus and foot as text files, by Scott Delp ([page about them](https://www.isbweb.org/resources/data-resources/143-musculoskeletal-models/516-3d-lower-limb))
- [unit_bones.tar.Z](http://web.archive.org/web/20010716234051/http://www.musculographics.com:80/download/unit_bones.tar.Z), bones from the maker of SIMM, saved in 2001. It was not opened for this page.

## Original software

Saved from the maker's site. SIMM needs a password from the maker.

- [SIMM 2.0.1](http://web.archive.org/web/20020215161512/http://www.musculographics.com:80/download/simm-2.0.1.tar.Z), a tar archive for IRIX 6.2 or higher
- [SIMM 4.1.1](http://web.archive.org/web/20060512074445/http://www.musculographics.com/download/InstallSIMM4.1.1.ex_), an installer for Windows

None of them was opened for this page.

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

- Date: [Bones of the lower limb](https://media.isbweb.org/data/delp/bones/), files dated 28 February 1996
- [Format of bone files](https://media.isbweb.org/data/delp/bones/format_of_bone_files.txt)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [Bones of the lower limb](https://www.isbweb.org/resources/data-resources/143-musculoskeletal-models/516-3d-lower-limb)
- [SIMM download page, June 1997](http://web.archive.org/web/19970601094444/http://www.musculographics.com:80/download.htm), archived copy
- [Install notes of SIMM 2.0.1](http://web.archive.org/web/20010501115511/http://www.musculographics.com:80/download/SIMM2.0.1InstallNotes.txt), archived copy
