---
id: the-suffering-model
name: "The Suffering model (SDU_MDL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["sdu_mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Surreal Software"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# The Suffering model (SDU_MDL)

Meshes of the horror game The Suffering, as Game Extractor takes them from the game's archives. The ending comes from this program. Only the shape is known; textures and materials were not found.

## How to recognise it

There is no mark. The file begins with the number of polygons, and the first of them mostly has 3 corners.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the shape without texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_SDU_SRSC_SDUMDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SDU_SRSC_SDUMDL.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

1. Number of polygons (4 bytes).
2. For each polygon: number of corners (4 bytes), the indices of 2 bytes each, starting at 0, and filling up to a multiple of 4 bytes.
3. The corner points, 16 bytes each: position (3 floating-point numbers) and 4 unknown bytes. Their number is not stored where the reader looks; it takes the highest index plus 1.

## Open questions and notes

- A comment in the reader speaks of three unknown numbers after the position, but its code steps over 4 bytes only.
- No second reader was looked for.

## Sources

- Date: <https://en.wikipedia.org/wiki/"The_Suffering_(video_game)">
- [Viewer_SDU_SRSC_SDUMDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SDU_SRSC_SDUMDL.java)
