---
id: continent-of-the-ninth-r3m-r3cm
name: "Continent of the Ninth models (R3M, R3CM)"
also_known_as: ["C9 model"]
kinds: ["3D model or scene"]
extensions: ["r3m", "r3cm"]
mime_types: []
platforms: ["Windows"]
developers: ["NHN Games"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "date"]
---

# Continent of the Ninth models (R3M, R3CM)

Models of the online game Continent of the Ninth (C9): R3M with several meshes and materials, R3CM with a single mesh.

## How to recognise it

An R3CM begins with `CD AB CD AB`. An R3M begins with 4 zero bytes, which is no real mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the models with a plug-in for each kind |
| c9-model-format | an add-on that brings both kinds into Blender 3.6 or later |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_C9_r3m.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_C9_r3m.py), [`fmt_C9_r3cm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_C9_r3cm.py)
- Add-on for Blender by Trolll67: [`import_r3m.py`](https://github.com/Trolll67/c9-model-format/blob/9cf31475e3dd8e51a800a880d5ba36f6e066e0c3/io_scene_c9/import_r3m.py), [`import_r3cm.py`](https://github.com/Trolll67/c9-model-format/blob/9cf31475e3dd8e51a800a880d5ba36f6e066e0c3/io_scene_c9/import_r3cm.py)

## Samples

- [Box.rar](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/2291_Box.rar), from a [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Continent%20of%20the%209%20%28C9%29_3378.md): a simple model of a box. It was not opened for this page.

## Original software

No copy of the game was found. The items of the Internet Archive were searched by title and maker. The former address of the game, c9.webzen.com, now shows a general page of Webzen.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Indices have 2 bytes, three for a triangle.

**R3M**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 |
| 4 | 4 | number of materials |
| 8 | 4 | not known |
| 12 | 24 | box, lowest and highest corner (3 floating-point numbers each) |
| 36 | 988 | not known |

At byte 1024 come the names of the textures, 256 bytes for each material. Then:

1. a number; the number of meshes; the number of all corner points; the number of all indices;
2. for each mesh: number of corner points, number of indices, first corner point, first index;
3. the positions of all corner points (3 floating-point numbers each), all normals (3), all texture coordinates (2), and 24 unknown bytes for each;
4. the indices, counted from the first corner point of the mesh; the add-on skips 1284 more bytes after them.

Mesh and material with the same number belong together.

**R3CM**

The mark, three numbers, 3 floating-point numbers and a number. The name of the texture stands at byte 1024. At byte 1280 follow the number of corner points, the number of indices, the corner points with 40 bytes each, and the indices. A corner point has position (3 floating-point numbers), texture coordinates (2), normal (3), four numbers of bones and four weights of 1 byte each, where 255 stands for 1. The bones themselves are not in the file.

For both kinds the add-on turns the sign of the second texture coordinate. It mirrors an R3M in x. Next to the texture named in the file it looks for two more, with `_sp` (gloss) and `_n` (normals) at the end of the name.

## Open questions and notes

- The Noesis plug-in reads the normals of an R3CM as whole numbers; the add-on reads floating-point numbers, which fits.
- Where the skeleton and the movements are stored was not found.

## Sources

- [`fmt_C9_r3m.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_C9_r3m.py)
- [`fmt_C9_r3cm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_C9_r3cm.py)
- [`import_r3m.py`](https://github.com/Trolll67/c9-model-format/blob/9cf31475e3dd8e51a800a880d5ba36f6e066e0c3/io_scene_c9/import_r3m.py)
- [`import_r3cm.py`](https://github.com/Trolll67/c9-model-format/blob/9cf31475e3dd8e51a800a880d5ba36f6e066e0c3/io_scene_c9/import_r3cm.py)
- Date: <https://mmos.com/review/continent-of-the-ninth-seal>
