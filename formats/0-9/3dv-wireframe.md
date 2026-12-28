---
id: 3dv-wireframe
name: "3DV wireframe text"
also_known_as: ["3DV data"]
kinds: ["3D model or scene", "vector"]
extensions: ["3dv"]
mime_types: []
platforms: ["DOS"]
developers: ["Oscar García"]
first_released: "<=1991"
date_basis: "sourced limit: the [manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1) dates its first version for DOS to 26 September 1991 and names a 3DV of 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["second reader"]
---

# 3DV wireframe text

Lines in space for 3DV, a small DOS program that turns a wireframe on the screen. The file is a list of points and a list of pen moves between them.

## How to recognise it

Text without a mark. The first line is a single whole number N. After N lines with three numbers comes a line with one number M and then M lines with two whole numbers.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [3DV](https://web.unbc.ca/~garcia/softw/note3dv.htm) (DOS) | the original program |
| [snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c) (C, part of NEMO) | writes it from star positions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1): describes the layout with an example
- [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c), a writer

## Samples

- [`SHUTTLE.3DV`](https://github.com/yyl-20020115/fmslogo-unicode/blob/3b577904edc20fcc0f61552bf7f31b4ede905a38/Examples/3d/SHUTTLE.3DV) (21,302 bytes), a space shuttle from the examples of FMSLogo. It is text with the layout described above

## Original software

[3DV](https://web.unbc.ca/~garcia/softw/) by Oscar García, still offered on his page. It was not run.

## Related formats

- [AcroSpin data (ACD)](../a/acrospin-acd.md), [ViewWld points and lines](../v/viewwld-wld.md) and [x3d wireframe text](../x/x3d-wireframe.md), written by the same tool

## Technical specification

| Lines | Content |
|---|---|
| 1 | N, the number of points |
| N | x y z of a point |
| 1 | M, the number of pen moves |
| M | number of a point, colour |

Points are counted from 1. Colour 0 lifts the pen: it goes to the point and draws nothing. Any other colour draws a line from the last point to this one. What the numbers look like depends on the screen.

A single dot needs two lines: `i 0` and `i colour`.

## Open questions and notes

- The author's notes name a package of tools and examples, `3dkit1.zip`, in the graphics folder of the SimTel archive. It was not opened.
- The manual of snap3dv says that the 3DV of 1988 runs out of memory at about 1500 points.

## Sources

- [Notes on 3DV](https://web.unbc.ca/~garcia/softw/note3dv.htm)
- [NEMO: snap3dv.1](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1), [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c)
