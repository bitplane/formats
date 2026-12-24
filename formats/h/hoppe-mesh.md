---
id: hoppe-mesh
name: "Hoppe mesh (M)"
also_known_as: ["Mesh", "GMesh"]
kinds: ["3D model or scene"]
extensions: ["m"]
mime_types: []
platforms: []
developers: ["Hugues Hoppe"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["first released", "samples"]
---

# Hoppe mesh (M)

A text format for meshes from Hugues Hoppe's research on simplifying surfaces. Any point, face, corner or edge can carry extra values.

## How to recognise it

There is no mark. Most lines start with `Vertex` or `Face`, followed by a number.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Mesh processing library | Hoppe's programs for meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Hugues Hoppe: description of the format, at the end of the source file](https://github.com/hhoppe/Mesh-processing-library/blob/82c639cde751839f8ac487807b63bcbc20d31b03/libHh/GMesh.h)
- [Hugues Hoppe: the reader and writer](https://github.com/hhoppe/Mesh-processing-library/blob/82c639cde751839f8ac487807b63bcbc20d31b03/libHh/GMesh.cpp)
- [Hugues Hoppe: overview of the programs and their files](https://github.com/hhoppe/Mesh-processing-library/blob/82c639cde751839f8ac487807b63bcbc20d31b03/progs/README.md)

## Samples

None recorded yet.

## Original software

- [Mesh processing library](https://github.com/hhoppe/Mesh-processing-library)

## Related formats

None known.

## Technical specification

Each record is one line:

| Line | Meaning |
|---|---|
| `Vertex v x y z` | a point with its number |
| `Face f v1 v2 v3 ...` | a face with its number and its corners |
| `Corner v f` | values for the corner of face f at point v |
| `Edge v1 v2` | values for the edge between two points |
| `#` | a comment |

Points and faces are counted from 1. Any of the four can end with `{ }`, which holds the extra values with one space between them:

- `key=value`
- `key="text"`
- `key=(numbers)`
- `key` alone

Common keys are `normal`, `rgb`, `uv`, `matid` (number of the material) and, on an edge, `sharp`.

## Open questions and notes

A mesh that changes between two shapes also has the keys `Opos`, `Onormal`, `Orgb` and `Ouv` for the older shape.

Hoppe's programs have two more formats of their own: progressive meshes (`.pm`) and streams of plain geometry (`.a3d`). This page doesn't cover them.

A search for another reader found none.

## Sources

- [Hugues Hoppe: description of the format, at the end of the source file](https://github.com/hhoppe/Mesh-processing-library/blob/82c639cde751839f8ac487807b63bcbc20d31b03/libHh/GMesh.h)
- [Hugues Hoppe: the reader and writer](https://github.com/hhoppe/Mesh-processing-library/blob/82c639cde751839f8ac487807b63bcbc20d31b03/libHh/GMesh.cpp)
- [Hugues Hoppe: overview of the programs and their files](https://github.com/hhoppe/Mesh-processing-library/blob/82c639cde751839f8ac487807b63bcbc20d31b03/progs/README.md)
