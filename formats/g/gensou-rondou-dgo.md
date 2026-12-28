---
id: gensou-rondou-dgo
name: "Gensou Rondou model (DGO)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["dgo"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software", "date", "specification"]
---

# Gensou Rondou model (DGO)

Models of the Japanese game Gensou Rondou. Only a part of the file is understood.

## How to recognise it

The file begins with the letters `L3DO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | a plug-in reads the points of the first mesh; it isn't finished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_GensouRondou_dgo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_GensouRondou_dgo.py)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for "Gensou Rondou", 幻想輪舞 and 幻想ロンド.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Texts have their length in front.

1. `L3DO`, two numbers, a text about the texture.
2. 0, a count, a block of 416 bytes if the count is 6 and of 352 bytes if it is 5, a number.
3. The number of meshes. A mesh has its name, a text about the shader, a list of 4-byte numbers and a list of pairs of floating-point numbers, each with its count, and the number of its parts.

A part has a text, a number, a second text, a number, the number of triangles, the number of indices, the indices, a list with entries of 16 bytes, a number, the points and the normals (3 floating-point numbers each, both with their count), and 3 more floating-point numbers. In the 16-byte entries the first number is an index; what the other 12 bytes mean is not known.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_GensouRondou_dgo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_GensouRondou_dgo.py)
