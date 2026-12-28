---
id: neverwinter-nights-2-mdb
name: "Neverwinter Nights 2 model (MDB)"
also_known_as: ["NWN2 MDB"]
kinds: ["3D model or scene"]
extensions: ["mdb"]
mime_types: []
platforms: ["Windows"]
developers: ["Obsidian Entertainment"]
first_released: "<=2006"
date_basis: "sourced limit: the game"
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

# Neverwinter Nights 2 model (MDB)

The models of the role-playing game Neverwinter Nights 2. One file holds the visible meshes, their simpler copies for collisions, and points where other things are attached.

## How to recognise it

`4E 57 4E 32` ("NWN2") at the start. The ending `.mdb` also belongs to databases of Microsoft Access, which start otherwise.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| xoreos | a free engine for games of this family |
| nwn2mdk | a set of tools that converts to FBX and glTF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xoreos: the reader](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/aurora/model_nwn2.cpp)
- [Arbos, nwn2mdk: the structures](https://github.com/Arbos/nwn2mdk/blob/b6e67050be87b72403916aab891b4d571c2d7032/nwn2mdk-lib/mdb_file.h)
- [Wikipedia: Neverwinter Nights 2](https://en.wikipedia.org/wiki/Neverwinter_Nights_2)

## Samples

None recorded yet.

## Original software

- [Neverwinter Nights 2](https://archive.org/details/Nova_NeverwinterNights2USA) (Windows): the American discs

It was not opened for this page.

## Related formats

- [Neverwinter Nights model (MDL)](../n/neverwinter-nights-mdl.md): the model format of the first game

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | "NWN2" |
| 4 | 2 | major version |
| 6 | 2 | minor version |
| 8 | 4 | number of packets |
| 12 | 8 each | for each packet its type, 4 letters, and its position in the file |

A packet starts with its type and its size, 32 bits. Names have 32 bytes.

| Type | Contents |
|---|---|
| `RIGD` | mesh |
| `SKIN` | mesh that follows a skeleton |
| `COL2`, `COL3` | mesh for collisions |
| `COLS` | spheres for collisions: a count, then a bone number and a radius for each |
| `WALK` | mesh to walk on |
| `HOOK` | a named point with its kind, position and a 3 x 3 matrix |
| `TRRN` | landscape |
| `HAIR`, `HELM` | what a head of hair or a helmet covers, with position and matrix |

**Mesh, `RIGD`.** After type and size:

| Bytes | Contents |
|---|---|
| 32 | name |
| 32 | texture with the colours |
| 32 | texture with the normals |
| 32 | texture for the player's tints |
| 32 | texture for glowing parts |
| 12 | diffuse colour, 3 floats |
| 12 | specular colour, 3 floats |
| 8 | two floats for the gloss |
| 4 | flags |
| 4 | number of vertices |
| 4 | number of faces |
| 60 each | vertices: position, normal, tangent, second tangent, texture position, with 3 floats each |
| 6 each | faces: three 16-bit numbers of vertices, counted from 0 |

The flags are 1 holes from the texture, 2 transparent, 4 additive, 8 reflections, 0x10 only in film scenes, 0x20 glows, 0x40 no shadows, 0x80 receives projected textures.

**`SKIN`** has the name of a skeleton after its own name. Its vertices are position, normal, four weights as floats, four bone numbers as bytes, tangent, second tangent, texture position, and the number of bones as a float.

**`COL2` and `COL3`** have vertices of position, normal and texture position.

## Open questions and notes

The two readers name the two floats for the gloss in opposite order: xoreos takes the first for the power, nwn2mdk for the strength.

Names that end in `_L01` or `_L02` mark copies for greater distances.

The packet `TRRN` wasn't described in the opened sources in enough detail to give its layout.

## Sources

- Date: <https://en.wikipedia.org/wiki/Neverwinter_Nights_2>
- [xoreos: the reader](https://github.com/xoreos/xoreos/blob/6774724d5c05e09ce0d01e00b8b62f956ddcb74b/src/graphics/aurora/model_nwn2.cpp)
- [Arbos, nwn2mdk: the structures](https://github.com/Arbos/nwn2mdk/blob/b6e67050be87b72403916aab891b4d571c2d7032/nwn2mdk-lib/mdb_file.h)
- [Wikipedia: Neverwinter Nights 2](https://en.wikipedia.org/wiki/Neverwinter_Nights_2)
