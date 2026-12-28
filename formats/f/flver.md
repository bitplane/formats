---
id: flver
name: "FromSoftware model (FLVER)"
also_known_as: ["Dark Souls model", "FLV"]
kinds: ["3D model or scene"]
extensions: ["flver", "flv"]
mime_types: []
platforms: ["PlayStation 3", "Xbox 360", "PlayStation 4", "Windows"]
developers: ["FromSoftware"]
first_released: "<=2011"
date_basis: "sourced limit: the year of Dark Souls, whose files have version 0x2000B or later; files with lower numbers may be older"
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

# FromSoftware model (FLVER)

Models of FromSoftware's games, among them Dark Souls, Bloodborne and Sekiro: figures, weapons, objects and parts of maps. A file holds meshes, bones, materials and marked points. The textures are separate files.

## How to recognise it

The file begins with the five letters `FLVER` and a zero byte. `L` and a zero byte follow for low byte first, `B` and a zero byte for high byte first.

## Versions and variants

SoulsFormats lists these version numbers:

| Version | Game |
|---|---|
| 0x2000B to 0x2000D | Dark Souls |
| 0x20009, 0x2000F, 0x20010 | Dark Souls II |
| 0x20005, 0x2000E | a Gundam Unicorn game |
| 0x20013, 0x20014 | Bloodborne, Dark Souls III |
| 0x20016, 0x2001A | Sekiro |

Files with numbers below 0x20000 have the same beginning but another layout; SoulsFormats reads them with a second set of rules, "FLVER0". This page describes the newer files.

## What opens it

| Program | What it does |
|---|---|
| SoulsFormats | library for .NET: reads and writes the files |
| Noesis | shows and converts models with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- SoulsFormats by JKAnderson: [`FLVER2.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/FLVER2.cs), [`Mesh.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/Mesh.cs), [`FaceSet.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/FaceSet.cs), [`VertexBuffer.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/VertexBuffer.cs), [`Vertex.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/Vertex.cs), [`LayoutMember.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/LayoutMember.cs), [`Bone.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/Bone.cs), [`Dummy.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/Dummy.cs)
- Plug-in for Noesis: [`fmt_DarkSouls_flv.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DarkSouls_flv.py)

## Samples

None recorded yet.

## Original software

- [Demon's Souls, trade demo](https://archive.org/details/demons-souls-trade-demo): 2009, for the PlayStation 3, disc image
- [Dark Souls, prototype](https://archive.org/details/DarkSoulsAug212011prototype): 21 August 2011
- [Dark Souls: Prepare to Die Edition](https://archive.org/details/dark-souls-prepare-to-die-edition-bles-01765): 2012, for the PlayStation 3, disc image
- [Dark Souls with Artorias of the Abyss, Japan](https://archive.org/details/dark-souls-with-artorias-of-the-abyss-edition-japan-pc.-7z): 25 October 2012, for Windows
- [Dark Souls: Remastered on Steam](https://store.steampowered.com/app/570940/): 2018, sold for Windows
- [Dark Souls III on Steam](https://store.steampowered.com/app/374320/): 2016, sold for Windows
- [Sekiro on Steam](https://store.steampowered.com/app/814380/): 2019, sold for Windows

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

All offsets count from the start of the file, unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `FLVER`, zero byte |
| 6 | 2 | `L` or `B` (order of the bytes), zero byte |
| 8 | 4 | version |
| 12 | 4, 4 | offset and length of the data: indices and corner points |
|  | 4, 4, 4, 4, 4 | number of marked points, materials, bones, meshes, buffers of corner points |
|  | 12, 12 | smallest and largest corner of the box, floating-point numbers |
|  | 4, 4 | number of triangles in the finest meshes; number of all triangles |
|  | 1 | size of an index in bits: 0 (each list of indices says it), 8, 16 or 32 |
|  | 1 | 1: texts are UTF-16; 0: Shift-JIS |
|  | 2 | unknown byte, zero |
|  | 4 | not known |
|  | 4, 4, 4 | number of index lists, layouts, textures |
|  | 2, 2 | two unknown bytes, two zeros |
|  | 8 | zero |
|  | 4 | not known, 0 to 4 |
|  | 20 | zero |

The lists follow each other in this order: marked points (64 bytes each), materials (32), bones (128), meshes (48), index lists (32; up to version 0x20005 only 16), buffers (32), layouts (16), textures (32).

**Bone:** position (3 floating-point numbers), offset of the name, rotation (3 angles), number of the parent and of the first child (16 bits each), scale (3), number of the next and the previous bone at the same level (16 bits each), box (two corners, with an unknown number between them), 52 zero bytes. -1 means none.

**Material:** offset of the name, offset of the name of its shader file (MTD), number of textures, number of the first texture, flags, offset of a further block, an unknown number, zero. A **texture** has the offsets of its path and of its kind (such as a colour map), a scale for both directions, and further numbers.

**Mesh:** a byte that says whether the mesh is moved by bones, 3 zero bytes, number of the material, 8 zero bytes, number of the default bone, number of bones, offset of the box, offset of the list of bones, number of index lists and the offset of their numbers, number of buffers (1 to 3) and the offset of their numbers.

**Index list:** flags (4 bytes), a byte for strips, a byte for hiding back faces, 2 unknown bytes, number of indices, offset of the indices from the start of the data; then length, 0, size of an index in bits, 0. The highest bits of the flags mark lists for motion blur (0x80000000), compressed edges of the PlayStation 3 (0x40000000) and the coarser forms (0x01000000 and 0x02000000). In a strip, index 0xFFFF starts a new one.

**Buffer:** number of the buffer, number of its layout, size of a corner point, their number, 8 zero bytes, length, offset from the start of the data.

**Layout:** number of members, 8 zero bytes, offset of the members. A member has 20 bytes: an unknown number, the offset in the corner point, the type, the meaning, a counter for members of the same meaning.

| Type | Values |
|---|---|
| 1, 2, 3 | two, three, four floating-point numbers |
| 0x10, 0x11, 0x13, 0x2F | four bytes |
| 0x12, 0x18 | four bytes; four 16-bit numbers: bones |
| 0x15 | two 16-bit numbers |
| 0x16, 0x1A, 0x2E | four 16-bit numbers |
| 0xF0 | compressed edge data of the PlayStation 3 |

| Meaning | Content |
|---|---|
| 0 | position |
| 1 | weights of the bones |
| 2 | numbers of the bones, counted in the list of the mesh |
| 3 | normal |
| 5 | texture coordinates |
| 6, 7 | tangent, second tangent |
| 10 | colour |

A byte of a normal stands for (byte - 127) / 127, a 16-bit number for number / 32767. Texture coordinates in 16 bits are divided by 1024, from version 0x2000F by 2048. Weights are divided by 127, 255 or 32767, depending on the type.

## Open questions and notes

- The colour of a marked point has another order of bytes in version 0x20010; SoulsFormats isn't sure about it.
- The layout comes from SoulsFormats. The plug-in for Noesis was written earlier and reads only a part.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dark_Souls_(video_game)>
- [`FLVER2.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/FLVER2.cs)
- [`Mesh.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/Mesh.cs)
- [`FaceSet.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/FaceSet.cs)
- [`VertexBuffer.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/FLVER2/VertexBuffer.cs)
- [`Vertex.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/Vertex.cs)
- [`LayoutMember.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/LayoutMember.cs)
- [`Bone.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/Bone.cs)
- [`Dummy.cs`](https://github.com/JKAnderson/SoulsFormats/blob/9c0da6b0721372b34f36b4be503ec020dca1043a/SoulsFormats/Formats/FLVER/Dummy.cs)
- [`fmt_DarkSouls_flv.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DarkSouls_flv.py)
