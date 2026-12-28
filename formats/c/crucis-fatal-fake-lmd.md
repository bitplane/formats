---
id: crucis-fatal-fake-lmd
name: "Fatal Fake family model (LMD, LMD2, CDT)"
also_known_as: ["Crucis Fatal Fake model", "Fatal Action Zero model"]
kinds: ["3D model or scene"]
extensions: ["lmd", "lmd2", "cdt"]
mime_types: []
platforms: ["Windows"]
developers: ["Light's"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the game"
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

# Fatal Fake family model (LMD, LMD2, CDT)

Models of the action game Crucis Fatal Fake and of related games. Meshes, materials, textures and bones stand in one file.

## How to recognise it

An LMD2 file begins with the number 0x17 (`17 00 00 00`). For LMD and CDT no mark is known; the plug-ins check nothing.

## Versions and variants

| Ending | Game | Content |
|---|---|---|
| `.lmd` | Crucis Fatal Fake | figures with bones |
| `.lmd2` | called "Fatal Action Zero" in the plug-in | figures, with a second kind of corner points |
| `.cdt` | called "Fatal Fake" in the plug-in | the same building blocks in another order |

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the models with three plug-ins, one for each ending |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis, LMD: [`fmt_crucisFatalFake_lmd.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_crucisFatalFake_lmd.py)
- Plug-in for Noesis, LMD2: [`fmt_FatalActionZero_lmd2.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_FatalActionZero_lmd2.py)
- Plug-in for Noesis, CDT: [`fmt_FatalFake_cdt.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_FatalFake_cdt.py)

## Samples

None recorded yet.

## Original software

- [Trial 3](http://www.lights-maguro.com/product/crucis/trial.html) of Crucis Fatal+Fake at the maker's site, in Japanese (Windows, 13 October 2008)
- [Crucis Fatal+Fake](https://archive.org/details/crucisfatalfake) (2008) and [another copy](https://archive.org/details/crucis-fatal-fake-japan)
- [Fatal/Fake 1.13](https://archive.org/details/fatal.-fake.ver-1.13), the earlier game

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Texts have their length in front, 2 bytes. Indices have 2 bytes, three for a triangle, and count from 0.

### LMD

1. A number, a text, a number, the number of meshes.
2. The meshes. Each has a number, its name, a matrix of 16 floating-point numbers, a number, the number of corner points, one byte, the corner points, two numbers, the number of indices, the indices (2 bytes each, three for a triangle), the number and the name of the material, and a block that is not understood.
3. Two numbers, a text, the number of materials, the materials; then a number, a text, and a second list of materials.
4. The number of textures. Each has a name, a length and a whole DDS file.
5. A byte, a number, a text, the number of bones. Each has a count with 3 floating-point numbers for each, two numbers, the name, a matrix and a number.

A corner point has 48 bytes: the position first, the normal at byte 28, the texture coordinates at byte 40. The 16 bytes between are not read. A material has 17 floating-point numbers, its name, 5 numbers, the number of its textures and their names.

The plug-in mirrors the first axis.

### LMD2

1. The number 0x17, a text, two numbers, the number of meshes.
2. The meshes. Each has a number, its name, a matrix of 16 floating-point numbers, the kind of its corner points, their number, one byte, the corner points, a zero, and the number of groups of triangles. A group has the number of indices, the indices, a number and the name of the material. After the groups come a count with one number for each, a number and a byte.
3. Two numbers, a text, the number of materials. A material has 17 floating-point numbers, its name, a number, the number of its textures, and for each texture a name and a number.
4. The number of textures. Each has a name, a length and a whole DDS file. What follows is not read.

A corner point of kind 3 has 48 bytes; only its position at 0 is used. One of kind 9 has 72 bytes: position at 0, texture coordinates at 40, normal at 52. Whether the 16 numbers of the matrix are stored in rows or columns is not said.

### CDT

1. Two floating-point numbers, a text, the number of meshes, a floating-point number.
2. The meshes. Each has its name, a number, the number of corner points, one byte, the corner points, a number, and the number of groups of triangles; a group is built as in LMD2. Then comes a block of changing length that is only skipped.
3. The number of textures, each with name, length and picture file.
4. The number of materials. A material has 16 floating-point numbers, a number, its name, 5 numbers, the number of its textures and their names.
5. A number and the number of bones. A bone has its name, the name of a frame, 35 floating-point numbers and two numbers.

The corner points are those of LMD: 48 bytes with the normal at 28 and the texture coordinates at 40.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.
- How the three endings are divided among them rests on the names in the plug-ins.

## Sources

- [`fmt_crucisFatalFake_lmd.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_crucisFatalFake_lmd.py)
- [`fmt_FatalActionZero_lmd2.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_FatalActionZero_lmd2.py)
- [`fmt_FatalFake_cdt.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_FatalFake_cdt.py)
- Date: [Crucis Fatal+Fake](https://archive.org/details/crucisfatalfake)
- [Site of Light's](http://www.lights-maguro.com/index.html)
