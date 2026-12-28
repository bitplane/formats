---
id: yukes-yobj
name: "Yuke's YOBJ model"
also_known_as: ["Yukes Object", "Yukes 3D Object", "JBOY"]
kinds: ["3D model or scene"]
extensions: ["yobj", "ymp"]
mime_types: []
platforms: ["PlayStation 2", "Xbox 360", "PlayStation 3"]
developers: ["Yuke's"]
first_released: "<=2004"
date_basis: "sourced limit: release of *Rumble Roses*, a game that uses the format"
registry_ids:
  just_solve: "Yobj"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Yuke's YOBJ model

The model format of the Japanese game developer Yuke's, used in its wrestling games and in others such as *Rumble Roses*, *Pacific Rim* and *Real Steel*. A file holds meshes, a skeleton and the names of the materials and objects. Textures and animations are kept in other files.

## How to recognise it

A PlayStation 2 file begins with the text `YOBJ` and stores numbers with the low byte first. On the Xbox 360 and PlayStation 3 the numbers are stored with the high byte first and the text is reversed, `JBOY`. Some games put 8 bytes in front, `DUMY` and four bytes of padding; such files have another ending, for example `.ymp`.

## Versions and variants

The header and the bones are alike in the PlayStation 2 and Xbox 360 files that the sources describe. The mesh records are not: 64 bytes on the PlayStation 2, 180 bytes in *Rumble Roses XX* for the Xbox 360.

## What opens it

| Program | What it does |
|---|---|
| Blender import script by Mariusz Szkaradek | reads the PlayStation 2 models of *Rumble Roses*; its text is in the forum topic under Documentation |
| yobj_pof0_generator | writes the closing `POF0` block anew for a file of *Rumble Roses XX* |

Several closed tools for changing the files, among them X-Rey and YOBJ File Editor, are named by Just Solve the File Format Problem.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Yukes-YOBJ-Format-Documentation](https://github.com/xMcacutt/Yukes-YOBJ-Format-Documentation/blob/17f64aad52e03af16d3486aeb35c145f856d8550/README.md): description of the PlayStation 2 form by xMcacutt, with open questions marked
- [YOBJ to OBJ convert algorithm](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/YOBJ%20to%20OBJ%20convert%20algorithm_10762.md): forum topic with the text of the Blender script
- [pof0gen.c](https://github.com/rumblerosesxx/yobj_pof0_generator/blob/eb746292d2448ad79b3e5857c47435069a815ef9/pof0gen.c) and its [README](https://github.com/rumblerosesxx/yobj_pof0_generator/blob/eb746292d2448ad79b3e5857c47435069a815ef9/README.md): header and mesh records of the Xbox 360 form, and the coding of `POF0`
- [Yuke's REAL STEEL .jboy.yobj files help](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Yuke%27s%20REAL%20STEEL%20.jboy.yobj%20files%20help_25858.md): forum topic about the form of *Real Steel*
- [Yobj](http://fileformats.archiveteam.org/wiki/Yobj): Just Solve the File Format Problem, with links to tools

## Samples

- [`10021_import-rumble-roses-ps2-2011-11-06.rar`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/10021_import-rumble-roses-ps2-2011-11-06.rar) (66,666 bytes): a sample model from *Rumble Roses* on the PlayStation 2, with notes for a hex editor, from a [topic of the XeNTaX forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%2420%20for%20importerexporter%20for%20PS2%20YOBJ%20model%20format_13544.md)

## Original software

- [Rumble Roses](https://archive.org/details/rumble-roses-usa), Yuke's and Konami, PlayStation 2, American disc
- [WWE SmackDown! vs. Raw](https://archive.org/details/wwe-smack-down-vs.-raw-europe-beta), Yuke's, PlayStation 2, public beta of August 2004

## Related formats

None known.

## Technical specification

Offsets inside the file count from byte 8, right after the text and the first number; for files with `DUMY` in front, from byte 16.

**Header**

| Position | Size | Meaning |
|---|---|---|
| 0 | 4 | `YOBJ` or `JBOY` |
| 4 | 4 | distance from byte 8 to the `POF0` block |
| 8 | 4 | not known; 0 in the files `pof0gen.c` handles |
| 12 | 4 | offset of the `POF0` block, the same value again |
| 16 | 8 | 0 |
| 24 | 4 | number of meshes |
| 28 | 44 | counts and offsets, see the next table |

The two descriptions put some of the counts and offsets in a different order. The table gives the position of each value in the file.

| Value | PlayStation 2 | Xbox 360 |
|---|---|---|
| number of meshes | 24 | 24 |
| offset of the meshes | 36 | 28 |
| number of bones | 28 | 32 |
| number of materials | 32 | 36 |
| offset of the bones | 40 | 40 |
| offset of the material names | 44 | 44 |
| offset of the object names | 48 | 48 |
| number of objects | 52 | 52 |

The header ends with padding, to byte 72 on the PlayStation 2.

**Bone**, 80 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | name, filled with zeros |
| 16 | 16 | position relative to the parent, four 32-bit floats |
| 32 | 12 | rotation, three floats: angles about x, y and z in radians |
| 44 | 4 | padding |
| 48 | 4 | number of the parent bone; for none the documentation gives 0xFFFF |
| 52 | 8 | two floats, seldom used |
| 60 | 4 | not known |
| 64 | 12 | three floats, perhaps the position in the space of the model |
| 76 | 4 | float, not known |

**Mesh, PlayStation 2**, 64 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | number of submeshes |
| 8 | 4 | offset of a block that is not understood |
| 12 | 4 | offset of the submeshes |
| 16 | 4 | number of the object the mesh belongs to |
| 20 | 4 | not known |
| 24 | 4 | offset of the vertex data |
| 28 | 4 | offset of the weights |
| 32 | 4 | not known |
| 36 | 4 | number of faces, according to the documentation; the script takes this value as the number of sets of weights |
| 40 | 4 | number of vertices |
| 44 | 4 | padding |
| 48 | 16 | four floats, perhaps the origin of the mesh |

The vertex data is laid out for the vector unit of the console. It begins with the offset of the first buffer. Each buffer is preceded by 16 bytes, whose last two are the number of entries and the unpack command for four floats. The first buffer has the positions as x, y, z and 1, the second the normals.

**Submesh, PlayStation 2**, 208 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | eight floats, not known |
| 32 | 4 | not known |
| 36 | 4 | nearly always 7 |
| 40 | 4 | number of the material |
| 44 | 148 | padding |
| 192 | 4 | two 16-bit numbers, not known |
| 196 | 4 | number of strips |
| 200 | 4 | offset of the strip records |
| 204 | 4 | offset of the strip data |

A strip record has four 32-bit numbers: the number of corners, one that is not known, the number of faces and the offset of the data. The data starts with 48 bytes about the buffer and ends with the number hex 17. In between each corner takes 32 bytes: three floats for the texture position (the third is not used by the script, which also turns the second round as 1 - v), the number of the vertex as a 32-bit integer, and four floats that are not known. The corners form a strip of triangles whose turning direction changes with every triangle.

**Mesh, Xbox 360**, 180 bytes, as far as `pof0gen.c` uses it

| Position | Size | Meaning |
|---|---|---|
| 0 | 4 | number of vertices |
| 4 | 4 | number of draw calls |
| 104 | 4 | offset of the vertices |
| 108 | 4 | offset of the weights |
| 112 | 4 | offset of the texture positions |
| 144 | 4 | number of textures |
| 148 | 4 | offset of the textures |
| 152 | 4 | offset of the draw calls, 12 bytes each |

**Names.** Material names and object names follow each other, up to 16 bytes each. Materials are numbered by their place in the list.

**POF0.** After the text `POF0` comes the length as a 32-bit number, then a list of the places in the file where an offset is stored, probably so that the game can turn them into addresses. Each entry is the distance from the place before (the first from byte 8), divided by 4. The two highest bits of its first byte give the size: 1 for one byte, 2 for two bytes, 3 for four bytes, high byte first; the other bits are the value. The list is filled up with zeros to a multiple of 4.

## Open questions and notes

- The documentation calls `POF0` an encrypted text that yields the paths of textures. The generator, which rebuilds the block from the offsets of a file, shows it as a list of places. The second reading is used here.
- The documentation describes a left-handed coordinate system. Which way the axes point is not said.
- How the weights are tied to the bones is not known on the PlayStation 2.
- A longer specification of the PlayStation 2 form was posted on the forum smacktalks.org. It could not be opened for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rumble_Roses>
- [Yukes-YOBJ-Format-Documentation](https://github.com/xMcacutt/Yukes-YOBJ-Format-Documentation/blob/17f64aad52e03af16d3486aeb35c145f856d8550/README.md)
- [YOBJ to OBJ convert algorithm](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/YOBJ%20to%20OBJ%20convert%20algorithm_10762.md)
- [pof0gen.c](https://github.com/rumblerosesxx/yobj_pof0_generator/blob/eb746292d2448ad79b3e5857c47435069a815ef9/pof0gen.c)
- [README](https://github.com/rumblerosesxx/yobj_pof0_generator/blob/eb746292d2448ad79b3e5857c47435069a815ef9/README.md)
- [Yuke's REAL STEEL .jboy.yobj files help](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Yuke%27s%20REAL%20STEEL%20.jboy.yobj%20files%20help_25858.md)
- [Yobj](http://fileformats.archiveteam.org/wiki/Yobj)
