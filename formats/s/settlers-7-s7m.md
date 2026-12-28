---
id: settlers-7-s7m
name: "The Settlers 7 model (S7M)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["s7m"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Blue Byte"]
first_released: "<=2010"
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

# The Settlers 7 model (S7M)

Models of the strategy game The Settlers 7: Paths to a Kingdom. After a short head come blocks with corner points, indices, names and parts.

## How to recognise it

Four bytes at the start are read as a mark, but the plug-in does not say or check what they are.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Settlers7_s7m.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Settlers7_s7m.py)

## Samples

None recorded yet.

## Original software

- [The Settlers 7: Gold Edition](https://archive.org/details/the-settlers-7-paths-to-a-kingdom-gold-edition), Windows, Europe, 2011: the disc
- [The Settlers 7](https://archive.org/details/settlers-7), Windows, 2010, the Russian edition

The models are inside packed files, so none can be named here.

## Related formats

None known.

## Technical specification

Low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4, 4 | not known |
|  | 4 | number of corner points |
|  | 4 | number of indices |
|  | 2, 2 | not known |
|  | 24 | six floating-point numbers, probably a box |

The blocks follow until the end of the file:

| Size | Meaning |
|---|---|
| 2 | kind |
| 2 | not known |
| 4 | size of the content |
| 4 | size of one entry |
| variable | content |
| 0 to 15 | filling, so that the content has a multiple of 16 bytes |

| Kind | Content |
|---|---|
| 1 | first part of the corner points; 24 bytes each: position as halves at 0, texture coordinates as two halves at 8 |
| 2, 3 | further data for each corner point, not used by the plug-in |
| 4 | indices of 2 bytes, three for each triangle, counted from 0 |
| 6 | names, each closed by a zero byte |
| 7 | parts of the mesh, 20 bytes each |

A "half" is a floating-point number of 2 bytes. Part of the mesh:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place of the name of the material in block 6 |
| 2 | 2 | place of the name of the colour texture |
| 4 | 2 | place of the name of the normal map |
| 6 | 2 | place of the name of a texture called "matte" by the plug-in |
| 8 | 2 | place of the name of a texture called "back" |
| 10 | 2 | not known |
| 12 | 4 | number of indices |
| 16 | 4 | first index |

## Open questions and notes

- The plug-in reads the blocks 1 to 3 with number of corner points × size of one entry, block 4 with number of indices × 2; the size in the block should give the same.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Settlers_7:_Paths_to_a_Kingdom>
- [`fmt_Settlers7_s7m.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Settlers7_s7m.py)
