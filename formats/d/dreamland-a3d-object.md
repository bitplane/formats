---
id: dreamland-a3d-object
name: "Dreamland object (A3D)"
also_known_as: ["A3d-Obj"]
kinds: ["3D model or scene"]
extensions: ["a3d"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples"]
---

# Dreamland object (A3D)

Mesh file of a game that Game Extractor lists as "Dreamland". It is a simple list of blocks with readable names.

Other formats with this ending: [Alternativa3D model (A3D)](../a/alternativa3d-a3d.md).

## How to recognise it

The file begins with a block whose name is `A3d-Obj`. Later blocks are named `--- Vert Data ---` and `--- Face Data ---`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_PAK_AGAMEENGINE_A3D_A3DOBJ.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_AGAMEENGINE_A3D_A3DOBJ.java)

## Samples

None recorded yet.

## Original software

- [Dreamland](https://archive.org/details/dreamland_202510) (Windows, Big Fish Games, 2011). It is probably the game: by its list it has an archive called `AGameEngine.pak`. It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Every block has a name of 32 bytes, a count (4 bytes) and the length of the data (4 bytes), then the data.

| Block | One entry |
|---|---|
| `--- Vert Data ---` | 32 bytes: position, normal (3 floating-point numbers each), texture coordinates (2 floating-point numbers) |
| `--- Face Data ---` | 6 bytes: three indices of 2 bytes, starting at 0 |

## Open questions and notes

- Which game it is exactly, who made it and when is not known. The archives of the game begin with the word `AGAMEENGINE`, according to the name of the reader.
- A web search and a search on GitHub for the game and the names of the blocks in December 2026 found only this reader.

## Sources

- [Viewer_PAK_AGAMEENGINE_A3D_A3DOBJ.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_AGAMEENGINE_A3D_A3DOBJ.java)
