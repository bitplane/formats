---
id: granny-gr2
name: "Granny 3D file (GR2)"
also_known_as: ["GR2", "Granny2"]
kinds: ["3D model or scene", "animation", "texture"]
extensions: ["gr2"]
mime_types: []
platforms: ["Windows"]
developers: ["RAD Game Tools"]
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
needs: ["date", "samples", "specification"]
---

# Granny 3D file (GR2)

Models, skeletons, animations and textures in the format of Granny 3D, a toolkit that RAD Game Tools sold to makers of games. It is found in many games, among them Ragnarok Online and Divinity: Original Sin. A file describes its own structures: it holds a list of the fields of every kind of record, so that a program can read files with other fields than it expects.

## How to recognise it

The first 16 bytes are a signature. It also tells the byte order and the size of a pointer:

| Signature | Order | Pointers | Header version |
|---|---|---|---|
| `B8 67 B0 CA F8 6D B1 0F 84 72 8C 7E 5E 19 00 1E` | little-endian | 32 bits | 6 |
| `29 DE 6C C0 BA A4 53 2B 25 F5 B7 A5 F6 66 E2 EE` | little-endian | 32 bits | 7 |
| `29 75 31 82 BA 02 11 77 25 3A 60 2F F6 6A 8C 2E` | little-endian | 32 bits | 7 |
| `E5 9B 49 5E 6F 63 1F 14 1E 13 EB A9 90 BE ED C4` | little-endian | 64 bits | 7 |
| `E5 2F 4A E1 6F C2 8A EE 1E D2 B4 4C 90 D7 55 AF` | little-endian | 64 bits | 7 |
| `0E 11 95 B5 6A A5 B5 4B EB 28 28 50 25 78 B3 04` | big-endian | 32 bits | 7 |
| `0E 74 A2 0A 6A EB EB 64 EB 4E 1E AB 25 91 DB 8F` | big-endian | 32 bits | 7 |
| `31 95 D4 E3 20 DC 4F 62 CC 36 D0 3A B1 82 FF 89` | big-endian | 64 bits | 7 |
| `31 C2 4E 7C 20 40 A3 25 CC E1 C2 7A B1 32 49 F3` | big-endian | 64 bits | 7 |

The version is a field of its own; the column shows the versions that go with the signatures in the sources read.

## Versions and variants

Version 6 is known from Ragnarok Online, version 7 from later games. The records inside also carry a number, the tag, that changes with the release of the toolkit.

## What opens it

| Program | What it does |
|---|---|
| LSLib | an open library and converter for the games of Larian Studios, which reads and writes the files and converts them from and to COLLADA |

The toolkit itself is closed. For parts packed with method 1 or 2, LSLib calls `granny2.dll`, the library of the toolkit itself.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format.cs](https://github.com/Norbyte/lslib/blob/6f5f6987d10d8485876b8368431c948e4dea4f83/LSLib/Granny/GR2/Format.cs) and [Reader.cs](https://github.com/Norbyte/lslib/blob/6f5f6987d10d8485876b8368431c948e4dea4f83/LSLib/Granny/GR2/Reader.cs) of LSLib: the structures and a reader for versions 6 and 7
- [GR2, in the notes on the files of Ragnarok Online](https://github.com/rdw-archive/RagnarokFileFormats/blob/986c100346217a26eb581d4f66244db5569ef78b/GR2.MD): a second description, of version 6

## Samples

None recorded yet.

## Original software

- [Ragnarok Online 4.0, international](https://archive.org/details/iRO_ver4.0): 7 November 2004, ZIP file (673,947,665 bytes)
- [Ragnarok Online, Oceania](https://archive.org/details/new_20250217): September 2004, disc image
- [Ragnarok Online, India](https://archive.org/details/india-ragnarok-cd): 2005
- [Ragnarok Online, Europe](https://archive.org/details/install-ragnarok-eu-13)
- [Divinity: Original Sin on Steam](https://store.steampowered.com/app/230230/): sold for Windows

These are games that use the format. The toolkit itself was sold to makers of games only; the [maker's page](https://www.radgametools.com/granny.html) describes it.

The files are not visible in the file lists.

## Related formats

- [ONI GR2 picture](../o/oni-gr2.md) has the same ending and is something else.
- [COLLADA](../c/collada.md) is what the files are often converted to.
- [Ragnarok Online model (RSM)](../r/ragnarok-rsm.md) is the usual model of Ragnarok Online.
- [Granny 1 model](../g/granny-grn.md): the older format of the same family

## Technical specification

**First block, 32 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | signature |
| 16 | 4 | size of all headers: this block, the header and the list of sections |
| 20 | 4 | how the headers are packed; 0 means not packed |
| 24 | 8 | two whole numbers, 0 |

**Header** (56 bytes in version 6, 72 bytes in version 7)

| Offset | Size | Meaning |
|---|---|---|
| 32 | 4 | version, 6 or 7 |
| 36 | 4 | size of the file |
| 40 | 4 | CRC-32 of everything after the headers |
| 44 | 4 | offset of the list of sections, counted from the start of this header |
| 48 | 4 | number of sections |
| 52 | 8 | where the description of the root record is: number of the section, offset in it |
| 60 | 8 | where the root record is: number of the section, offset in it |
| 68 | 4 | tag, the version of the record types |
| 72 | 16 | four more tags |
| 88 | 4 | version 7 only: CRC-32 of the string table |
| 92 | 12 | version 7 only: three numbers, not used |

**Section, 44 bytes in the list**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind of packing: 0 none, 1 and 2 two versions of Oodle, 4 a newer method |
| 4 | 4 | offset of the data in the file |
| 8 | 4 | packed size |
| 12 | 4 | unpacked size |
| 16 | 4 | alignment |
| 20 | 4 | where the first packed part ends (packing 1 and 2) |
| 24 | 4 | where the second packed part ends |
| 28 | 4 | offset of the list of pointers to repair |
| 32 | 4 | number of these |
| 36 | 4 | offset of the list of records with mixed sizes of numbers |
| 40 | 4 | number of these |

**Pointers.** After a section is unpacked, its pointers have to be filled in. An entry in the list has three 32-bit numbers: the place of the pointer in this section, the section it points to, and the offset there. The second list serves files whose byte order is not that of the machine.

**Record types.** A type is a list of members that ends with a member of type 0. Each member has a type number, a pointer to its name, a pointer to the type of the records inside it, the length if it is a fixed array, three extra tags and one more number.

| Number | Type of member |
|---|---|
| 0 | end of the list |
| 1 | record in place |
| 2 | pointer to a record |
| 3 | count and pointer to an array of records |
| 4 | count and pointer to an array of pointers to records |
| 5 | pointer to a type and pointer to a record of that type |
| 7 | the same for an array |
| 8 | pointer to a text that ends with a zero byte |
| 9 | transform |
| 10 | 32-bit float |
| 11, 12 | 8-bit whole number, signed and unsigned |
| 13, 14 | 8-bit fraction, signed and unsigned |
| 15, 16 | 16-bit whole number, signed and unsigned |
| 17, 18 | 16-bit fraction, signed and unsigned |
| 19, 20 | 32-bit whole number, signed and unsigned |
| 21 | 16-bit float |
| 22 | empty pointer |

**Transform, 68 bytes:** a word of flags (1 = has a position, 2 = has a rotation, 4 = has a scale), position (three floats), rotation (quaternion x, y, z, w), and a 3 × 3 matrix for scale and shear.

The root record points to the lists of textures, materials, skeletons, corner sets, triangle sets, meshes, models, tracks and animations.

## Open questions and notes

- How the packed data is coded is not described here. The notes on Ragnarok Online call the old method an arithmetic coder with a model that adapts.
- The checksum was not tried out for this page.

## Sources

- [Format.cs](https://github.com/Norbyte/lslib/blob/6f5f6987d10d8485876b8368431c948e4dea4f83/LSLib/Granny/GR2/Format.cs)
- [Reader.cs](https://github.com/Norbyte/lslib/blob/6f5f6987d10d8485876b8368431c948e4dea4f83/LSLib/Granny/GR2/Reader.cs)
- [GR2, in the notes on the files of Ragnarok Online](https://github.com/rdw-archive/RagnarokFileFormats/blob/986c100346217a26eb581d4f66244db5569ef78b/GR2.MD)
