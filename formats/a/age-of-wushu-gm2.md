---
id: age-of-wushu-gm2
name: "Age of Wushu model (GM2)"
also_known_as: ["Age of Wulin model"]
kinds: ["3D model or scene"]
extensions: ["gm2"]
mime_types: []
platforms: ["Windows"]
developers: ["Snail"]
first_released: "<=2012"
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

# Age of Wushu model (GM2)

The second model format of the online game Age of Wushu (Age of Wulin), next to [XMOD](../a/age-of-wushu-xmod.md). A file has a list of materials, then all indices and all corner points of its meshes.

## How to recognise it

Not known. The plug-in skips the first 4 bytes without comparing them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_AgeOfWulin_gm2.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_AgeOfWulin_gm2.py)

## Samples

None recorded yet.

## Original software

- [Client of Age of Wushu](https://archive.org/details/data3_202309), for Windows; whether it is complete was not checked

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes. Texts end with a zero byte.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 8 | not known |
| 12 | 4 | number of names |
| 16 | 4 | number of materials |
| 20 | 4 | number of meshes |
| 24 | 12 | not known |
| 36 | 4 | number of triangles in all |
| 40 | 4 | not known |
| 44 | 24 | box, lowest and highest corner |
| 68 | 4 | radius |

After this come:

1. for each material its name, the name of the texture and the name of the mesh, with an empty text before it in some files;
2. a number, then 4 numbers for each mesh if there are as many meshes as materials, or else 3 for each material;
3. a record of 56 bytes for each mesh, not known;
4. a second record of 108 bytes for each mesh: 32 unknown bytes, number of triangles, a number, number of corner points, 64 unknown bytes;
5. the indices of all meshes, 2 bytes each, three for a triangle;
6. a number, and the length of all corner points in bytes;
7. the corner points of all meshes. The size of one is the length divided by the number of points: 36 or 44 bytes, with position and normal first and the texture coordinates in the last 8 bytes.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Age_of_Wushu>
- [`fmt_AgeOfWulin_gm2.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_AgeOfWulin_gm2.py)
