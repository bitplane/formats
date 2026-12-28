---
id: ford-racing-3-dxt3
name: "Ford Racing 3 DXT3 texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dxt3"]
mime_types: []
platforms: ["Windows"]
developers: ["Razorworks"]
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
needs: ["date", "specification"]
---

# Ford Racing 3 DXT3 texture

Pictures of the game Ford Racing 3: a header of 128 bytes and DXT3 blocks.

## How to recognise it

There is no signature. The first number is 0 and the second 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.pcg` archives and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PCG_DXT3`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PCG_DXT3.java)

## Samples

- In `Ford Racing 3.zip` of the second item below: `GRAPHICS/BOOT/graphics.pcg` (180,880 bytes), `GRAPHICS/GAME/BKGNDS/graphics.pcg` (1,212,690 bytes) and others

## Original software

- [Ford Racing 3, demo](https://archive.org/details/ford-racing-3-demo), Windows, October 2004, 37 MB
- [Ford Racing 3](https://archive.org/details/ford-racing-3_202012), Windows, the files of the game
- [Ford Racing 3](https://archive.org/details/Ford_Racing_3_CSF), Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | 0 |
| 4 | 1, perhaps the number of sizes |
| 8 | width |
| 12 | height |
| 16 | 640 |
| 20 | 480 |
| 24 | three times 1 |
| 36 | 0 |
| 40 | length of the file |
| 44 | 0 up to offset 128 |
| 128 | the pixels, DXT3 |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ford_Racing_3>
- [`Viewer_PCG_DXT3`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PCG_DXT3.java)
