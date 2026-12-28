---
id: heroes-6-gobj
name: "Heroes VI model (GOBJ)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["gobj"]
mime_types: []
platforms: ["Windows"]
developers: ["Black Hole Entertainment"]
first_released: "<=2011"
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

# Heroes VI model (GOBJ)

Creatures, heroes and objects of the strategy game Might & Magic Heroes VI: meshes, bones, movements and materials in one file. Textures are DDS files.

## How to recognise it

The first 4 bytes are `CF 70 FE ED`. The letters `GOBJ` stand at byte 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with either of two plug-ins |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_homm6_gobj.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_homm6_gobj.py), which reads the whole model, and [`fmt_HoMM6_gobj.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_HoMM6_gobj.py), an earlier try that reads the first mesh

## Samples

None recorded yet.

## Original software

- [Might & Magic Heroes VI, Scandinavian disc](https://archive.org/details/might-magic-heroes-vi), Windows
- [Might & Magic: Heroes VI](https://store.steampowered.com/app/48220/) on Steam, dated 13 October 2011, with a demo

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. After the mark, a number and `GOBJ` the file is a tree of nested blocks with small numbers as tags. The plug-ins know only a few of them and step over the rest, partly by fixed distances. In the longer plug-in the parts of a model come in this order: a block that is skipped, the number of meshes, the meshes, the table of the bones, the movements, the bones, the materials.

A **mesh** has two names, the corner points, the indices and a list of drawing steps with the number of triangles and the material of each. Indices have 16 bits, three for a triangle.

A corner point has 64 bytes:

| Byte | Content |
|---|---|
| 0 | position, 16-bit floating-point numbers |
| 16 | texture coordinates, 16-bit numbers |
| 28 | weights of four bones, floating-point numbers |
| 44 | numbers of the bones, 4 bytes; 255 stands for none |

A **bone** has a position (3 floating-point numbers) and a rotation (4); the plug-in changes the sign of the last number of the rotation. The parents and the names are lists behind the bones.

**Movements** are stored in up to eight blocks for each bone. An entry has a time and three values, either as floating-point numbers or as 16-bit numbers that are divided by 32767.

The names of the textures tell their use: `_diff` colour, `_norm` normals, `_spec` shine, `_emis` light.

## Open questions and notes

- The second plug-in only shows that the movements can be read; what each of the eight blocks moves is not known.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Might_%26_Magic_Heroes_VI>
- [`fmt_homm6_gobj.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_homm6_gobj.py)
- [`fmt_HoMM6_gobj.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_HoMM6_gobj.py)
