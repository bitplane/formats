---
id: astebreed-mdl
name: "Astebreed model (MDL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Edelweiss"]
first_released: "<=2012"
date_basis: "sourced limit: the [first trial of the game](https://archive.org/details/astebreed-version-trial-c82), August 2012"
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

# Astebreed model (MDL)

Models of the shooting game Astebreed, written as text with braces.

## How to recognise it

The file is text. The words `TextureList`, `MaterialList`, `SkeltonList` (spelled this way) and `MeshList` open its parts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | a plug-in for it exists but is not finished and shows nothing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Astebreed_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Astebreed_mdl.py)

## Samples

None recorded yet.

## Original software

- [Astebreed, trial C82](https://archive.org/details/astebreed-version-trial-c82), Edelweiss, August 2012, for Windows
- [Astebreed, trial C83](https://archive.org/details/astebreed-ver.trial-c83), December 2012
- [Astebreed, trial C84](https://archive.org/details/astebreed-ver.trial-c84), August 2013
- [Astebreed](https://archive.org/details/Nova_Astebreed_JPN), the full game, the Japanese disc

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Each list has its name, the number of its entries and a block in braces. In `MeshList` every mesh begins with `Mesh` and its name, followed by a block with these lists:

| Word | Contents |
|---|---|
| `PolygonList` | the faces. Each one is `Polygon` with the number of its corners and a block of two lines: the indices of the points, and the indices of the texture coordinates |
| `VertexList` | points, one on a line |
| `WeightList` | weights of the bones, one entry on a line |
| `NormalList` | normals |
| `UVList` | texture coordinates |
| `MaterialIndexList` | the material of each face |

## Open questions and notes

- The plug-in was given up half way: it finds the lists but steps over the numbers in them. How these are written is not known.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Astebreed>
- [`fmt_Astebreed_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Astebreed_mdl.py)
