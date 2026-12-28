---
id: alice-vfb
name: "Alice 2 model (VFB, VFT, BIN)"
also_known_as: ["Alice world", "Alice object", "vertices.bin", "indices.bin"]
kinds: ["3D model or scene"]
extensions: ["vfb", "vft", "bin", "a2w", "a2c"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Carnegie Mellon University"]
first_released: "<=2005"
date_basis: "sourced limit: [version 3.40 of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html), 22 April 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Alice 2 model (VFB, VFT, BIN)

The 3D shapes of Alice 2, a free program from Carnegie Mellon University that teaches programming with 3D worlds. Alice keeps a shape in a pair of files, `vertices.bin` and `indices.bin`, inside its worlds (`.a2w`) and objects (`.a2c`). It can also read and write a single file for a shape, `.vfb`.

## How to recognise it

- `.a2w` and `.a2c` are ZIP files. The first file in a world is `elementCountHint.txt`; every part has an `elementData.xml`.
- `vertices.bin` begins with its version, 1, 2 or 3, high byte first. `indices.bin` begins with 1 or 2 in the same way.
- `.vfb` begins with the version 1, low byte first: `01 00 00 00`.

## Versions and variants

- `.vfb`: vertices and faces in one binary file
- `.vft`: the same as text, by the list of 3D Object Converter. The code of Alice 2 was not seen to use it.
- `vertices.bin` and `indices.bin`: the pair inside worlds and objects

## What opens it

| Program | What it does |
|---|---|
| [Alice 2](https://github.com/TheAliceProject/alice2/tree/412e390bed9e5327b45c172d3f17f72990727c26) (free, source code public) | its own program |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | reads and writes `.vfb` and `.vft`, and reads the `.bin` files, [since version 3.40](http://3dconverter.synology.me/3doc/history-h.html) |

## Documentation

- [VFB.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/scenegraph/io/VFB.java): the code for `.vfb`
- [VertexGeometry.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/scenegraph/VertexGeometry.java): `vertices.bin`
- [IndexedTriangleArray.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/scenegraph/IndexedTriangleArray.java): `indices.bin`
- [Element.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/core/Element.java): worlds and objects
- [TrID definitions, A](https://mark0.net/soft-trid-deflist.html): "Alice 2 World", from 27 files

## Samples

- [Example worlds](https://github.com/TheAliceProject/alice2/tree/412e390bed9e5327b45c172d3f17f72990727c26/Required/exampleWorlds) (`.a2w`)
- [Amusement park objects](https://github.com/TheAliceProject/alice2/tree/412e390bed9e5327b45c172d3f17f72990727c26/Required/gallery/English/Amusement%20Park) (`.a2c`)

## Original software

- [Alice 2](https://github.com/TheAliceProject/alice2/tree/412e390bed9e5327b45c172d3f17f72990727c26), source code, objects and worlds of the current version
- [Alice 0.9.711 beta](https://archive.org/details/alice-0.9.711-beta), Windows, July 1997, the oldest public version. Whether it used these files is not known. It was not opened for this page.

## Related formats

None known.

## Technical specification

`.vfb`, low byte first:

- whole number of 4 bytes: version, 1
- number of vertices; for each vertex eight floats of 4 bytes: position, normal and texture point
- number of faces, number of indices, and vertices per face. If the last is 0, each face gives its own number.
- the indices, 4 bytes each. Alice writes three for each face, in reversed order.

`vertices.bin`, high byte first:

- version, then the number of vertices
- version 1: each vertex has a position, a normal and a texture point, all as doubles
- versions 2 and 3: each vertex begins with a number that says what follows, as a sum of 1 position, 2 normal, 4 colour, 8 colour of the highlight, 16 texture point
- position and normal are doubles in every version. Colours, with alpha, and the texture point are floats in version 3 and doubles in version 2.

`indices.bin`, high byte first: version 1 has the number of faces, the vertices per face and the indices. Version 2 has the number of indices and the indices.

## Open questions and notes

- Alice's own site refuses automated readers, so the setup program is not linked from there. The [source code](https://github.com/TheAliceProject/alice2/tree/412e390bed9e5327b45c172d3f17f72990727c26) names its address.

## Sources

- [VFB.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/scenegraph/io/VFB.java)
- [VertexGeometry.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/scenegraph/VertexGeometry.java)
- [IndexedTriangleArray.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/scenegraph/IndexedTriangleArray.java)
- [Element.java](https://github.com/TheAliceProject/alice2/blob/412e390bed9e5327b45c172d3f17f72990727c26/src/main/java/edu/cmu/cs/stage3/alice/core/Element.java)
- [TrID definitions, A](https://mark0.net/soft-trid-deflist.html)
