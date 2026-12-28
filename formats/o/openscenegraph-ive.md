---
id: openscenegraph-ive
name: "OpenSceneGraph IVE"
also_known_as: ["IVE"]
kinds: ["3D model or scene"]
extensions: ["ive"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["OpenSceneGraph project"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: ["Q105857846"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# OpenSceneGraph IVE

The older binary format of OpenSceneGraph, a free library for simulators, virtual reality and maps in 3D. It stores a whole scene graph as the library holds it in memory, with pictures inside if wished, so that it loads fast. OSGB has taken its place.

## How to recognise it

The first four bytes are the number 0x01020304 in the byte order of the machine that wrote the file: `04 03 02 01` from a PC, `01 02 03 04` from a big-endian machine. The version follows as a 32-bit number.

## Versions and variants

The versions go from 1 to 45. A reader accepts all versions up to its own. Version 33 brought packing with zlib.

## What opens it

| Program | What it does |
|---|---|
| OpenSceneGraph | a plug-in of the library reads and writes the files; `osgconv` converts them, `osgviewer` shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IveVersion.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/IveVersion.h), [ReadWrite.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/ReadWrite.h), [DataInputStream.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/DataInputStream.cpp) and [Geometry.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/Geometry.cpp): the source of the plug-in
- [OpenSceneGraph, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/OpenSceneGraph): the four formats of the library
- [OpenSceneGraph, at Wikipedia](https://en.wikipedia.org/wiki/OpenSceneGraph): the history

## Samples

None recorded yet.

## Original software

- [OpenSceneGraph 3.6.5](https://archive.org/details/openscenegraph-3.6.5): the source, January 2020
- [OpenSceneGraph for Arch Linux](https://archive.org/details/archlinux_pkg_openscenegraph): packages of 3.2.0 and later versions
- [OpenSceneGraph, stable releases](https://www.openscenegraph.com/index.php/download-section/stable-releases): the project's own page

## Related formats

- [OpenSceneGraph native formats (OSGB, OSGT, OSGX)](../o/openscenegraph-osgb.md) is the format that came after it.
- [Open Inventor scene](../o/open-inventor.md) and [VRML](../v/vrml.md) also store scene graphs.

## Technical specification

All numbers are in the byte order that the first number shows.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x01020304 |
| 4 | 4 | version, 1 to 45 |
| 8 | 4 | from version 33: level of packing; 0 means not packed |
| 12 | 4 | only if the level is above 0: size of the data before packing, as a hint |
| 16 | rest | the scene; packed as one zlib stream if the level is above 0 |

**Nodes.** The scene is one node, which holds the others. A node begins with a 32-bit number that is unique in the file. If the number has been used before, nothing follows: it is the same node again, which is how a scene shares its parts. For a new node the kind follows as a 32-bit number, then its data. A class writes the data of its parent class first, again with the number of the kind in front.

| Number | Kind |
|---|---|
| 1 | object |
| 2 | node |
| 3 | group |
| 4 | transform with a matrix |
| 5 | state set: how something is drawn |
| 6 | geode: a holder of shapes |
| 7 | picture |
| 0x21 | paged levels of detail |
| 0x110 | material |
| 0x122 | 2D texture |
| 0x1001 | geometry |
| 0x10001 | drawing order: a range of corners |
| 0x10003 | drawing order: a list of 16-bit indexes |

**Geometry.** After the data of the parent class comes the number of drawing orders and then the orders. After that, one byte says whether positions follow, one whether a list of indexes for them follows, and so on for normals, colours, second colours, fog and texture coordinates. Normals and colours also have a number that says whether there is one for all, one for each drawing order or one for each corner.

**Texts** have a 32-bit length and then the characters. A **matrix** has 16 numbers, row by row.

## Open questions and notes

- The table of kinds is only a selection. The full list is spread over the source of the plug-in.
- No reader was looked for outside OpenSceneGraph.

## Sources

- [IveVersion.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/IveVersion.h)
- [ReadWrite.h](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/ReadWrite.h)
- [DataInputStream.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/DataInputStream.cpp)
- [Geometry.cpp](https://github.com/openscenegraph/OpenSceneGraph/blob/8cead3e3340e521726127e1c7aa802c1a37b6214/src/osgPlugins/ive/Geometry.cpp)
- [OpenSceneGraph, at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/OpenSceneGraph)
- [OpenSceneGraph, at Wikipedia](https://en.wikipedia.org/wiki/OpenSceneGraph)
