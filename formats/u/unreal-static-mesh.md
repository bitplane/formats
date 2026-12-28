---
id: unreal-static-mesh
name: "Unreal Engine static mesh"
also_known_as: ["StaticMesh"]
kinds: ["3D model or scene"]
extensions: ["usx", "upk", "uasset"]
mime_types: []
platforms: ["Windows"]
developers: ["Epic Games"]
first_released: "<=2005"
date_basis: "sourced limit: the date of a forum topic with such a package"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Unreal Engine static mesh

A mesh without bones, used in games made with the Unreal Engine for buildings, rocks, furniture and the like. It is not a file of its own but an object of the class `StaticMesh` in a package file, next to textures and other objects. This page describes the object as it was stored in the times of the second and third engine.

Textures of the same packages: [Unreal texture (UTX)](../u/unreal-texture.md), [Unreal Engine Texture2D](../u/unreal-engine-texture2d.md). Moving models can be exported as [ActorX skeletal mesh and animation (PSK, PSA)](../a/actorx-psk-psa.md).

## How to recognise it

The class name `StaticMesh` in the table of the package. The data of the object have no mark.

## Versions and variants

| Engine | What is different |
|---|---|
| 2 | sections of 14 bytes, position and normal together, texture coordinates in streams of their own |
| Unreal Championship 2 | as 2, but the last field of a section means something else |
| 3 | several levels of detail, packed normals, later also half-precision texture coordinates; the layout changed many times with the version of the package |

## What opens it

| Program | What it does |
|---|---|
| UE Viewer (umodel) | shows the meshes of many games and exports them |
| Game Extractor | shows them for some games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- UE Viewer, second engine: [UnMesh2.h](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh2.h), [UnMesh2.cpp](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh2.cpp)
- UE Viewer, third engine: [UnMesh3.h](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh3.h), [UnMesh3.cpp](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh3.cpp)
- Game Extractor: [Viewer_U_StaticMesh_Generic.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_U_StaticMesh_Generic.java), [Viewer_UE2_StaticMesh_Generic.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UE2_StaticMesh_Generic.java), [Viewer_UE3_StaticMesh.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UE3_StaticMesh.java)

## Samples

- [`R6AlpineStaticMeshes.rar`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/308_R6AlpineStaticMeshes.rar) (231,795 bytes), attached to a [forum topic about Rainbow Six 3](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Rainbow%20Six%203_1343.md). The name speaks of static meshes; the post calls the packages texture packages

## Original software

- [Unreal Development Kit, beta of 2009](https://archive.org/details/beta-2009), Epic Games, Windows, disc image: the third engine with its editor
- [Unreal Development Kit, July 2012 beta 2](https://archive.org/details/udkinstall-2012-07-beta-2), Epic Games, 19 July 2012, Windows (1,941,086,000 bytes)

## Related formats

None known.

## Technical specification

**Second engine** (packages from version 112). The low byte comes first. Each array begins with its number of entries as a "compact index" of 1 to 5 bytes.

1. Properties of the object, among them the materials.
2. Box and sphere around the mesh.
3. Array of sections, 14 bytes each: a number, then five of 2 bytes: first index, first corner point, last corner point, a value that is mostly the number of triangles, number of triangles. In Unreal Championship 2 the last one is the last index.
4. Box and sphere again.
5. Array of corner points, 24 bytes each: position and normal, 3 floating-point numbers each. A number that counts changes ("revision") follows, as it does after most of the next arrays.
6. Colours, 4 bytes per corner point, and a second array of this kind for transparency.
7. Array of streams of texture coordinates; each is an array of 2 floating-point numbers per corner point.
8. Indices of 2 bytes, three for a triangle.
9. A second array of indices, for drawing the mesh as lines.
10. Data for collisions and the original triangles from the editor.

**Third engine.** Bounds, collision data and a version number come first, then an array of levels of detail. A level has the original triangles, the sections, and in packages from version 472 these buffers:

- positions, 3 floating-point numbers each;
- for each corner point 2 packed normals (3 before version 477) and the sets of texture coordinates, as half-precision or full floating-point numbers; from version 474 a field tells which;
- colours, in a buffer of their own from version 615;
- number of corner points, indices of 2 bytes, and a second list of indices for lines.

A section names its material, the first index, the number of triangles, and the lowest and highest corner point. Several fields were added over time.

## Open questions and notes

- Many games have changed the layout. UE Viewer handles a long list of such cases.
- Game Extractor has a viewer for files that it calls first engine. It reads the layout of the second engine.
- When static meshes came into the engine was not looked up. Meshes of the first engine are different; see [Unreal vertex mesh (_d.3d, _a.3d)](../u/unreal-vertex-mesh.md).

## Sources

- [UnMesh2.h](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh2.h)
- [UnMesh2.cpp](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh2.cpp)
- [UnMesh3.h](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh3.h)
- [UnMesh3.cpp](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Unreal/UnrealMesh/UnMesh3.cpp)
- [Viewer_U_StaticMesh_Generic.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_U_StaticMesh_Generic.java)
- [Viewer_UE2_StaticMesh_Generic.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UE2_StaticMesh_Generic.java)
- [Viewer_UE3_StaticMesh.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UE3_StaticMesh.java)
- Date: [XeNTaX forum, Rainbow Six 3](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Rainbow%20Six%203_1343.md), 22 June 2005
