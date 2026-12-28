---
id: ogre-mesh-and-skeleton
name: "OGRE mesh and skeleton"
also_known_as: ["OGRE mesh", "OGRE skeleton"]
kinds: ["3D model or scene", "animation"]
extensions: ["mesh", "skeleton"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["OGRE Team"]
first_released: "<=2005"
date_basis: "sourced limit: the first release of the engine, February 2005"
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

# OGRE mesh and skeleton

OGRE is a free engine for drawing 3D scenes, used by games and simulators. A `.mesh` file holds a model in a form that can go straight to the graphics card. The bones and their animations are in a `.skeleton` file of their own. Both also exist as XML, which the tool OgreXMLConverter turns into the binary form and back.

## How to recognise it

The first two bytes are `00 10`. A line of text follows, closed by a line feed: `[MeshSerializer_v1.100]`, `[MeshSerializer_v1.8]` and the like, in a skeleton `[Serializer_v1.80]` or `[Serializer_v1.10]`. A file for a big-endian machine starts with `10 00`.

## Versions and variants

Mesh files have the versions 1.10, 1.20, 1.30, 1.40, 1.41, 1.8 and 1.100. The engine reads the old ones, and the tool OgreMeshUpgrader rewrites them.

## What opens it

| Program | What it does |
|---|---|
| OGRE | reads and writes them; the tools OgreXMLConverter and OgreMeshUpgrader belong to it |
| assimp | reads version 1.8 of the mesh, both versions of the skeleton, and the XML form |
| Irrlicht | reads meshes of the versions 1.30, 1.40 and 1.41, with their skeletons |
| Noesis | shows meshes of the games Torchlight (version 1.40) and Dragon Oath with plug-ins |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OgreMeshFileFormat.h](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/src/OgreMeshFileFormat.h) and [OgreSkeletonFileFormat.h](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/include/OgreSkeletonFileFormat.h): the engine's own overview of all chunks
- [OgreMeshSerializer.cpp](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/src/OgreMeshSerializer.cpp) and [OgreSerializer.cpp](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/src/OgreSerializer.cpp): the versions and the basic types
- [OgreHardwareVertexBuffer.h](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/include/OgreHardwareVertexBuffer.h): the types and meanings of vertex data
- [ogremeshxml.dtd](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/Tools/XMLConverter/docs/ogremeshxml.dtd): the XML form of the mesh
- [OgreBinarySerializer.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Ogre/OgreBinarySerializer.cpp) of assimp: a second reader
- Plug-ins for Noesis: [`fmt_DragonOath_mesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DragonOath_mesh.py) for the online game Dragon Oath, whose names are Chinese text in GB 18030, and [`fmt_TL_mesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_TL_mesh.py) for Torchlight

## Samples

- [Models that come with OGRE](https://github.com/OGRECave/ogre/tree/f68c2328a5e954b0ad589a60f2dde2760102f5b2/Samples/Media), such as [`building_exterior.mesh`](https://github.com/OGRECave/ogre/blob/f68c2328a5e954b0ad589a60f2dde2760102f5b2/Samples/Media/PCZAppMedia/building_exterior.mesh)

## Original software

- [OGRE SDK 14.6.5](https://www.ogre3d.org/download/sdk) (Windows): the maker's page with the kit
- [OGRE, tools](https://www.ogre3d.org/download/tools): the maker's page with exporters and converters
- [Torchlight](https://archive.org/details/torchlight-v1.0-2009-runic-encore-dvd) (Runic Games, 2009, Windows): a game made with the engine

None of them was opened for this page.

## Related formats

- [Irrlicht static mesh (IRRMESH)](../i/irrlicht-mesh.md) and [Horde3D geometry and animation (GEO, ANIM)](../h/horde3d-geometry-and-animation.md) are the model files of other free engines.

## Technical specification

Numbers are little-endian as a rule. A text ends with a line feed, a truth value takes one byte.

**Chunks.** After the first line, a file is a tree of chunks. Each begins with a 16-bit identifier and a 32-bit length, which includes these 6 bytes. In a mesh:

| Identifier | Chunk | Content |
|---|---|---|
| 0x3000 | mesh | a truth value: has a skeleton |
| 0x4000 | part of the mesh | name of the material; truth value: uses the shared points; number of indexes; truth value: indexes have 32 bits; the indexes |
| 0x4010 | kind of drawing | 16-bit number: points, lines, triangles or strips |
| 0x4100, 0x7000 | bone of a point, for a part and for the shared points | 32-bit point, 16-bit bone, weight |
| 0x5000 | points | their number |
| 0x5100 | layout of a point | holds chunks 0x5110 |
| 0x5110 | one member | buffer, type, meaning, offset in the point and number of the set, 16 bits each |
| 0x5200 | buffer | its number and the size of a point, 16 bits each |
| 0x5210 | data of the buffer | |
| 0x6000 | skeleton | name of its file |
| 0x8000 | levels of detail | |
| 0x9000 | bounds | smallest and largest corner, radius |
| 0xA000 | names of the parts | |
| 0xB000 | lists of edges, for shadows | |
| 0xC000 | poses | points moved by an offset |
| 0xD000 | animations of the points | |
| 0xE000 | outermost points of each part | |

Types of a member: 0 to 3 stand for one to four 32-bit floating-point numbers, 5 to 8 for one to four 16-bit numbers, and 9 for four bytes. Meanings: 1 position, 2 weights, 3 bones, 4 normal, 5 colour, 6 second colour, 7 texture coordinates, 8 binormal, 9 tangent.

Indexes count from 0.

**Skeleton.**

| Identifier | Chunk | Content |
|---|---|---|
| 0x2000 | bone | name, 16-bit number, position, quaternion, and a scale if the chunk is long enough |
| 0x3000 | parent | number of the child, number of the parent |
| 0x4000 | animation | name, length in seconds |
| 0x4100 | track | number of the bone |
| 0x4110 | keyframe | time, quaternion, move, and a scale if the chunk is long enough |
| 0x5000 | link to the animations of another skeleton | name of its file, scale |

A quaternion is stored in the order x, y, z, w.

## Open questions and notes

- In versions before 1.30, normals, colours and texture coordinates had chunks of their own, 0x5100, 0x5200 and 0x5300.
- Of the old versions only the chunk list was compared, not the reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/OGRE>
- [OgreMeshFileFormat.h](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/src/OgreMeshFileFormat.h)
- [OgreSkeletonFileFormat.h](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/include/OgreSkeletonFileFormat.h)
- [OgreMeshSerializer.cpp](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/src/OgreMeshSerializer.cpp)
- [OgreSerializer.cpp](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/src/OgreSerializer.cpp)
- [OgreHardwareVertexBuffer.h](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/OgreMain/include/OgreHardwareVertexBuffer.h)
- [ogremeshxml.dtd](https://github.com/OGRECave/ogre/blob/537f1d94699b3f61e896cb2f7dbaed75a12d0f74/Tools/XMLConverter/docs/ogremeshxml.dtd)
- [OgreBinarySerializer.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Ogre/OgreBinarySerializer.cpp)
- [`fmt_DragonOath_mesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DragonOath_mesh.py)
- [`fmt_TL_mesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_TL_mesh.py)
