---
id: nexus-multiresolution-model-nxs
name: "Nexus multiresolution model (NXS, NXZ)"
also_known_as: ["Nexus 3D", "Nexus 3D multiresolution mesh"]
kinds: ["3D model or scene"]
extensions: ["nxs", "nxz"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Web"]
developers: ["Visual Computing Lab, ISTI-CNR"]
first_released: "<=2012"
date_basis: "sourced limit: the source file that defines the structures carries the year 2012"
registry_ids:
  just_solve: "Nexus_3D"
  pronom: []
  wikidata: ["Q1983918"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "date"]
---

# Nexus multiresolution model (NXS, NXZ)

Nexus files hold a very large mesh or point cloud in many levels of detail, so that a program can load only the pieces it needs for the current view. The format comes from the Visual Computing Lab of ISTI-CNR in Pisa. It is used to show scans of works of art and buildings in a web browser. `.nxz` is the compressed form.

## How to recognise it

- A file begins with the bytes `20 73 78 4E` (the 32-bit number 0x4E787320).
- The head has 88 bytes.

## Versions and variants

| Ending | Pieces |
|---|---|
| `.nxs` | stored as plain arrays |
| `.nxz` | each compressed with Corto, or in older files with Meco |

A flag also allows pieces to lie in separate files next to the main one.

## What opens it

| Program | What it does |
|---|---|
| nxsview | viewer of the Nexus package |
| nxsbuild, nxscompress, nxsedit | make, compress and change the files; same package |
| nexus3d | JavaScript package for three.js, from the same project |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Structures of the head, the pieces and the textures: [dag.h](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/dag.h); kinds of values: [signature.h](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/signature.h); order of the arrays: [nexusdata.cpp](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/nexusdata.cpp)
- The same project's reader for the browser: [Mesh.js](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/nexus3d/src/Mesh.js)
- [README of the package](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/README.md)
- Just Solve: [Nexus 3D](http://fileformats.archiveteam.org/wiki/Nexus_3D)

## Samples

None recorded yet.

## Original software

- [Nexus on GitHub](https://github.com/cnr-isti-vclab/nexus)

## Related formats

- [PLY Polygon File Format](../p/ply-polygon-file-format.md) – usual source of the meshes
- [MeshLab project (MLP, MLB)](../m/meshlab-project.md) – project file of another program from the same laboratory

## Technical specification

Numbers are little-endian. The file has a head, a list of nodes, a list of patches, a list of textures, and then the data.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x4E787320 |
| 4 | 4 | version |
| 8 | 8 | count of vertices at full detail |
| 16 | 8 | count of faces at full detail; 0 for a point cloud |
| 24 | 16 | vertex attributes: eight pairs of kind of number and count of numbers |
| 40 | 16 | face attributes: eight such pairs |
| 56 | 4 | flags: 1 textures of the newer kind, 2 Meco compression, 4 Corto compression, 8 data in separate files |
| 60 | 4 | count of nodes |
| 64 | 4 | count of patches |
| 68 | 4 | count of textures |
| 72 | 16 | sphere around the model: centre and radius, 4 floats |

The vertex attributes are, in order, position, normal, colour, texture coordinate and four free ones; the face attributes index, normal, colour, texture coordinate and four free ones. Kinds of numbers: 0 none, 1 signed byte, 2 byte, 3 signed 16-bit, 4 16-bit, 5 signed 32-bit, 6 32-bit, 7 float, 8 double. An attribute with kind 0 is not in the file.

**Node**, 44 bytes: a piece of the mesh at one level of detail.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of its data, in units of 256 bytes |
| 4 | 2 | count of vertices |
| 6 | 2 | count of faces |
| 8 | 4 | error, a length in the units of the model |
| 12 | 8 | cone that holds the normals, 4 signed 16-bit numbers |
| 20 | 16 | sphere, centre and radius, 4 floats |
| 36 | 4 | radius of a tighter sphere |
| 40 | 4 | number of its first patch |

The last node is empty and only closes the list: its data place and first patch mark the end for the node before it.

**Patch**, 12 bytes: number of the node that shows the same area in more detail; end of the patch in the node's list of triangles (it starts where the patch before it ends); number of the texture, or 0xFFFFFFFF. The nodes and patches together are a graph without circles. The roots come first in the list of nodes.

**Texture**, 68 bytes: place of its data in units of 256 bytes, and a matrix of 16 floats. The data is an ordinary picture file, and the entry after it tells where it ends.

**Data of a node** without compression, one array after the other: positions (3 floats), texture coordinates (2 floats), normals (3 signed 16-bit numbers), colours (4 bytes), then the triangles as three 16-bit vertex numbers, counted within the node.

## Open questions and notes

- Both readers that were opened belong to the same project. Just Solve names MeshLab and three.js as programs that can use the files; a search on GitHub found no independent reader.
- The compressed streams of Corto and Meco are not described here.

## Sources

- Date: <https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/dag.h>
- [dag.h](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/dag.h)
- [signature.h](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/signature.h)
- [nexusdata.cpp](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/src/common/nexusdata.cpp)
- [Mesh.js](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/nexus3d/src/Mesh.js)
- [README of the package](https://github.com/cnr-isti-vclab/nexus/blob/eff556347f9e79d98130265796d7c1c242824b3c/README.md)
- [Nexus 3D](http://fileformats.archiveteam.org/wiki/Nexus_3D)
