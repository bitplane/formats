---
id: freecad-mesh-kernel-bms
name: "FreeCAD mesh kernel (BMS)"
also_known_as: ["BMS", "mesh kernel"]
kinds: ["3D model or scene"]
extensions: ["bms"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["FreeCAD project"]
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
needs: ["samples", "original software"]
---

# FreeCAD mesh kernel (BMS)

A direct copy of a triangle mesh as FreeCAD's mesh tools keep it in memory, with the neighbours of each triangle.

## How to recognise it

The number `A0B0C0D0` (hexadecimal) in the first four bytes, in either byte order, then the number `00010000`. From byte 8 on there are 256 bytes of text that repeat `MESH-` and end with a line feed.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FreeCAD | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FreeCAD: the code that reads and writes it](https://github.com/FreeCAD/FreeCAD/blob/6224d5dc5bbd522d8ba210bceec5cff20faf94d7/src/Mod/Mesh/App/Core/MeshKernel.cpp)

## Samples

None recorded yet.

## Original software

- [FreeCAD](https://www.freecad.org/)

## Related formats

- [BMS mesh (Silkroad Online)](../s/silkroad-bms.md): an unrelated format with the same ending

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark, A0B0C0D0 |
| 4 | 4 | version, 00010000 |
| 8 | 256 | filler text |
| 264 | 4 | number of points |
| 268 | 4 | number of triangles |
| 272 | 12 each | the points: x, y and z as floats |
|  | 24 each | the triangles |
|  | 24 | box around the mesh: least x, greatest x, least y, greatest y, least z, greatest z, as floats |

A triangle is six 32-bit numbers. The first three are its corners, counted from 0. The other three are the triangles on the other side of its edges, or `FFFFFFFF` where there is none.

The byte order is that of the computer that wrote the file. The reader compares the mark both ways round and swaps if needed.

## Open questions and notes

Files from older versions have no mark and start with the counts. The reader knows two sorts of them, one of which also has a list of edges.

Which FreeCAD version first wrote the present form wasn't looked up.

## Sources

- [FreeCAD: the code that reads and writes it](https://github.com/FreeCAD/FreeCAD/blob/6224d5dc5bbd522d8ba210bceec5cff20faf94d7/src/Mod/Mesh/App/Core/MeshKernel.cpp)
