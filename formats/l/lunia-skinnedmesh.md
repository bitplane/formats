---
id: lunia-skinnedmesh
name: "Lunia mesh (SKINNEDMESH)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["skinnedmesh"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: the year Wikipedia gives for the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Lunia mesh (SKINNEDMESH)

A mesh from the online game Lunia: Record of Lunia War. It holds one mesh with the weights for its bones; the bones themselves and the names of textures are not in the part that is known.

## How to recognise it

No identifying bytes are known. The file begins with the length of a name and the name in UTF-16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in, without bones and textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Lunia_skinnedmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Lunia_skinnedmesh.py)

## Samples

None recorded yet.

## Original software

- [Lunia Z](https://archive.org/details/lunia-z-thumb), Windows, installer of version 10132 by Valofe, February 2023, in Korean: a later edition of the game. That it still has the same files is not proven

It was not opened for this page.

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes, coordinates floating-point numbers of 4 bytes.

| Size | Meaning |
|---|---|
| 4 | number of characters of the name |
| 2 each | name in UTF-16 |
| 4 | number of corner points |
| 4 | number of indices |
| 24 | six numbers, not known |
| 2 each | indices, three for each triangle, counted from 0 |
| 4 | number of positions |
| 12 each | positions |
| 4 | number of normals |
| 12 each | normals |
| 4 | number of texture coordinates |
| 8 each | texture coordinates |
| 4 | number of weights |
| 20 each | weights; the plug-in skips them, their fields are not known |

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.
- What follows after the weights, if anything, is not known.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lunia>
- [`fmt_Lunia_skinnedmesh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Lunia_skinnedmesh.py)
