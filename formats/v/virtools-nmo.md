---
id: virtools-nmo
name: "Virtools composition (NMO, CMO, VMO)"
also_known_as: ["Nemo file", "Virtools Media Object"]
kinds: ["3D model or scene"]
extensions: ["nmo", "cmo", "vmo", "nms"]
mime_types: []
platforms: ["Windows"]
developers: ["Virtools"]
first_released: ""
date_basis: ""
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

# Virtools composition (NMO, CMO, VMO)

The files of Virtools, a program for making interactive 3D scenes and games. They keep whole scenes: objects, meshes, materials, textures, sounds, movement, data tables and the graphs that give things their behaviour. The four endings share one layout.

## How to recognise it

The first eight bytes are `Nemo Fi` and a zero byte. The file version is a 4-byte number at offset 16; 8 is the usual one.

## Versions and variants

Versions 2 to 9 of the layout are known. Virtools 2.x writes 8. The table of objects at the start came with version 7, the second part of the header with 5, and the data of the managers with 6.

## What opens it

| Program | What it does |
|---|---|
| libnmo | library and tools, reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File format](https://github.com/doyaGu/libnmo/blob/3c23bdd7a89e1387e8fafc8337876cf9b9f3088b/docs/file-format.md), description of the container
- [How each class stores its state](https://github.com/doyaGu/libnmo/blob/3c23bdd7a89e1387e8fafc8337876cf9b9f3088b/docs/file-format-classes.md)
- [README.md](https://github.com/doyaGu/libnmo/blob/3c23bdd7a89e1387e8fafc8337876cf9b9f3088b/README.md)

## Samples

None recorded yet.

## Original software

- [Virtools 4.0](https://archive.org/details/dassault.-systemes.-virtools.-v-4.0), Dassault Systèmes, 2006, Windows, installer
- [Virtools Web Player 3.5](https://archive.org/details/virtools-web-player-3.5), 2005, Windows: only shows finished scenes
- [3DVIA Virtools Player 5.0.0.20](https://archive.org/details/3dvia-virtools-player-5.0.0.20), Windows

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The layout is that of version 8 where nothing else is said.

**Header, first part**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `Nemo Fi` and a zero byte |
| 8 | 4 | checksum |
| 12 | 4 | version of the engine |
| 16 | 4 | file version, 2 to 9 |
| 20 | 4 | zero |
| 24 | 4 | bits: 1 objects packed one by one (old), 2 textures outside the file (old), 4 for the player, 8 whole file packed |
| 28 | 4 | packed size of the object table |

**Second part, from version 5**

| Offset | Size | Meaning |
|---|---|---|
| 32 | 4 | packed size of the data |
| 36 | 4 | unpacked size of the data |
| 40 | 4 | number of managers |
| 44 | 4 | number of objects |
| 48 | 4 | highest object number |
| 52 | 4 | version of the product |
| 56 | 4 | build of the product |
| 60 | 4 | unpacked size of the object table |

**Object table.** It is packed with zlib when the two sizes differ. For each object: its number (the top bit means that the object is only referred to), the number of its class, the place of its data in the unpacked data, the length of the name and the name. After this come the plug-ins that the work needs, and the size and number of the files included.

**Data.** First the managers, each with a mark of 8 bytes, a size and a chunk. Then the objects, each with a size and a chunk. Included files follow at the end, each with name and size.

**The checksum** is Adler-32 over the header with the checksum field set to zero, the object table and the packed data.

**A chunk** has a version, the low 8 bits of the class number, bits for optional lists, its size in units of 4 bytes, the values, and the lists. The values are arranged in sections: each has a mark of 4 bytes, the place of the next section (0 for the last) and its values. Everything takes full units of 4 bytes. A text has its length, with the zero at the end, and is filled up.

**A mesh (class 32)** has among others these sections:

| Mark (hex) | Contents |
|---|---|
| 100000 | number of materials, for each the number of the object and a zero |
| 10000 | number of triangles, for each three corner numbers and the number of its material, 2 bytes each |
| 40000 | number of lines, for each two corner numbers of 2 bytes |
| 20000 | corner points, see below |
| 80000 | weights |
| 4000 | further layers of material with their own places in the texture |

The section with the corner points has their number, 4 bytes of bits, a length, and then lists for all points: positions, colours, highlight colours, normals, places in the texture. The bits shorten it: 1 one colour for all, 2 one highlight colour for all, 4 no normals, 8 one place for all, 10 hex no positions. A colour is a 4-byte number with opacity in its high byte, then red, green, blue.

**A 3D object (class 33)** has its current mesh, the list of its meshes, and in the section 100000 hex its bits, the world matrix as four rows of three numbers, and its parent when it has one.

## Open questions and notes

- The description belongs to libnmo, a library begun in November 2025. It has a file with instructions for AI tools, so parts of it may have been written with such help. Its authors say that they tested it on real files of version 8 only; for the others they went by the behaviour of the engine.
- No second description was found in one search on GitHub.
- When Virtools first came out was not found.

## Sources

- [File format](https://github.com/doyaGu/libnmo/blob/3c23bdd7a89e1387e8fafc8337876cf9b9f3088b/docs/file-format.md)
- [How each class stores its state](https://github.com/doyaGu/libnmo/blob/3c23bdd7a89e1387e8fafc8337876cf9b9f3088b/docs/file-format-classes.md)
- [README.md](https://github.com/doyaGu/libnmo/blob/3c23bdd7a89e1387e8fafc8337876cf9b9f3088b/README.md)
