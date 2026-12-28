---
id: beyond-good-and-evil-mdl
name: "Beyond Good & Evil mesh (MDL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Ubisoft Montpellier"]
first_released: "<=2003"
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

# Beyond Good & Evil mesh (MDL)

Meshes of the adventure game Beyond Good & Evil. The ending `.mdl` is given by the program that takes the game's archives apart; many other games use it for formats of their own.

## How to recognise it

There is no real mark. The first number (4 bytes, low byte first, with sign) is −1, 1,895,872,846 or 1.

## Versions and variants

The first number divides the files into two layouts: −1 and 1,895,872,846 stand for the simple one, 1 for the longer one.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_BIN_24_MDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_24_MDL.java) names the parts of both layouts in its comments

## Samples

None recorded yet.

## Original software

- [Beyond Good & Evil](https://archive.org/details/BeyondGoodEvilCanadaEnFrDeEsItNlRerelease), Ubisoft, new edition of 2008, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Coordinates are floating-point numbers of 4 bytes. Indices have 2 bytes and start at 0.

**Simple layout**

1. The first number and two bytes, 5 and 128.
2. Number of points, then 3 coordinates each.
3. A count, then 12 unknown bytes for each.
4. Number of parts. Each part has the number of its triangles (2 bytes), 6 unknown bytes, then 3 indices for each triangle.

**Longer layout**

1. The number 1.
2. Four counts of 4 bytes: points, unknown numbers, pairs of numbers (perhaps texture coordinates), parts. Then 4 zero bytes.
3. Flags of 4 bytes. Depending on them, blocks of unknown contents follow.
4. The points, 3 coordinates each; the unknown numbers, 4 bytes each; the pairs, 8 bytes each.
5. For each part 16 bytes: number of triangles, a number, 8 zero bytes.
6. For each part its triangles: 3 indices of points, 3 more indices whose purpose is not known, and some filling.

## Open questions and notes

- The program [JadeView](https://github.com/karozero/jadeview) for Windows shows the models of the PC version and saves them as GLB. Its reader is not among the published source, so it could not be compared.
- Where materials and textures are named is not known.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Beyond_Good_%26_Evil_(video_game)">
- [Viewer_BIN_24_MDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_24_MDL.java)
