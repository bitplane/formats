---
id: star-wars-galaxies-model
name: "Star Wars Galaxies model"
also_known_as: ["MSH", "MGN", "SKT"]
kinds: ["3D model or scene"]
extensions: ["msh", "mgn", "skt"]
mime_types: []
platforms: ["Windows"]
developers: ["Sony Online Entertainment"]
first_released: "2003"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Star_Wars_Galaxies) gives 26 June 2003 for the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["sample files"]
---

# Star Wars Galaxies model

Star Wars Galaxies, an online game by Sony Online Entertainment, keeps its models in several small files that name each other. An MSH file is a fixed object such as a building part. An MGN file is a body or a piece of clothing that bends with a skeleton. An SKT file is the skeleton itself. All of them are built from nested records in the manner of [IFF](../i/ilbm.md), and colours and pictures come from separate shader files that the models name.

## How to recognise it

- The file begins with the letters `FORM`, a size and four more letters: `MESH` for MSH, `SKMG` for MGN and `SKTM` for SKT.
- Right after that follows another `FORM` whose name is four digits. This is the version number.
- The sizes of records have the high byte first, but the numbers inside the records have the low byte first.

## Versions and variants

- **MSH** (`MESH`): a fixed object.
- **MGN** (`SKMG`): an object that is moved by a skeleton. It can also hold variants of its shape. The program of the game reads the versions 0002, 0003 and 0004.
- **SKT** (`SKTM`): one skeleton, version 0001 or 0002. A file may begin with `SLOD` instead. It then holds several skeletons with a falling number of joints for use at a growing distance.
- **APT**: a tiny file that only names another file, usually a model.
- **LOD** (`DTLA`): names several files with the same object in different degrees of detail.

## What opens it

| Program | What it does |
|---|---|
| [meshLib](https://github.com/apathyboy/meshlib/tree/30f9331debbd88b13975bf966f9033c65feff399) (C++) | reads MSH, MGN, SKT, APT, shader files and more of the game's files, and shows the models |
| [SWGModelExporter](https://github.com/philm001/SWGModelExporter/tree/e58425d1a6c48522e147eea5831d0f4de332e4e3) (C++, partly written with the help of AI) | takes models, skeletons and movements out of the game's archives and writes them as FBX |
| [io_scene_swg](https://github.com/nostyleguy/io_scene_swg_msh/tree/99e335a596b820e9b4df40eb96cd384caa831533) (Blender add-on) | reads and writes MSH (versions 0004 and 0005), MGN, SKT, LOD and buildings (POB), and writes APT, SAT and LMG |
| [SWGVulkanClient](https://github.com/maddogg221/SWGVulkanClient/tree/c098e0c4cffccd6eb4c809b785405f03b646ec6b) (C++) | a new client for the game that reads its models; by its own words written without copying code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The program code of the game itself is on GitHub, in versions that players have developed further: [CSRC](https://github.com/SWG-Titan/CSRC/tree/f865892233a9d286e1497bafa47b88274abc4a75) and [titan-client](https://github.com/BubbaJoeX/titan-client/tree/b2a533c6fdd31ca1e0bc7d279c9a8cdb831a7e02). These files read the models:

- [`SkeletalMeshGeneratorTemplate.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/client/library/clientSkeletalAnimation/src/shared/appearance/SkeletalMeshGeneratorTemplate.cpp): MGN
- [`BasicSkeletonTemplate.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/client/library/clientSkeletalAnimation/src/shared/appearance/BasicSkeletonTemplate.cpp): SKT
- [`MeshAppearanceTemplate.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/client/library/clientObject/src/shared/appearance/MeshAppearanceTemplate.cpp): MSH (not read for this page)
- [`Iff.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/shared/library/sharedFile/src/shared/Iff.cpp): the nested records
- [`MODELING.md`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/MODELING.md): how to make MSH and MGN files with Maya 8 and the exporter for it, which is in the same repository

Other people worked the layout out from the files. The author of meshLib writes that he began the library to find out how the MSH file is built.

## Samples

None found that is offered freely. The files are part of the game.

## Original software

The game Star Wars Galaxies for Windows. Its servers were closed in December 2011, according to [Wikipedia](https://en.wikipedia.org/wiki/Star_Wars_Galaxies). At the Internet Archive:

- [An Empire Divided](https://archive.org/details/LucasArts_Star_Wars_Galaxies_An_Empire_Divided_Win98SE_2004_Eng), three CDs
- [The Total Experience](https://archive.org/details/star-wars-galaxies-the-total-experience), discs and the installed game folder, so the model files are in it
- [10-Day Trial](https://archive.org/details/Nova_SWGalaxiesTrial_USA)
- [Star Wars Galaxies Tools](https://archive.org/details/swgsource-v-3.0.1), a collection of tools, source code and server

None of them was opened for this page.

## Related formats

- [ILBM](../i/ilbm.md): the older family of files with the same kind of nested records.

## Technical specification

All sizes are whole numbers of 4 bytes with the high byte first. They count the bytes after the size itself, so the name that follows `FORM` is included. The records follow each other without padding. All other numbers have the low byte first. Decimal numbers take 4 bytes. Names end with a zero byte.

### MSH

`FORM MESH`, then a `FORM` with the version. In it follow:

1. A `FORM` with the bounds and fixing points of the object.
2. `FORM SPS `, and in it a `FORM` with a version. A record `CNT ` of 4 bytes gives the number of parts.
3. For each part a `FORM` whose name is the number of the part in four digits, counted from 1.

Each part has:

| Record | Content |
|---|---|
| `NAME` | name of the shader file |
| `INFO` | 4 bytes, not used by the readers |
| `FORM` with a version | one piece of geometry |

A piece of geometry has:

| Record | Content |
|---|---|
| `INFO` | 6 bytes: a number for the kind of shape, one byte that says whether there are indices, one byte that says whether there are sorted indices |
| `FORM VTXA`, in it a `FORM` with a version | `INFO` with two numbers of 4 bytes: bits that say which values a point has, and the number of points. Then `DATA` with the points |
| `INDX` | number of indices in 4 bytes, then the indices with 2 or 4 bytes each. Three make a triangle |
| `SIDX`, optional | number of sets in 4 bytes. Each set has a direction of three decimal numbers, the number of indices and the indices. This gives the same triangles sorted for several directions of view |

The values of one point follow in this order: three decimal numbers for the place, three for the direction of the surface, 4 bytes of colour if there is a colour, then pairs of decimal numbers for places in textures. The usual sizes are:

| Bytes for a point | Colour | Pairs for textures |
|---|---|---|
| 32, 40, 48, 56 | no | 1, 2, 3, 4 |
| 36, 44, 52, 60 | yes | 1, 2, 3, 4 |

SWGModelExporter also knows points in which the last set of texture values has four numbers. It leaves that set out. It takes one minus the second number of each texture place when it writes FBX.

### MGN

`FORM SKMG`, then a `FORM` with the version. The first record `INFO` holds nine numbers of 4 bytes and four of 2 bytes:

1. Two limits that the readers don't use. SWGModelExporter names them as the most joints for a point and the most joints for a shader.
2. The number of skeletons, joints, places, weights, directions, parts and shape variants, in this order.
3. Four small numbers, among them the number of sets of extra records.

Then follow:

| Record | Content |
|---|---|
| `SKTM` | names of the skeleton files |
| `XFNM` | names of the joints that this model uses |
| `POSN` | places, three decimal numbers each |
| `TWHD` | for each place the number of its weights, 4 bytes |
| `TWDT` | the weights in the order of the places: number of the joint in 4 bytes, counted from 0 in the list of `XFNM`, and a decimal number for its share |
| `NORM` | directions of the surface, three decimal numbers each |
| `DOT3`, optional | number of entries in 4 bytes, then four decimal numbers each, used for bump mapping |
| `FORM BLTS`, optional | shape variants, each in a `FORM BLT ` |
| `FORM HPTS`, optional | places where other things are fixed: `STAT` for those that stay the same, `DYN` for those that a shape variant can move |
| `OZN `, optional | names of the zones of the body that clothing can hide |
| `FOZC`, optional | the zones that must all be hidden for the whole model to be hidden: a count, then numbers in the list `OZN `, 2 bytes each |
| `OZC `, optional | sets of zones, each with a count and numbers in the list `OZN `, 2 bytes each |
| `ZTO `, optional | the zones that this model itself hides, 2 bytes each |
| `FORM PSDT` | one for each part with its own shader |
| `FORM TRTS`, optional | textures that are put together while the game runs |

A shape variant begins with `INFO`: number of changed places, number of changed directions, name. `POSN` and `NORM` then give for each change the number of the entry in 4 bytes and three decimal numbers. `DOT3` can do the same for bump mapping, and `HPTS` moves fixing places: number (2 bytes), place, turn.

A part `PSDT` holds:

| Record | Content |
|---|---|
| `NAME` | name of the shader file |
| `PIDX` | number of points in 4 bytes, then for each the index of its place |
| `NIDX` | for each point the index of its direction |
| `DOT3`, optional | for each point the index in the list `DOT3` |
| `VDCL`, optional | a colour for each point: opacity, red, green, blue, 1 byte each |
| `TXCI` | two numbers of 4 bytes: sets of texture places, and numbers in each |
| `FORM TCSF`, in it `TCSD` | for each point two decimal numbers |
| `FORM PRIM` | `INFO` with the number of lists, then the lists of triangles |

A list of triangles is called `ITL ` or `OITL`. Both begin with the number of triangles in 4 bytes. Each triangle has three indices of 4 bytes that count in the points of this part, not in the places of the whole model. In `OITL` a number of 2 bytes stands before each triangle. It is the number of a set in `OZC `: the triangle isn't drawn when these zones are hidden.

### SKT

`FORM SKTM`, then a `FORM` with the version. The records hold one entry for each joint:

| Record | Content |
|---|---|
| `INFO` | number of joints, 4 bytes |
| `NAME` | names |
| `PRNT` | index of the parent joint, 4 bytes |
| `RPRE`, `RPST` | two turns of four decimal numbers, one applied before and one after the turn of a movement |
| `BPTR` | place at rest, three decimal numbers |
| `BPRO` | turn at rest, four decimal numbers |
| `BPMJ` | only in version 0001: a matrix for each joint. The program reads it but doesn't use it, and works it out itself |
| `JROR` | order in which the turns about the axes are applied, 4 bytes |

## Open questions and notes

- The four numbers of a turn are w, x, y, z in this order, as the program of the game reads them. SWGModelExporter does the same. meshLib calls them x, y, z, w, which is wrong.
- The movement files (ANS) and the archives (TRE) of the game are not described here.

## Sources

- Program code of the game: [`SkeletalMeshGeneratorTemplate.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/client/library/clientSkeletalAnimation/src/shared/appearance/SkeletalMeshGeneratorTemplate.cpp), [`BasicSkeletonTemplate.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/client/library/clientSkeletalAnimation/src/shared/appearance/BasicSkeletonTemplate.cpp), [`Iff.cpp`](https://github.com/SWG-Titan/CSRC/blob/f865892233a9d286e1497bafa47b88274abc4a75/src/engine/shared/library/sharedFile/src/shared/Iff.cpp)
- [io_scene_swg, README](https://github.com/nostyleguy/io_scene_swg_msh/blob/99e335a596b820e9b4df40eb96cd384caa831533/README.md)
- [SWGVulkanClient, README](https://github.com/maddogg221/SWGVulkanClient/blob/c098e0c4cffccd6eb4c809b785405f03b646ec6b/README.md)
- [meshLib](https://github.com/apathyboy/meshlib/tree/30f9331debbd88b13975bf966f9033c65feff399), a copy of the library by Kenneth R. Sewell III (Xunil): [readme](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/README.md), [msh.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/msh.cpp), [mshVertexData.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/mshVertexData.cpp), [skmg.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/skmg.cpp), [sktm.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/sktm.cpp), [apt.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/apt.cpp), [sht.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/sht.cpp), [base.cpp](https://github.com/apathyboy/meshlib/blob/30f9331debbd88b13975bf966f9033c65feff399/meshLib/base.cpp)
- [SWGModelExporter](https://github.com/philm001/SWGModelExporter/tree/e58425d1a6c48522e147eea5831d0f4de332e4e3): [IFF_file.cpp](https://github.com/philm001/SWGModelExporter/blob/e58425d1a6c48522e147eea5831d0f4de332e4e3/IFF_file.cpp), [mesh_file.cpp](https://github.com/philm001/SWGModelExporter/blob/e58425d1a6c48522e147eea5831d0f4de332e4e3/mesh_file.cpp), [mgn_parser.cpp](https://github.com/philm001/SWGModelExporter/blob/e58425d1a6c48522e147eea5831d0f4de332e4e3/parsers/mgn_parser.cpp), [skt_parser.cpp](https://github.com/philm001/SWGModelExporter/blob/e58425d1a6c48522e147eea5831d0f4de332e4e3/parsers/skt_parser.cpp)
- [Wikipedia: Star Wars Galaxies](https://en.wikipedia.org/wiki/Star_Wars_Galaxies)
