---
id: aispace-dxg
name: "ai sp@ce model (DXG)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["dxg"]
mime_types: []
platforms: ["Windows"]
developers: ["Ai Space Production Committee"]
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

# ai sp@ce model (DXG)

Figures of the Japanese online world ai sp@ce, in which characters of several visual novels live together.

## How to recognise it

The file begins with `DXG` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_aispace_dxg.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_aispace_dxg.py)

## Samples

None recorded yet.

## Original software

- [ai sp@ce, beta client](https://archive.org/details/ai-space-16-09-08-beta), 2008, for Windows
- [ai sp@ce, last version](https://archive.org/details/ai-space), for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Texts have their length in front (4 bytes) and are in Shift JIS.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DXG` and a space |
| 4 | 4 | two numbers of 2 bytes |
| 8 | 12 | three numbers |

The name of the mesh follows, and after it:

| Size | Meaning |
|---|---|
| 16 | four numbers |
| 4 | size of the mesh |
| 8 | number of positions, normals, texture coordinates, and 0 (2 bytes each) |
| 8 | two numbers |
| 4 | number of corner points, number of triangles (2 bytes each) |
| 8 | two numbers |
| 4 | size of the next section |

Then come the lists:

1. corner points, 10 bytes each: the index of the position, of the normal and of the texture coordinates, and two more numbers, 2 bytes each;
2. triangles: 3 indices into the first list, 2 bytes each;
3. positions, 3 floating-point numbers each;
4. normals, 3 each;
5. texture coordinates, 2 each;
6. a number at the end.

The names of the textures are not in the file, as far as the plug-in shows. It takes the name of the model, puts `ET` in place of `EM`, and adds `0.dds`.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ai_sp@ce>
- [`fmt_aispace_dxg.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_aispace_dxg.py)
