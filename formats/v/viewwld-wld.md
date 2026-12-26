---
id: viewwld-wld
name: "ViewWld points and lines"
also_known_as: []
kinds: ["3D model or scene", "vector"]
extensions: ["wld"]
mime_types: []
platforms: ["SunOS"]
developers: []
first_released: "<=1991"
date_basis: "sourced limit: the [manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1) dates its support for the format to 11 October 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["developer", "samples", "software that opens it"]
---

# ViewWld points and lines

A list of pen moves in space for ViewWld, a viewer for Sun workstations.

## How to recognise it

Text without a mark: each line has three numbers and then 0, 1 or 2.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c) (C, part of NEMO) | writes points |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [3DV wireframe text](../0-9/3dv-wireframe.md), [AcroSpin data (ACD)](../a/acrospin-acd.md) and [x3d wireframe text](../x/x3d-wireframe.md), written by the same tool
- [WLD world (REND386, AVRIL)](../r/rend386-wld.md) and [Morfit WorldBuilder world](../m/morfit-worldbuilder-wld.md), other files with this ending

## Technical specification

Each line is: x, y, z, command.

| Command | Meaning |
|---|---|
| 0 | move there without drawing |
| 1 | draw a line to the point |
| 2 | draw a dot |

There is no head and no count.

## Open questions and notes

- The ending comes from the name of the mode in snap3dv.
- Still to find: maker of ViewWld

## Sources

- [NEMO: snap3dv.1](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1), [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c)
