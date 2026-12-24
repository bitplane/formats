---
id: indexed-3d-scene-layer-i3s
name: "Indexed 3D Scene Layer (I3S, SLPK)"
also_known_as: ["Esri scene layer package", "I3S", "SLPK"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["slpk"]
mime_types: []
platforms: []
developers: ["Esri", "Open Geospatial Consortium"]
first_released: "2017"
date_basis: "The OGC took it over as a Community Standard in September 2017 ([repository of the specification](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/README.md)); Esri used it before that"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date of the first release"]
---

# Indexed 3D Scene Layer (I3S, SLPK)

I3S streams very large 3D maps – cities, terrain meshes, building models, point clouds – to a viewer in small pieces. The scene is a tree of nodes. Each node has a box around it and carries its part of the mesh; the closer the viewer comes, the deeper it goes into the tree. Structure is JSON, meshes are small binary buffers and textures are ordinary pictures.

The same tree is served over the web by a scene server or packed into one file, the scene layer package `.slpk`.

## How to recognise it

- An `.slpk` file is a ZIP archive that contains `3dSceneLayer.json.gz` at the top and folders `nodes` and `nodepages`. The last entry is often `@specialIndexFileHASH128@`.

## Versions and variants

| Version | Used for |
|---|---|
| 1.6 | 3D objects, integrated meshes, points: one document for each node |
| 1.7 to 1.10 | the same and buildings: nodes in pages of many, compressed meshes |
| 2.0, 2.1 | point clouds, with another layout that is not described here |

- The OGC's own numbers run separately: its versions 1.0 to 1.3 are the documents 17-014r5 to 17-014r9.

## What opens it

| Program | What it does |
|---|---|
| ArcGIS Pro and other Esri programs | make and show the layers |
| loaders.gl | open-source JavaScript library that reads services and packages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/README.md) by Esri; for this page above all [3D object layers 1.10](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/3Dobject_ReadMe.md), [geometry buffer](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/geometryBuffer.cmn.md), [index of the package](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/slpk_hashtable.cmn.md), [values of attributes](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/attributeStorageInfo.cmn.md) and the [older order of the buffer](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.6/defaultGeometrySchema.cmn.md)
- [OGC page of the standard](https://www.ogc.org/standards/i3s/)
- Reader in loaders.gl: [meshes](https://github.com/visgl/loaders.gl/blob/9b4211dc0ecd4134a1638ac0a29c5ea9008fd971/modules/i3s/src/lib/parsers/parse-i3s-tile-content.ts), [package](https://github.com/visgl/loaders.gl/blob/9b4211dc0ecd4134a1638ac0a29c5ea9008fd971/modules/i3s/src/lib/parsers/parse-slpk/parse-slpk.ts), [names of files in it](https://github.com/visgl/loaders.gl/blob/9b4211dc0ecd4134a1638ac0a29c5ea9008fd971/modules/i3s/src/lib/parsers/parse-slpk/slpk-archieve.ts)

## Samples

- The [specification](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/3Dobject_ReadMe.md) links to example layers of New York and Montreal.

## Original software

None recorded yet.

## Related formats

- [CityGML](../c/citygml.md), [glTF](../g/gltf.md)

## Technical specification

**Tree of files.** The table gives the paths as loaders.gl looks for them in a package. A service uses the same paths without the endings.

| Path in the package | Content |
|---|---|
| `3dSceneLayer.json.gz` | description of the whole layer: reference system, extent, shape of the buffers, materials |
| `nodepages/N.json.gz` | page of nodes (since 1.7) |
| `nodes/N/3dNodeIndexDocument.json.gz` | one node, for readers of version 1.6 |
| `nodes/N/geometries/0.bin.gz` | mesh |
| `nodes/N/geometries/1.draco.gz` | the same mesh, compressed with Draco |
| `nodes/N/textures/0.jpg` | texture; also `.png`, `.bin.dds.gz` and `.ktx` |
| `nodes/N/attributes/f_2/0.bin.gz` | values of one attribute for all features of the node |
| `nodes/N/shared/sharedResource.json.gz` | materials, for readers of version 1.6 |
| `statistics/f_2/0.json.gz` | statistics of an attribute |

Entries that end in `.gz` are compressed one by one with gzip.

**Index of the package.** `@specialIndexFileHASH128@` lets a reader find a file without going through the directory of the archive. It has no head, only entries of 24 bytes: 16 bytes MD5 of the path (lower case, forward slashes, none at the start) and 8 bytes, little-endian, with the position of the file's local ZIP header. The entries are sorted by the MD5, compared as two 64-bit numbers.

**Nodes.** All pages hold the same number of nodes, a power of two that the layer description gives, so node *n* is in page *n* / size. A node has its number, the numbers of its parent and children, its box, its mesh and a threshold: when it covers more of the screen than that, its children take its place.

**Box.** Centre, half sizes along three axes, and a rotation as a quaternion in the order x, y, z, w. In a layer for the whole globe the centre is longitude, latitude and height, while the rotation belongs to the Earth-centred system.

**Mesh buffer.** Numbers are little-endian. The mesh has no list of indices: each three vertices are a triangle.

| Size | Meaning |
|---|---|
| 4 | count of vertices |
| 4 | count of features |
| 12 × vertices | position, 3 floats, measured from the centre of the node's box |
| 12 × vertices | normal, 3 floats |
| 8 × vertices | texture coordinates, 2 floats |
| 4 × vertices | colour, 4 bytes red, green, blue, alpha |
| 8 × features | number of the feature, 64-bit |
| 8 × features | first and last triangle of the feature, 2 × 32-bit, the last one included |
| 8 × vertices | part of the texture that belongs to the vertex, 4 × 16-bit: smallest u and v, largest u and v, with 65535 for 1 |

This is the full order of version 1.6. Since 1.7 the layer description says for each kind of buffer which parts are there and how long the head is; parts that are not named are left out.

**Attributes.** A buffer of numbers begins with a 32-bit count; before 8-byte floats four empty bytes follow. A buffer of texts has the count, the length of all texts together, the length of each text and then the texts in UTF-8, each closed with a zero that is part of its length. A length of 0 stands for "no value".

## Open questions and notes

- The description of 1.6 puts the part of the texture last; that of the newer buffer lists it before the features. The entry in the layer description decides.
- In the description of the box one sentence has latitude before longitude, while its example and another sentence have longitude first.
- loaders.gl reads the numbers of the features as 64-bit floats, not as whole numbers.

## Sources

- [Specification](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/README.md)
- [3D object layers 1.10](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/3Dobject_ReadMe.md)
- [geometry buffer](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/geometryBuffer.cmn.md)
- [index of the package](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/slpk_hashtable.cmn.md)
- [values of attributes](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.10/attributeStorageInfo.cmn.md)
- [older order of the buffer](https://github.com/Esri/i3s-spec/blob/6cfdef9024ca1abc6c9f3b408ce941abfe287f0e/docs/1.6/defaultGeometrySchema.cmn.md)
- [OGC page of the standard](https://www.ogc.org/standards/i3s/)
- [meshes](https://github.com/visgl/loaders.gl/blob/9b4211dc0ecd4134a1638ac0a29c5ea9008fd971/modules/i3s/src/lib/parsers/parse-i3s-tile-content.ts)
- [package](https://github.com/visgl/loaders.gl/blob/9b4211dc0ecd4134a1638ac0a29c5ea9008fd971/modules/i3s/src/lib/parsers/parse-slpk/parse-slpk.ts)
- [names of files in it](https://github.com/visgl/loaders.gl/blob/9b4211dc0ecd4134a1638ac0a29c5ea9008fd971/modules/i3s/src/lib/parsers/parse-slpk/slpk-archieve.ts)
