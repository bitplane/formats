---
id: blender-blend
name: "Blender file"
also_known_as: [".blend"]
kinds: ["3D model or scene", "animation", "document, catalogue or container"]
extensions: ["blend", "blend1"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Blender Foundation"]
first_released: "<=1994"
date_basis: "sourced limit: the first version of Blender, January 1994; when the present layout with its table of structures came is not known"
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

# Blender file

The working file of Blender, the free 3D program. It is close to a copy of the program's memory: the structures of all objects are written as they are, with their pointers. So that other versions can read them, every file also carries a table that names each structure, its members and their types.

## How to recognise it

The first seven bytes are `BLENDER`. A packed file begins with the mark of gzip, `1F 8B`, or of Zstandard, `28 B5 2F FD`; `BLENDER` appears after unpacking.

## Versions and variants

| Form | Difference |
|---|---|
| 4-byte or 8-byte pointers | as the computer that wrote the file; a letter in the head tells which |
| little-endian or big-endian | also in the head |
| packed with gzip | Blender 2.93 and before |
| packed with Zstandard | Blender 3.0 and after |
| new head, Blender 5.0 | 17 bytes, with 64-bit lengths in the blocks |

Blender adds a digit to the ending for its backups, as in `.blend1`.

## What opens it

| Program | What it does |
|---|---|
| Blender | the program itself; new versions read old files |
| assimp | reads the meshes of older files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The mystery of the blend](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/doc/blender_file_format/mystery_of_the_blend.html): the description that comes with the source of Blender, written for version 2.54
- [readfile.cc](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/source/blender/blenloader/intern/readfile.cc) and [BLO_blend_defs.hh](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/source/blender/blenloader/BLO_blend_defs.hh) of Blender 4.2: the reader and the codes of the blocks
- [BLO_core_blend_header.hh](https://github.com/blender/blender/blob/a37564c4df7a9b604809e5192918400e46a0205f/source/blender/blenloader_core/BLO_core_blend_header.hh), [blo_core_blend_header.cc](https://github.com/blender/blender/blob/a37564c4df7a9b604809e5192918400e46a0205f/source/blender/blenloader_core/intern/blo_core_blend_header.cc) and [BLO_core_bhead.hh](https://github.com/blender/blender/blob/a37564c4df7a9b604809e5192918400e46a0205f/source/blender/blenloader_core/BLO_core_bhead.hh) of Blender 5.0: the old and the new head
- [writefile.c](https://github.com/blender/blender/blob/f1cca3055776be50f59dd4fb6de3018afb53d52c/source/blender/blenloader/intern/writefile.c) of Blender 3.0: the first version that packs with Zstandard

## Samples

None recorded yet.

## Original software

- [Blender 1.35, 1.56 and 1.58](https://archive.org/details/blender-nan-era-bsd-sunos-builds), for BSD and SunOS, from the time before the source was opened
- [Blender 2.27](https://archive.org/details/blender-v-2.27), 2003, for Windows
- [Blender 2.31a](https://archive.org/details/tucows_9067_Blender), November 2003, for Linux

None of them was opened for this page.

## Related formats

- [VideoScape 3D object (GEO)](../v/videoscape-3d-geo.md) is one of the older formats that Blender could write.
- [FBX](../f/fbx.md), [COLLADA](../c/collada.md) and [glTF](../g/gltf.md) are used to take models from Blender to other programs.

## Technical specification

**Head** of files before version 5.0:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `BLENDER` |
| 7 | 1 | size of a pointer: `_` for 4 bytes, `-` for 8 |
| 8 | 1 | order of bytes: `v` little-endian, `V` big-endian |
| 9 | 3 | version in digits, `254` for 2.54 |

**Head** of the new form:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `BLENDER` |
| 7 | 2 | size of the head in digits, `17` |
| 9 | 1 | `-` |
| 10 | 2 | version of the layout, `01` |
| 12 | 1 | `v`; there is no big-endian form any more |
| 13 | 4 | version in digits, `0500` for 5.0 |

**Blocks.** The rest is a row of blocks. In the old form a block begins so:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | code |
| 4 | 4 | length of the data |
| 8 | 4 or 8 | address the data had in memory |
|  | 4 | number of the structure in the table |
|  | 4 | how many of these structures follow |

The new form has 32 bytes: code and number of the structure with 4 bytes each, then address, length and count with 8 bytes each.

| Code | Content |
|---|---|
| `REND` | frame range and name of the scene, for a quick look |
| `TEST` | small preview: width, height, then 4 bytes per pixel in the order red, green, blue, alpha |
| `GLOB` | settings of the whole file |
| two letters and two zero bytes | an object of Blender, such as `SC` for a scene, `OB` for an object, `ME` for a mesh |
| `DATA` | data that belongs to the block before it |
| `DNA1` | the table of structures |
| `ENDB` | end of the file |

A pointer inside the data is the old address of another block. A reader keeps a list of these addresses to find the block that is meant.

**Table of structures.** It begins with `SDNA` and has four parts, each aligned to 4 bytes. `NAME` and a count: the names of all members, each closed by a zero byte. `TYPE` and a count: the names of all types. `TLEN`: the size of each type, 2 bytes each. `STRC` and a count: for each structure the number of its type, the number of its members, and for each member the number of its type and of its name, all with 2 bytes. A `*` in a name makes it a pointer, and `[4]` makes it a list of four.

## Open questions and notes

- The structures themselves change from version to version. Only the table in the file tells how they are laid out.
- The description was written by a user of version 2.54. The new head was read in Blender's own source only.

## Sources

- Date: <https://en.wikipedia.org/wiki/Blender_(software)>
- [The mystery of the blend](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/doc/blender_file_format/mystery_of_the_blend.html)
- [readfile.cc](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/source/blender/blenloader/intern/readfile.cc)
- [BLO_blend_defs.hh](https://github.com/blender/blender/blob/a51f293548adba0dda086f5771401e8d8ab66227/source/blender/blenloader/BLO_blend_defs.hh)
- [BLO_core_blend_header.hh](https://github.com/blender/blender/blob/a37564c4df7a9b604809e5192918400e46a0205f/source/blender/blenloader_core/BLO_core_blend_header.hh)
- [blo_core_blend_header.cc](https://github.com/blender/blender/blob/a37564c4df7a9b604809e5192918400e46a0205f/source/blender/blenloader_core/intern/blo_core_blend_header.cc)
- [BLO_core_bhead.hh](https://github.com/blender/blender/blob/a37564c4df7a9b604809e5192918400e46a0205f/source/blender/blenloader_core/BLO_core_bhead.hh)
- [writefile.c](https://github.com/blender/blender/blob/f1cca3055776be50f59dd4fb6de3018afb53d52c/source/blender/blenloader/intern/writefile.c)
