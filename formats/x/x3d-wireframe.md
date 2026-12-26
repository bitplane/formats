---
id: x3d-wireframe
name: "x3d wireframe text"
also_known_as: ["x3d 2.2 data"]
kinds: ["3D model or scene", "vector"]
extensions: []
mime_types: []
platforms: ["Unix", "X Window System"]
developers: []
first_released: "<=1996"
date_basis: "sourced limit: the [manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1) dates its support for version 2.2 to 10 January 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["documentation", "developer", "samples"]
---

# x3d wireframe text

Points and lines for x3d, an old viewer of wireframes for the X Window System. It has nothing to do with the later web standard X3D.

## How to recognise it

Text without a mark. The first line has two whole numbers NP and NS. Then come NP lines with three numbers and NS lines with two whole numbers.

## Versions and variants

- The manual of snap3dv speaks of a "new" format of version 2.2. The older one isn't described.

## What opens it

| Program | What it does |
|---|---|
| [snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c) (C, part of NEMO) | writes points as lines of no length |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [3DV wireframe text](../0-9/3dv-wireframe.md), [AcroSpin data (ACD)](../a/acrospin-acd.md) and [ViewWld points and lines](../v/viewwld-wld.md), written by the same tool

## Technical specification

| Lines | Content |
|---|---|
| 1 | number of points, number of lines |
| NP | x y z of a point |
| NS | the two points that a line joins |

The writer counts the points from 0.

## Open questions and notes

- The manual names no ending and doesn't say from which number the points count.
- Still to find: the source of x3d

## Sources

- [NEMO: snap3dv.1](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1), [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c)
