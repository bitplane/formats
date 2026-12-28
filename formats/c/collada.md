---
id: collada
name: "COLLADA"
also_known_as: ["Collaborative Design Activity", "Digital Asset Exchange", "DAE"]
kinds: ["3D model or scene", "animation"]
extensions: ["dae", "zae"]
mime_types: ["model/vnd.collada+xml"]
platforms: ["any"]
developers: ["Sony Computer Entertainment", "Khronos Group"]
first_released: "2004"
date_basis: "sourced: the first release, October 2004"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1209"]
  wikidata: ["Q603967"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# COLLADA

COLLADA is an XML format to carry 3D scenes between programs. Sony Computer Entertainment started it, and it became a standard of the Khronos Group and later of ISO (ISO/PAS 17506). It can hold meshes, skeletons, animation, materials with shader code, cameras, lights and physics.

## How to recognise it

An XML file with the root element `COLLADA`, a `version` such as `1.4.1` and a namespace that begins with `http://www.collada.org/`. A `.zae` file is a zip archive.

## Versions and variants

Versions 1.4 and 1.5 are the common ones. 1.5 adds, among other things, exact curves and surfaces and the zip form `.zae`.

## What opens it

| Program | What it does |
|---|---|
| assimp | reads versions 1.3, 1.4 and 1.5 and zip files |
| three.js | has a reader for web pages |
| pycollada | a Python library that reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [COLLADASchema.xsd](https://github.com/KhronosGroup/COLLADA-CTS/blob/61f2a560cbb2a06ee62da8025241f6b08d06bfd9/Core/COLLADASchema.xsd): the schema of version 1.4.1, with comments, in the test suite that Khronos published
- [ColladaParser.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Collada/ColladaParser.cpp) of assimp
- [ColladaParser.js](https://github.com/mrdoob/three.js/blob/0fe7e6bb91025073059da5e532e569a2e0f377a0/examples/jsm/loaders/collada/ColladaParser.js) of three.js
- [COLLADA, at Wikipedia](https://en.wikipedia.org/wiki/COLLADA): history and versions
- The specifications of 1.4 and 1.5 are at www.khronos.org (`/files/collada_spec_1_4.pdf` and `collada_spec_1_5.pdf`). They were not opened for this page.

## Samples

- [Test files of assimp](https://github.com/assimp/assimp/tree/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/test/models/Collada), for example `COLLADA.dae`, `Cinema4D.dae` and `cameras.dae` (not opened)

## Original software

- [OpenCOLLADA 1.6.68](https://github.com/KhronosGroup/OpenCOLLADA/releases/tag/v1.6.68), November 2018, open source, with exporters for 3ds Max and Maya

It was not opened for this page.

## Related formats

- [glTF](../g/gltf.md) is the later format of the Khronos Group, made for delivery and not for exchange.
- [FBX](../f/fbx.md) is the closed format for the same task.

## Technical specification

**Order.** After `asset`, the file has libraries: `library_geometries`, `library_materials`, `library_effects`, `library_images`, `library_controllers`, `library_animations`, `library_visual_scenes` and others. Everything has an `id`; other places refer to it with `#` and that name. `scene` at the end picks the scene to show.

**Units and axes.** `asset` has `unit`, with the length in metres (1 if it is missing), and `up_axis`: `X_UP`, `Y_UP` or `Z_UP`. `Y_UP` is meant if it is missing. All three are right-handed.

**Meshes.** The numbers are in `source` elements. Each has a `float_array` and an `accessor` that says how many of them make one value. `triangles`, `polylist`, `polygons` and others hold the faces. Their `input` elements name a source, its meaning (`VERTEX`, `NORMAL`, `TEXCOORD`) and an `offset`. The list `p` then has, for each corner, as many indexes as there are offsets, counted from 0. In a `polylist`, `vcount` gives the number of corners of each polygon. Only `polygons` can have holes, in `ph`.

**Nodes.** `node` elements form a tree. Each may have `matrix`, `translate`, `rotate`, `scale`, `skew` and `lookat`, applied in the order of the file. `matrix` has 16 numbers, row by row. `rotate` has an axis and an angle in degrees.

**Skins.** In `vertex_weights`, `vcount` gives the number of joints for each corner and `v` the pairs of joint and weight. Joint −1 stands for the shape before it was bound.

**Transparency.** `opaque` tells how to read `transparent`. In 1.4.1 the choices are `A_ONE` (alpha 1 is solid; this is the default) and `RGB_ZERO` (black is solid). assimp also knows `A_ZERO` and `RGB_ONE`.

**Zip form.** `manifest.xml` in the archive has an element `dae_root` with the name of the main file.

## Open questions and notes

- The part on `.zae` comes from the reader in assimp only. If there is no manifest, it takes the first `.dae` file.
- What 1.5 changed was not compared in its schema.

## Sources

- Date: <https://en.wikipedia.org/wiki/COLLADA>
- [COLLADASchema.xsd](https://github.com/KhronosGroup/COLLADA-CTS/blob/61f2a560cbb2a06ee62da8025241f6b08d06bfd9/Core/COLLADASchema.xsd)
- [ColladaParser.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Collada/ColladaParser.cpp)
- [ColladaParser.js](https://github.com/mrdoob/three.js/blob/0fe7e6bb91025073059da5e532e569a2e0f377a0/examples/jsm/loaders/collada/ColladaParser.js)
- [COLLADA, at Wikipedia](https://en.wikipedia.org/wiki/COLLADA)
