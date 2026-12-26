---
id: lithtech-abc
name: "LithTech model (ABC)"
also_known_as: ["LithTech ABC", "Monolith ABC model"]
kinds: ["3D model or scene"]
extensions: ["abc"]
mime_types: []
platforms: ["Windows"]
developers: ["Monolith Productions"]
first_released: "<=1998"
date_basis: "sourced limit: the year of Shogo and Blood II, whose models have version 6"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# LithTech model (ABC)

Model files of the LithTech engine of Monolith Productions, with meshes in several levels of detail, bones, weights, animations and points where things can be attached. Shogo, Blood II, No One Lives Forever and Aliens versus Predator 2 use them. In later versions of the engine the packed form [LithTech binary model (LTB)](../l/lithtech-ltb.md) took their place. This `.abc` has nothing to do with the Alembic files of the same ending.

## How to recognise it

The file starts with `06 00` and the text `Header`: a 16-bit length and the name of the first section. A 32-bit position follows. Alembic files start with other bytes.

## Versions and variants

| Version | Seen in | What is different |
|---|---|---|
| 6 | Shogo, Blood II | the header holds the text `MonolithExport Model File v6` instead of numbers; other sections: `Header`, `Geometry`, `Nodes`, `Animation`, `AnimDims` and sometimes `TransformInfo`; one bone per corner, animated corners |
| 9 | not known | sections as described below, no weight for the level of detail |
| 10, 11 | not known | the weight of the level of detail is there |
| 12 | Aliens versus Predator 2 | the time between two animations is stored |
| 13 | not known | one more number in the head, 8 more bytes in each bone position |

## What opens it

| Program | What it does |
|---|---|
| Blender add-on io_scene_lithtech | reads versions 6 and 9 to 13, writes 6 and, with limits, 13 |
| Blender add-on io_scene_abc | the older add-on on which it is built |
| Noesis with the plug-in fmt_LithTech_abc | reads meshes and bones |
| ABCD | turns version 12 into the text form LTA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nolfsrc](https://github.com/nolffan/nolfsrc/blob/4e5ec5fbcee4fa8058cfea60e790f54b8022d9e6/README.md), the program of No One Lives Forever built again from source: [`cmodelload.cpp`](https://github.com/nolffan/nolfsrc/blob/4e5ec5fbcee4fa8058cfea60e790f54b8022d9e6/src/engine/lithtech/cmodelload.cpp) and [`modelnew.cpp`](https://github.com/nolffan/nolfsrc/blob/4e5ec5fbcee4fa8058cfea60e790f54b8022d9e6/src/engine/server/modelnew.cpp) belong to its handling of models. Not read for this page.
- Templates for a hex editor: [version 6](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_abc_v6.bt), [general](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_abc.bt), [version 13](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_abc_v13.bt).
- Reader of versions 9 to 13: [reader_abc_pc.py](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/src/reader_abc_pc.py).
- Noesis plug-in: [fmt_LithTech_abc.py](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LithTech_abc.py).

## Samples

None recorded yet.

## Original software

[lithtech](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md) holds the source code of the Jupiter engine, which by its README was released under the GPL, with the maker's tools, among them the [model editor ModelEdit](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/ModelEdit).

Games with such files at the Internet Archive:

- [Shogo: Mobile Armor Division](https://archive.org/details/shogo-mobile-armor-division-win) (1998)
- [Blood II: The Chosen](https://archive.org/details/blood-ii-the-chosen_202605) (1998)
- [The Operative: No One Lives Forever](https://archive.org/details/The_Operative_No_One_Lives_Forever_USA) (2000)

None of them was opened for this page.

## Related formats

- [LithTech binary model (LTB)](../l/lithtech-ltb.md): the packed models of the later engine
- [LithTech world (DAT)](../l/lithtech-dat.md): worlds
- [LithTech DTX texture](../l/lithtech-dtx.md): textures

## Technical specification

All numbers are little-endian. A text is a 16-bit length and its characters.

The file is a chain of sections. Each begins with its name as a text and the 32-bit position of the next section, counted from the start of the file; the last one has -1 there. The names are `Header`, `Pieces`, `Nodes`, `ChildModels`, `Animation`, `Sockets` and `AnimBindings`.

### Header (versions 9 to 13)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | number of key frames |
| 8 | 4 | number of animations |
| 12 | 4 | number of bones |
| 16 | 4 | number of pieces |
| 20 | 4 | number of child models |
| 24 | 4 | number of triangles |
| 28 | 4 | number of corners |
| 32 | 4 | number of weights |
| 36 | 4 | number of levels of detail |
| 40 | 4 | number of sockets |
| 44 | 4 | number of weight sets |
| 48 | 4 | only in version 13: not known |
| 52 | 4 | number of texts |
| 56 | 4 | length of all texts |

After that come the command text, a float with the inner radius, the 32-bit number of distances, 60 bytes of filling, and the distances for the levels of detail as floats.

### Pieces

A 32-bit number of weights and a 32-bit number of pieces. Each piece has a 16-bit material number, the strength and the scale of the highlight (floats), from version 10 a float for the level of detail, 16 bits not known, its name, and one mesh per level of detail. The number of levels comes from the header.

A mesh is a 32-bit number of triangles, the triangles, a 32-bit number of corners and the corners. A triangle has three times a pair of texture coordinates (two floats) and a 16-bit corner number, counted from 0: 30 bytes. So the texture coordinates belong to the triangles and not to the corners.

| Size | Meaning |
|---|---|
| 2 | number w of weights |
| 2 | number of the corner that takes its place in a simpler mesh |
| 20 × w | weights: 32-bit bone, position relative to that bone (three floats), share (float) |
| 12 | position |
| 12 | normal |

### Nodes (bones)

For each bone: name, 16-bit number, one byte of flags, a matrix of 16 floats and the 32-bit number of children. The bones stand in the order of the tree, each before its children, and no parent number is stored. The matrix is written row by row with the position in the last column, as the Blender add-on reads it. After the bones comes a 32-bit number of weight sets, each with a name, a number of bones and one float per bone.

### Animation and the rest

- `ChildModels`: a 16-bit count; each has a name, a 32-bit build number and a position and rotation for each bone.
- `Animation`: a 32-bit count; each has a size (three floats), name, a number not known, from version 12 the time between two animations, and the number of key frames. A key frame has a time and a command text. Then for each bone and each key frame a position (three floats) and a rotation (four floats x, y, z, w).
- `Sockets`: a 32-bit count; each has a bone, name, rotation and position.
- `AnimBindings`: a 32-bit count; each has a name, a size and a starting point.

### Version 6

The mesh stands in the section `Geometry`: lowest and highest corner, a 32-bit number of levels of detail with one 16-bit first corner more than that, the triangles and the corners. A triangle has three pairs of texture coordinates, three 16-bit corners and a normal of three signed bytes. A corner has a position, a normal of three signed bytes, one byte for its bone, and two 16-bit corners that take its place in simpler meshes. A bone has a size, name, 16-bit number, flags, a list of corners that are animated on their own, and the number of children. The animated corners are stored as three bytes each, with a scale and a shift for every animation and bone.

## Open questions and notes

- The Noesis plug-in and the Blender add-on agree on the layout of the pieces and bones.
- The add-on says that models come out mirrored along the X axis in Blender and are turned back when saved. So the engine uses the other handedness.
- No One Lives Forever uses one of the versions 9 to 12; which one, and which games use version 13, was not found. The code of nolfsrc should answer the first question.

## Sources

- [nolfsrc, README](https://github.com/nolffan/nolfsrc/blob/4e5ec5fbcee4fa8058cfea60e790f54b8022d9e6/README.md)
- [lithtech, README](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md)
- Date: <https://en.wikipedia.org/wiki/LithTech>
- [io_scene_lithtech, README](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/README.md), versions and games
- [ABCD, README](https://github.com/thecanonmaster/ABCD/blob/0c653f2403e4a404dbbfbd6c6689f3f3719d4767/README.md), version 12
- [io_scene_abc, README](https://github.com/cmbasnett/io_scene_abc/blob/04e51dd25df5f406186031abbc0d8c89f98b9e17/README.md)
- [version 6](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_abc_v6.bt)
- [general](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_abc.bt)
- [version 13](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/research/pc_abc_v13.bt)
- [reader_abc_pc.py](https://github.com/haekb/io_scene_lithtech/blob/11c8a299ab1c628c3e8442217bbc8d3945272540/src/reader_abc_pc.py)
- [fmt_LithTech_abc.py](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LithTech_abc.py)
