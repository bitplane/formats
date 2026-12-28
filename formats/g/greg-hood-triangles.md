---
id: greg-hood-triangles
name: "Greg Hood triangle file (TRIA and TRIB)"
also_known_as: ["TRIA", "TRIB"]
kinds: ["3D model or scene"]
extensions: ["tria", "trib"]
mime_types: []
platforms: []
developers: ["Greg Hood"]
first_released: "<=1999"
date_basis: "sourced limit: the reader and writer in IVCON are dated June 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Greg Hood triangle file (TRIA and TRIB)

A private exchange format for triangles, in a text form (`.tria`) and a binary form (`.trib`). John Burkardt's converter IVCON supports both; its source says that the format was made at the request of Greg Hood.

## How to recognise it

There is no signature. A `.tria` file starts with a line with one whole number, and every line after it holds six numbers. The length of a `.trib` file is 4 + 72 times the count in its first four bytes.

## Versions and variants

| Extension | Form |
|---|---|
| `.tria` | text |
| `.trib` | binary |

## What opens it

| Program | What it does |
|---|---|
| IVCON | reads and writes both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- John Burkardt: [the reader and the writer of both forms in IVCON](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp) (free, open source)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "IVCON". The format was made for Greg Hood's own use, and no program of his is known.

## Related formats

- [STL (stereolithography)](../s/stl-stereolithography.md): another list of single triangles

## Technical specification

Every corner of every triangle is written out in full. There are no shared corners, colours or names.

In both forms a corner is six numbers: x, y and z of the point, then x, y and z of the normal at this point.

**Text form.** The first line has the number of triangles. Three lines follow for each triangle, one per corner.

**Binary form.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of triangles, whole number with sign |
| 4 | 72 for each triangle | three corners; each corner is six 32-bit floats: point, then normal |

The byte order isn't fixed. IVCON reads and writes the order of the computer it runs on, and has a switch that turns the bytes round.

## Open questions and notes

- IVCON is one program with one author. A second reader wasn't found; only its own source was compared.
- When it writes, IVCON cuts faces with more than three corners into triangles.
- What Greg Hood used the files for is not known.

## Sources

- [the reader and the writer of both forms in IVCON](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp)
