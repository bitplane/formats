---
id: illusion-xx
name: "Illusion model (XX)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["xx"]
mime_types: []
platforms: ["Windows"]
developers: ["Illusion"]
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
needs: ["samples", "date"]
---

# Illusion model (XX)

Models of the Japanese game maker Illusion: a tree of frames with meshes, their bones, the materials and the textures as whole picture files. The files are usually packed in archives with the ending `pp`.

## How to recognise it

There is no mark. The first 4 bytes are a small number from 1 to 8 (the version of the format), or a floating-point number between about 1.1 and 1.4 in the oldest files.

## Versions and variants

SB3Utility counts the oldest form as -1 and the others by their number, up to 8. Later versions add bytes with unknown meaning to nearly every record.

## What opens it

| Program | What it does |
|---|---|
| SB3Utility | shows, converts and changes the models |
| Noesis | reads and writes models with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- SB3Utility: [`xxParser.cs`](https://github.com/enimaroah/SB3Utility/blob/f8878b02c264ab40183805f92bb73a982ec6b970/Plugins/SB3UtilityPP/xxParser.cs) and a table of the differences between the versions, [`xxFormatDiff.txt`](https://github.com/enimaroah/SB3Utility/blob/f8878b02c264ab40183805f92bb73a982ec6b970/Plugins/SB3UtilityPP/xxFormatDiff.txt)
- Plug-in for Noesis: [`fmt_illusion_xx.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_illusion_xx.py)

## Samples

None recorded yet.

## Original software

- [Real Play, first edition](https://archive.org/details/18-140307-illusion-real-play-disk-1-mdfmdsrr-3), Illusion, 14 March 2014, for Windows; a game for adults, image of the disc. The item also holds a patch made by fans

SB3Utility names this game. It was not opened for this page.

## Related formats

- [Illusion EMA picture](../i/illusion-ema.md) is a texture format of the same maker

## Technical specification

Numbers have the low byte first. A name has its length in front (4 bytes); all its bytes, with the zero at the end, are inverted (XOR 0xFF).

The file has a header of 26 bytes (21 in the oldest form), the tree of frames, 4 bytes, the materials, the textures and from version 2 on 10 bytes at the end.

**Frame**

1. the name;
2. number of child frames;
3. a matrix of 16 floating-point numbers;
4. 16 unknown bytes, 32 from version 7;
5. number of meshes;
6. the box, two corners of 3 floating-point numbers;
7. 16 unknown bytes, 64 from version 7;
8. from version 6 a second name;
9. if there are meshes: a byte with the number of extra pairs of floating-point numbers for each corner point, the meshes, then the number and a list of points without doubles, and the bones;
10. the child frames, built the same way.

**Mesh:** 16 unknown bytes (64 from version 7), number of the material, number of indices, the indices (16 bits each, three for a triangle), number of corner points, the corner points, and further blocks that depend on the version.

| Part of a corner point | Size |
|---|---|
| index | 4 bytes, from version 4 on 2 bytes |
| position | 3 floating-point numbers |
| weights of the bones | 3 floating-point numbers |
| bones | 4 bytes |
| normal | 3 floating-point numbers |
| texture coordinates | 2 floating-point numbers |
| unknown | 20 bytes, from version 4 on |

**Bone:** name of its frame, a number, a matrix.

**Material:** name; diffuse, ambient, specular and emitted colour (4 floating-point numbers each); strength of the shine; four textures, each a name and 16 unknown bytes; then 88 bytes, or 4 in the oldest form.

**Texture:** name, 4 unknown bytes, width, height, depth, number of sizes, Direct3D number of the pixel format, kind of texture, kind of picture file, a byte with a check sum, the length and the picture file. In a BMP picture the first two bytes, `BM`, are replaced by zeros.

## Open questions and notes

- Four bones, but only three weights are stored; the readers opened here don't say how the fourth is found.
- The two readers were compared in the frames, the meshes and the materials; both have the same order.

## Sources

- [`xxParser.cs`](https://github.com/enimaroah/SB3Utility/blob/f8878b02c264ab40183805f92bb73a982ec6b970/Plugins/SB3UtilityPP/xxParser.cs)
- [`xxFormatDiff.txt`](https://github.com/enimaroah/SB3Utility/blob/f8878b02c264ab40183805f92bb73a982ec6b970/Plugins/SB3UtilityPP/xxFormatDiff.txt)
- [`fmt_illusion_xx.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_illusion_xx.py)
