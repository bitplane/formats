---
id: acrospin-acd
name: "AcroSpin data (ACD)"
also_known_as: ["Acrospin wireframe"]
kinds: ["3D model or scene", "vector"]
extensions: ["acd"]
mime_types: []
platforms: ["DOS"]
developers: ["David Parker"]
first_released: "<=1990"
date_basis: "sourced limit: the program is named in Dr. Dobb's Journal, February 1990. The [manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1) dates its support for the format to 10 October 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "original software"]
---

# AcroSpin data (ACD)

Points and lines in space for AcroSpin, a DOS program that shows wireframes. Several programs for mathematics wrote it, among them Fractint and Surface Evolver.

## How to recognise it

A text with a line that begins with `PointList` or `EndpointList` and names the columns. Later there is mostly a line that begins with `LineList`. Capitals differ from writer to writer.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [Iterated Dynamics](https://github.com/LegalizeAdulthood/iterated-dynamics/blob/1874ec377bdb8a62119aaf9975b1444bf087d478/libid/geometry/line3d.cpp) (C++), and Fractint before it | writes it from 3D pictures of fractals |
| [snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c) (C, part of NEMO) | writes points only |
| [acro.cmd](https://github.com/squall321/KooSurfaceEvolver/blob/1f805ba1d024699cc5a7ef4eb84ee32db7ba00e9/examples/workshop/fe/acro.cmd) (script for Surface Evolver) | writes the edges of a surface |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1): the form with points only
- [acro.cmd](https://github.com/squall321/KooSurfaceEvolver/blob/1f805ba1d024699cc5a7ef4eb84ee32db7ba00e9/examples/workshop/fe/acro.cmd) and [line3d.cpp](https://github.com/LegalizeAdulthood/iterated-dynamics/blob/1874ec377bdb8a62119aaf9975b1444bf087d478/libid/geometry/line3d.cpp): two writers of the form with lines
- [Derive User Group Newsletter 24](https://archive.org/details/Derive_User_Group_Newsletter_24) (December 1996): Josef Böhm on ACD, his tool that writes these files from formulas of the program Derive
- [Derive User Manual, version 3](https://archive.org/details/deriveusermanual0000unse): how Derive saves a 3D plot as an AcroSpin file (book to borrow; only the search result was read)

## Samples

None recorded yet.

## Original software

AcroSpin itself was not found. The items of the Internet Archive were searched by title and maker, and the text of its books and magazines.

A program that writes the files:

- [Derive 3.14](https://archive.org/details/derive314cas) (1996, DOS). It was not opened for this page.

## Related formats

- [3DV wireframe text](../0-9/3dv-wireframe.md), [ViewWld points and lines](../v/viewwld-wld.md) and [x3d wireframe text](../x/x3d-wireframe.md), written by the same tool
- [F&C ACD picture](../f/f-and-c-acd.md), another file with this ending
- [Surface Evolver datafile](../s/surface-evolver-datafile.md)

## Technical specification

A list begins with its name and the names of its columns. The rows follow, with spaces between the values, up to the next command.

| List | Columns seen |
|---|---|
| `Pointlist` | `X Y Z Color Layer` |
| `EndpointList` | `X Y Z Name`, or `Name X Y Z` |
| `LineList` | `From To`, or `From To Color Layer` |

snap3dv uses `Pointlist` for single dots. The points of an `EndpointList` have names, and `LineList` joins two names by a line.

An example in the manner of Fractint:

```
Set Layer 1
Set Color 2
EndpointList X Y Z Name
-1.0000 0.5000 0.1000 R0C0
-0.9000 0.5000 0.2000 R0C1

LineList From To
R0C0 R0C1
```

`Set Color` and `Set Layer` hold for what follows. A line that begins with `--` is a comment.

## Open questions and notes

- The manual of snap3dv names AcroTran, a DOS program that turns a binary form of AutoCAD into this one. The manual calls that form DCX.
- This rests on writers alone. No reader was found.
- Still to find: a copy and the manual of AcroSpin. MathWare sold it in 1995 for 30 dollars. The author later let the Derive User Group give it to its members, with the files of newsletter 24
- Still to find: the other commands of the format

## Sources

- [NEMO: snap3dv.1](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1), [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c)
- [Iterated Dynamics: line3d.cpp](https://github.com/LegalizeAdulthood/iterated-dynamics/blob/1874ec377bdb8a62119aaf9975b1444bf087d478/libid/geometry/line3d.cpp)
- [acro.cmd for Surface Evolver](https://github.com/squall321/KooSurfaceEvolver/blob/1f805ba1d024699cc5a7ef4eb84ee32db7ba00e9/examples/workshop/fe/acro.cmd)
- [Derive User Group Newsletter 24](https://archive.org/details/Derive_User_Group_Newsletter_24)
- [Dr. Dobb's Journal, February 1990: letter on AcroSpin](https://archive.org/details/dr-dobbs-journal-161-vol-15-no-2-1990-02)
- [The AMATYC Review, 1995-96: advertisement of MathWare](https://archive.org/details/micro_IA41153347_0140)
- [Derive User Manual, version 3](https://archive.org/details/deriveusermanual0000unse)
