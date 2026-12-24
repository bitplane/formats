---
id: horde3d-geometry-and-animation
name: "Horde3D geometry and animation (GEO, ANIM)"
also_known_as: ["H3DG", "H3DA"]
kinds: ["3D model or scene"]
extensions: ["geo", "anim"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Horde3D team"]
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

# Horde3D geometry and animation (GEO, ANIM)

The two binary files of the free 3D engine Horde3D. A `.geo` file has the points and triangles of a model, an `.anim` file the movements of its parts. The program ColladaConv makes them from COLLADA files.

## How to recognise it

| Bytes at the start | File |
|---|---|
| `48 33 44 47` ("H3DG") | geometry |
| `48 33 44 41` ("H3DA") | animation |

The version follows as a 32-bit number: 5 for geometry, 2 or 3 for animation.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Horde3D | the engine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Horde3D: description of its formats](https://github.com/horde3d/Horde3D/blob/d00b03feab3b98148bd468dfe6c41726734a333a/Horde3D/Docs/html/_formats.html)
- [Horde3D: the code that loads geometry](https://github.com/horde3d/Horde3D/blob/d00b03feab3b98148bd468dfe6c41726734a333a/Horde3D/Source/Horde3DEngine/egGeometry.cpp)
- [Horde3D: the code that loads animation](https://github.com/horde3d/Horde3D/blob/d00b03feab3b98148bd468dfe6c41726734a333a/Horde3D/Source/Horde3DEngine/egAnimation.cpp)

## Samples

None recorded yet.

## Original software

- [Horde3D](http://www.horde3d.org/)

## Related formats

- [Geom (Paul Bourke)](../g/geom-paul-bourke.md): another format with a similar ending

## Technical specification

Numbers are little-endian; whole numbers have 32 bits.

**Geometry.** After mark and version:

1. The number of joints, and for each a matrix of 16 floats that undoes its resting place.
2. The number of streams and the number of vertices.
3. The streams. Each has its kind, the size of one element, and the elements of all vertices.
4. The number of indices, and the indices.
5. The number of morph targets, and the targets.

| Kind | Element | Size |
|---|---|---|
| 0 | position, 3 floats | 12 |
| 1 | normal, 3 signed 16-bit numbers, 32767 is 1.0 | 6 |
| 2 | tangent, like the normal | 6 |
| 3 | second tangent, like the normal | 6 |
| 4 | four joint numbers, one byte each | 4 |
| 5 | four weights, one byte each, 255 is 1.0 | 4 |
| 6 | texture position, 2 floats | 8 |
| 7 | second texture position, 2 floats | 8 |

A **morph target** has a 256-byte name, the number of vertices that change and their numbers, then a number of streams. Its streams have the kinds 0 to 3, with the difference to the original as floats.

**Animation.** After mark and version come the number of moving parts and the number of frames. Each part has a 256-byte name. In version 3 a byte follows; if it isn't 0 the part stays still and has one frame only. A frame is a rotation (quaternion x, y, z, w), a position and a scale, together 10 floats.

## Open questions and notes

The engine skips streams of a kind that it doesn't know.

The documentation describes the version of the engine it comes with. Older version numbers of the geometry were not looked into.

## Sources

- [Horde3D: description of its formats](https://github.com/horde3d/Horde3D/blob/d00b03feab3b98148bd468dfe6c41726734a333a/Horde3D/Docs/html/_formats.html)
- [Horde3D: the code that loads geometry](https://github.com/horde3d/Horde3D/blob/d00b03feab3b98148bd468dfe6c41726734a333a/Horde3D/Source/Horde3DEngine/egGeometry.cpp)
- [Horde3D: the code that loads animation](https://github.com/horde3d/Horde3D/blob/d00b03feab3b98148bd468dfe6c41726734a333a/Horde3D/Source/Horde3DEngine/egAnimation.cpp)
