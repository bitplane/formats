---
id: mt-framework-mod
name: "MT Framework model (Capcom MOD and MRL)"
also_known_as: ["Capcom MOD", "MRL"]
kinds: ["3D model or scene"]
extensions: ["mod", "mrl"]
mime_types: []
platforms: ["Windows", "Xbox 360", "PlayStation 3", "PlayStation 4", "Nintendo 3DS", "Wii U"]
developers: ["Capcom"]
first_released: "<=2006"
date_basis: "sourced limit: the engine's first game, Dead Rising"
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

# MT Framework model (Capcom MOD and MRL)

Models in games made with Capcom's engine MT Framework, such as Dead Rising, Lost Planet 2, Resident Evil 5 and 6 and several Monster Hunter games. A `.mod` file holds the skeleton and the meshes. The format changed with nearly every game, and the file says in its header which version it has. In later games the materials moved to a file of their own, `.mrl`.

## How to recognise it

The file starts with `4D 4F 44 00` (`MOD` and a zero byte). Files for consoles with the high byte first, such as the PlayStation 3, start with `00 44 4F 4D`. The version number follows as two bytes.

The description of the `.mrl` file does not say what its first four bytes are. Such a file can be known by the paths of textures near its start, one every 152 bytes.

## Versions and variants

| Version | Found in |
|---|---|
| 0x70 | Dead Rising, Xbox 360 |
| 0x170 | Dead Rising, PC |
| 0x99 | first generation of the engine |
| 0x19C | Resident Evil 5, PC |
| 0xC3, 0xC5 | Lost Planet 2, PlayStation 3 and PC |
| 0xD3 | Resident Evil 6, PC |
| 0xFF2C | Resident Evil 6, PlayStation 3 |
| 0xE5, 0xE6 | Nintendo 3DS: Monster Hunter 3 Ultimate, 4 Ultimate, Generations and Stories, Resident Evil Revelations |

RevilLib knows further numbers without a game's name: 0x05, 0x06, 0x21, 0xD2, 0xD4, 0xD6 and 0xE7.

## What opens it

| Program | What it does |
|---|---|
| RevilLib tools | convert models of many versions to glTF |
| MT Framework Mobile script | Blender add-on for versions 0xE5 and 0xE6, reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [src/mtf_mod/header.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/header.hpp), [bones.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/bones.hpp) and [mesh.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/mesh.hpp), the structures of all versions in RevilLib
- [BlenderMTFrameworkMobile.py](https://github.com/xZombieAlix/MT-Framework-Mobile---Blender-Model-Script/blob/2bb9c35be1f0ccfb3899e8317da1b6e6cf011a8e/BlenderMTFrameworkMobile.py), an independent reader for the 3DS versions
- [MHS2MRL.bt](https://github.com/AsteriskAmpersand/MHST2-MRL/blob/f9a0ec0005f787b2f1ee1cdd5c4cb6d4834a855c/MHS2MRL.bt), the material file of Monster Hunter Stories 2

## Samples

None recorded yet.

## Original software

- [Lost Planet: Extreme Condition](https://archive.org/details/lost-planet-extreme-condition-2007-capcom-havok-2-disc-set) (Capcom, 2007): two discs
- [Lost Planet, Colonies Edition](https://archive.org/details/Nova_LostPlanetExtremeConditionCEEurope), the European edition
- [Devil May Cry 4](https://archive.org/details/xb360-devil-may-cry-4-korea) (Capcom, Xbox 360), the Korean edition
- [Resident Evil 5](https://archive.org/details/resident_evil_5_argentine_dic_dump) (Capcom, 2009), the disc sold in Argentina

None of them was opened for this page.

## Related formats

- [MT Framework texture (Capcom)](../c/capcom-mt-framework-tex.md): the textures of the same engine

## Technical specification

The tables describe version 0xE5, low byte first, which two independent readers agree on. Other versions have the same parts, but the fields after the first 24 bytes and some records differ.

**Header, 64 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MOD` and a zero byte |
| 4 | 2 | version |
| 6 | 2 | number of bones |
| 8 | 2 | number of meshes |
| 10 | 2 | number of materials |
| 12 | 4 | number of vertices |
| 16 | 4 | number of indices |
| 20 | 4 | number of edges |
| 24 | 4 | size of the vertex data in bytes |
| 28 | 4 | number of textures |
| 32 | 4 | number of groups |
| 36 | 4 | number of bone maps |
| 40 | 4 | offset of the bones |
| 44 | 4 | offset of the groups |
| 48 | 4 | offset of the materials |
| 52 | 4 | offset of the meshes |
| 56 | 4 | offset of the vertex data |
| 60 | 4 | offset of the indices |

Offsets count from the start of the file. After the header follow a sphere around the whole model (middle and radius, four 32-bit floating-point numbers) and a box (lowest and highest corner, four numbers each).

**Bones.** One record of 24 bytes per bone:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of the bone |
| 1 | 1 | parent, counted from 0; 255 for the root |
| 2 | 1 | the bone on the other side of the body |
| 3 | 1 | not used |
| 4 | 4 | distance to the farthest vertex that the bone moves |
| 8 | 4 | distance to the parent |
| 12 | 12 | position |

Then come a 4 by 4 matrix for each bone, a second 4 by 4 matrix for each bone, a table of 256 bytes, and the bone maps. The second set of matrices is the one that leads from the model into the bone, so the place of a bone is its inverse. Translation stands in the last four of the 16 numbers. A bone map is 28 bytes: the number of entries, then room for 24 bone numbers of one byte. The bone numbers in a vertex count within such a map.

**Mesh, 48 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | drawing mode |
| 2 | 2 | number of vertices |
| 4 | 4 | from the lowest bit: 12 bits group, 12 bits material, 8 bits level of detail |
| 8 | 4 | from the lowest bit: visible, shape, sort (1 bit each), 5 bits number of weights, 8 bits kind of transparency, 8 bits size of a vertex, 6 bits kind of primitive, 2 further bits |
| 12 | 4 | first vertex |
| 16 | 4 | offset of the vertices in the vertex data |
| 20 | 4 | number that stands for the layout of a vertex |
| 24 | 4 | first index |
| 28 | 4 | number of indices |
| 32 | 4 | value to add to the indices |
| 36 | 1 | first bone |
| 37 | 1 | number of envelopes; the 3DS script takes it as the number of the bone map |
| 38 | 2 | number of the mesh |
| 40 | 2 | lowest vertex number used |
| 42 | 2 | highest vertex number used |
| 44 | 4 | used by the program at run time |

The first vertex stands at: offset of the vertex data + first vertex × size of a vertex + offset in the mesh. Indices are 16-bit numbers and count over all vertices of the vertex data, so the number of the first vertex must be taken off. The meshes of the 3DS games are triangle strips; 65,535 ends a strip and the next begins. Every second triangle of a strip has its corners in the opposite order.

**Vertex.** The number for the layout stands for a fixed list of values. RevilLib has a table of about 130 of them. The 3DS script reads this one of 36 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, three 32-bit floating-point numbers |
| 12 | 4 | normal, signed bytes, divided by 127 |
| 16 | 8 | texture position, two 32-bit floating-point numbers |
| 24 | 2 | first two bones |
| 26 | 2 | their weights, divided by 255 |
| 28 | 4 | tangent, signed bytes, divided by 127 |
| 32 | 2 | third and fourth bone |
| 34 | 2 | their weights |

In versions 0x70, 0x99 and 0x170 the positions of meshes with bones are 16-bit numbers. They run from the lowest to the highest corner of the model's box.

**Materials.** Versions 0x70, 0x99 and 0xC5 have the paths of the textures in the file, 64 characters each, and the materials after them. Later ones hold only the name of each material (128 characters) or its checksum, and the material itself is in the `.mrl` file.

**MRL of Monster Hunter Stories 2**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature or number of the file type |
| 4 | 4 | not known |
| 8 | 4 | number of materials |
| 12 | 4 | number of textures |
| 16 | 8 | not known |
| 24 | 8 | offset of the textures |
| 32 | 8 | offset of the materials |

A texture entry has 152 bytes: a code for the type of file, 20 bytes that are not known, and the path in 128 bytes. A material entry has 72 bytes. It begins with a code, 4 unused bytes, the checksum of the material's name, the size of its data and the checksum of the shader; the offset of the data stands 56 bytes after the start. The data is a list of pairs, checksum of a name and value, and then floating-point numbers. The checksums are CRC-32 without the last inversion, cut to 31 bits.

## Open questions and notes

- Up is the y axis in the 3DS files: the script turns the model by exchanging y and z for Blender.
- The two readers name one byte of the mesh differently, see the table.
- The material layout comes from one reader and one game, and the author marks parts of it as uncertain.
- The games' own source was not looked at.

## Sources

- Date: <https://en.wikipedia.org/wiki/MT_Framework>
- [include/revil/mod.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/include/revil/mod.hpp)
- [src/mtf_mod/serialize.cpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/serialize.cpp)
- [src/mtf_mod/common.cpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/common.cpp)
- [README.md](https://github.com/xZombieAlix/MT-Framework-Mobile---Blender-Model-Script/blob/2bb9c35be1f0ccfb3899e8317da1b6e6cf011a8e/README.md)
- [MRLStruct.py](https://github.com/AsteriskAmpersand/MHST2-MRL/blob/f9a0ec0005f787b2f1ee1cdd5c4cb6d4834a855c/MRLStruct.py)
- [MT Framework, Wikipedia](https://en.wikipedia.org/wiki/MT_Framework)
- [src/mtf_mod/header.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/header.hpp)
- [bones.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/bones.hpp)
- [mesh.hpp](https://github.com/PredatorCZ/RevilLib/blob/e17f9718ea571f040a7e1f331c28a4d45a6066b5/src/mtf_mod/mesh.hpp)
- [BlenderMTFrameworkMobile.py](https://github.com/xZombieAlix/MT-Framework-Mobile---Blender-Model-Script/blob/2bb9c35be1f0ccfb3899e8317da1b6e6cf011a8e/BlenderMTFrameworkMobile.py)
- [MHS2MRL.bt](https://github.com/AsteriskAmpersand/MHST2-MRL/blob/f9a0ec0005f787b2f1ee1cdd5c4cb6d4834a855c/MHS2MRL.bt)
