---
id: neverwinter-nights-mdl
name: "Neverwinter Nights model (MDL)"
also_known_as: ["Aurora engine model", "NWN MDL"]
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["BioWare"]
first_released: "<=2002"
date_basis: "sourced limit: the game"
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

# Neverwinter Nights model (MDL)

The models of the role-playing game Neverwinter Nights and its Aurora engine: creatures, doors, items and pieces of landscape, with their animations. The game reads a text form and a binary form.

## How to recognise it

A binary file starts with four zero bytes. Two 32-bit numbers follow; their sum plus 12 is the size of the file.

The text form has a line that starts with `newmodel`. Comments start with `#`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| xoreos | a free engine for games of this family; reads both forms, but not the animations of the text form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Torlack: description of the binary form](https://github.com/xoreos/xoreos-docs/blob/4e1c197aa09b532ef466ff8ceccfd6221e80c3c9/specs/torlack/binmdl.html)
- [xoreos: the reader](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/aurora/model_nwn.cpp)
- [Wikipedia: Neverwinter Nights](https://en.wikipedia.org/wiki/Neverwinter_Nights_(2002_video_game))

Torlack's text was worked out from the files, not published by BioWare.

## Samples

- [Tilesets from DVD Gamer, October 2002](https://archive.org/details/nwn-tilesets-dvd-gamer-oct-2002): five sets made by players, as `.hak` packages. The models are inside the packages

## Original software

- [Neverwinter Nights](https://archive.org/details/Nova_NeverwinterNightsRev1_USA) (Windows): the three American discs

It was not opened for this page.

## Related formats

- [Neverwinter Nights 2 model (MDB)](../n/neverwinter-nights-2-mdb.md): the model format of the next game

## Technical specification

**Binary form.** Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 |
| 4 | 4 | size of the model data |
| 8 | 4 | size of the raw data |

The model data starts at byte 12 and the raw data right after it. Pointers count from the start of the model data, where 0 means none. Pointers to raw data count from the start of the raw data, where -1 means none. An array is a pointer, the number of entries in use, and the number of places.

**Model head**, 232 bytes, at the start of the model data:

| Offset | Contents |
|---|---|
| 0x08 | name, 64 bytes |
| 0x48 | pointer to the root node |
| 0x4C | number of nodes |
| 0x6C | kind of the structure: 2 is a model, 5 an animation |
| 0x72 | class: 1 effect, 2 landscape, 4 character, 8 door |
| 0x73 | whether fog hides it |
| 0x78 | array of pointers to the animations |
| 0x88 | box: least and greatest x, y, z |
| 0xA0 | radius |
| 0xA4 | scale of the animations |
| 0xA8 | name of a model whose animations are used too, 64 bytes |

An **animation** has the same first 0x70 bytes, then its length and blending time in seconds, the name of the node it starts at (64 bytes), and an array of events. An event is a time and a name of 32 bytes. Its nodes form a tree of their own and are matched with those of the model by their numbers and names.

**Node head**, 112 bytes:

| Offset | Contents |
|---|---|
| 0x18 | whether it takes on the colour of its parent |
| 0x1C | number of the part |
| 0x20 | name, 32 bytes |
| 0x44 | pointer to the parent |
| 0x48 | array of pointers to the children |
| 0x54 | array of controllers |
| 0x60 | array of floats for the controllers |
| 0x6C | what the node has, as bits |

The bits are 0x01 head, 0x02 light, 0x04 particles, 0x10 reference to another model, 0x20 mesh, 0x40 skin, 0x80 animated mesh, 0x100 mesh that dangles, 0x200 box tree for walking. The data of each part follow the head in this order.

A **controller** says where values over time are found: a 32-bit type, then 16 bits each for the number of rows, the first time and the first value in the floats, and a byte with the number of columns. Type 8 is the position, 20 the rotation as a quaternion x, y, z, w, 36 the scale.

**Mesh.** The part of a node that describes a mesh begins at 0x70. Counted from the start of the node it has:

| Offset | Contents |
|---|---|
| 0x78 | array of faces |
| 0xAC | diffuse, ambient and specular colour, 3 floats each, then the shininess |
| 0xD4 | throws shadow; 0xDC is visible |
| 0xE8 | names of up to four textures, 64 bytes each |
| 0x22C | raw pointer to the vertices, 3 floats each |
| 0x230 | number of vertices, 16 bits |
| 0x232 | number of texture positions for a vertex, 16 bits |
| 0x234 | four raw pointers to texture positions, 2 floats each |
| 0x244 | raw pointer to the normals |
| 0x248 | raw pointer to the colours, 4 bytes each |

A face has 32 bytes: normal, distance from the origin, a 32-bit kind of surface, the three neighbouring faces (-1 for none) and the three vertices, 16 bits each. Vertices are counted from 0.

**Text form.** One command stands on each line:

- `newmodel` name, `setsupermodel` name and other model, `setanimationscale`
- `beginmodelgeom`, then the nodes: `node` with type and name, up to `endnode`
- in a node: `parent`, `position`, `orientation` (an axis and an angle in radians), `bitmap` and others
- lists with a count: `verts`, `tverts`, `faces`, `weights`, `constraints`
- `newanim` up to `doneanim`
- `donemodel`

A line in `faces` has three vertices, a smoothing group, three texture positions and a material. Types of nodes are, among others, `dummy`, `trimesh`, `skin`, `danglymesh`, `light`, `emitter`, `reference` and `aabb`.

## Open questions and notes

Offset 0xB8 and others that Torlack didn't understand are left out here.

The later game Knights of the Old Republic has models that look similar but have a different build.

## Sources

- Date: <https://en.wikipedia.org/wiki/Neverwinter_Nights_(2002_video_game)>
- [Torlack: description of the binary form](https://github.com/xoreos/xoreos-docs/blob/4e1c197aa09b532ef466ff8ceccfd6221e80c3c9/specs/torlack/binmdl.html)
- [xoreos: the reader](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/aurora/model_nwn.cpp)
- [Wikipedia: Neverwinter Nights](https://en.wikipedia.org/wiki/Neverwinter_Nights_(2002_video_game))
