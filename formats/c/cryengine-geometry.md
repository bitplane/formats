---
id: cryengine-geometry
name: "CryEngine geometry (CGF, CHR, CGA, CAF)"
also_known_as: ["CGF", "Crytek Geometry Format", "CryTek chunk file"]
kinds: ["3D model or scene"]
extensions: ["cgf", "chr", "cga", "caf"]
mime_types: []
platforms: ["Windows"]
developers: ["Crytek"]
first_released: "<=2004"
date_basis: "sourced limit: Far Cry came out in March 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CryEngine geometry (CGF, CHR, CGA, CAF)

The models of Crytek's game engine, used in Far Cry, Crysis, Aion and other games. `.cgf` files are things that stand still, `.chr` characters, and `.cga` things with moving parts. `.caf` files have the same build and hold animations.

## How to recognise it

| First bytes | Version |
|---|---|
| `43 72 79 54 65 6B 00 00` ("CryTek") | 0x744 and 0x745: Far Cry, Crysis |
| `4E 43 41 69 6F 6E 00 00` ("NCAion") | the same, in the game Aion |
| `43 72 43 68` ("CrCh") | 0x746 |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PyFFI | reads and writes the files of Far Cry and Crysis |
| Lumberyard | Amazon's descendant of the engine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PyFFI: description of the format in XML](https://github.com/niftools/pyffi/blob/7f4404dbb8cf832dadd4b3150819340b8764f9b0/pyffi/formats/cgf/cgf.xml)
- [PyFFI: the reader](https://github.com/niftools/pyffi/blob/7f4404dbb8cf832dadd4b3150819340b8764f9b0/pyffi/formats/cgf/__init__.py)
- [Lumberyard: the head and the table of chunks](https://github.com/aws/lumberyard/blob/413ecaf24d7a534801cac64f50272fe3191d278f/dev/Code/CryEngine/Cry3DEngine/CGF/ChunkFileComponents.h)
- [Lumberyard: the structures of the chunks](https://github.com/aws/lumberyard/blob/413ecaf24d7a534801cac64f50272fe3191d278f/dev/Code/CryEngine/CryCommon/CryHeaders.h)
- [Wikipedia: Far Cry](https://en.wikipedia.org/wiki/Far_Cry_(video_game))

## Samples

None recorded yet.

## Original software

- [Far Cry, demo](https://archive.org/details/FarCryDemo), Crytek and Ubisoft, January 2004, for Windows
- [Far Cry, German edition](https://archive.org/details/farcrygerman), 2004, the DVD, for Windows
- [Far Cry, Polish edition](https://archive.org/details/far-cry_202508), 2004, for Windows

None of them was opened for this page. In the demo the files stand inside the archives of the installer.

## Related formats

- [Cadath CGF](../c/cadath-cgf.md): an unrelated format with the same ending

## Technical specification

A file is a head, a table and a set of chunks. The head and the table are little-endian.

**Versions 0x744 and 0x745:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark, filled with zeros |
| 8 | 4 | FFFF0000 for geometry, FFFF0001 for animation |
| 12 | 4 | version |
| 16 | 4 | position of the table |

The table is a count and then type, version, position and number of each chunk, 32 bits each. In version 0x745 the size follows.

**Version 0x746:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | "CrCh" |
| 4 | 4 | version |
| 8 | 4 | number of chunks |
| 12 | 4 | position of the table |

An entry of the table has the type and version with 16 bits each, then number, size and position with 32 bits each.

If the highest bit of a chunk's version is set, the chunk is big-endian.

**Types of chunks.** Add the number to 0xCCCC0000 for the older versions and to 0x1000 for 0x746.

| Number | Contents |
|---|---|
| 0x00 | mesh |
| 0x01 | helper, for example a point to attach things |
| 0x03 | bones |
| 0x05 | names of the bones |
| 0x09 | light |
| 0x0B | node: an object with its place in the scene |
| 0x0C | material |
| 0x0D | controller: movement of a bone |
| 0x0E | length and speed of the animation |
| 0x0F | shape of the bones for physics |
| 0x11 | morph target |
| 0x12 | first place of each bone |
| 0x13 | where the file came from |
| 0x14 | name of the material |
| 0x15 | how it was exported |
| 0x16 | data stream |
| 0x17 | subsets of a mesh |
| 0x18 | data for physics |

There are two more groups for Crysis and later, starting at 0xACDC0000 and 0xAAFC0000 (0x2000 and 0x3000 in version 0x746). They hold skeletons and skins that are ready for the engine.

Most chunks in the older versions repeat their entry from the table at the start.

**Mesh in Far Cry**, chunk version 0x744. Four bytes, among them whether there are weights and colours. The number of vertices, texture positions and faces, and the number of another chunk with moving vertices. Then:

- vertices: position and normal, 3 floats each
- faces: three vertices, a material and a smoothing group, 32 bits each
- texture positions, 2 floats each
- three texture positions for each face, 32 bits each
- for each vertex a count of bones, and for each bone its number, a shift (3 floats) and a weight
- colours, 3 bytes for each vertex

**Mesh in Crysis**, chunk version 0x800. It has the counts of vertices, indices and subsets, and the numbers of other chunks where the data are. Each data stream holds one kind: 0 positions, 1 normals, 2 texture positions, 3 and 4 colours, 5 indices, 6 tangents, 9 bones. The subsets give a first index, a count and a material.

**Node.** Name (64 bytes), the chunk with its object, the parent, the number of children, the material, a 4 x 4 matrix, then position, rotation as a quaternion x, y, z, w, and scale. Three chunks with controllers and a text with properties follow.

## Open questions and notes

PyFFI's description was worked out from game files. The code of Lumberyard is by the makers of the engine and Amazon, but newer than the games.

The unit of length wasn't confirmed.

## Sources

- [PyFFI: description of the format in XML](https://github.com/niftools/pyffi/blob/7f4404dbb8cf832dadd4b3150819340b8764f9b0/pyffi/formats/cgf/cgf.xml)
- [PyFFI: the reader](https://github.com/niftools/pyffi/blob/7f4404dbb8cf832dadd4b3150819340b8764f9b0/pyffi/formats/cgf/__init__.py)
- [Lumberyard: the head and the table of chunks](https://github.com/aws/lumberyard/blob/413ecaf24d7a534801cac64f50272fe3191d278f/dev/Code/CryEngine/Cry3DEngine/CGF/ChunkFileComponents.h)
- [Lumberyard: the structures of the chunks](https://github.com/aws/lumberyard/blob/413ecaf24d7a534801cac64f50272fe3191d278f/dev/Code/CryEngine/CryCommon/CryHeaders.h)
- [Wikipedia: Far Cry](https://en.wikipedia.org/wiki/Far_Cry_(video_game))
