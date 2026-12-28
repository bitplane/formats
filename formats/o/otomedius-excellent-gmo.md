---
id: otomedius-excellent-gmo
name: "Otomedius Excellent model (GMO)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["gmo"]
mime_types: []
platforms: ["Xbox 360"]
developers: ["Konami"]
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

# Otomedius Excellent model (GMO)

Models of Konami's Xbox 360 game Otomedius Excellent. They have nothing in common with the GMO files of the PlayStation Portable.

## How to recognise it

The file begins with `GXXM0301`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the meshes with a plug-in, without materials |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_OtomediusExcellent_gmo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_OtomediusExcellent_gmo.py)

## Samples

None recorded yet.

## Original software

- [Otomedius Excellent](https://archive.org/details/otomedius-excellent) (Konami, 2011, Xbox 360): disc image
- [Otomedius Excellent, additions](https://archive.org/details/otomediusexcellentdlc) (Xbox 360): downloadable content

## Related formats

None known.

## Technical specification

The plug-in reads all numbers with the low byte first, although the processor of the Xbox 360 works the other way round. Numbers are 4 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | `GXXM0301`, rest of the field not known |
| 64 | 16 | not known |
| 80 | 4 | not known |
| 84 | 4 | number of frames |
| 88 | 4 | not known |
| 92 | 4 | number of meshes |
| 96 | 48 | twelve floating-point numbers |

Each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name |
| 64 | 4 | not known |
| 68 | 4, 4 | not known, with a sign |
|  | 100 | not known |
|  | 256 | four 4 × 4 floating-point matrices |

Each mesh:

| Size | Meaning |
|---|---|
| 4 | number of the mesh |
| 28 | not known |
| 4 | not known |
| 4 | number of materials |
| 8 | not known |
| 4 | not known |
| 4 | number of corner points |
| 4 | not known |
| 4 | number of indices |
| 48 | twelve floating-point numbers |
| 16 | not known |
| 64 each | materials, not explained |
| 64 | name |
| 32 | eight numbers, not known |
| 128 | two 4 × 4 matrices |
| 116 | not known |
| 4, 4 | two counts, not used |
| 52 | not known |
| 96 each | corner points: position at 0 and normal at 12, floating-point numbers; the other 72 bytes are not known |
| 2 each | indices, three for each triangle, counted from 0 |
| variable | not known |

After the indices comes data the plug-in cannot read. It goes on number by number until it meets a small one that could be the number of the next mesh.

## Open questions and notes

- The search for the next mesh is a makeshift, so files with several meshes may be read wrongly.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Otomedius_Excellent>
- [`fmt_OtomediusExcellent_gmo.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_OtomediusExcellent_gmo.py)
