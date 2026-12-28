---
id: armed-and-dangerous-txtr
name: "Armed and Dangerous TXTR texture"
also_known_as: ["TXTR"]
kinds: ["raster", "texture"]
extensions: ["txtr"]
mime_types: []
platforms: ["Windows"]
developers: ["Planet Moon Studios"]
first_released: "2003"
date_basis: "sourced: the game came out in December 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Armed and Dangerous TXTR texture

Textures of the PC game Armed and Dangerous.

## How to recognise it

There is no signature. In many files `DXT1` or `DXT2` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BIG_2_TXTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIG_2_TXTR.java): the header and four formats

## Samples

None recorded yet.

## Original software

- [Armed and Dangerous](https://archive.org/details/aad-1), Planet Moon Studios, 2003, Windows, images of the two discs
- [Armed and Dangerous](https://archive.org/details/Nova_ArmednDangerousUSA), Windows, American discs

## Related formats

None known.

## Technical specification

Numbers are stored with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of levels |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | pixel format |
| 12 | 4 | not known |
| 16 | 4 | length of the pixels |
| 20 | | pixels, bottom row first |

| Format | Pixels |
|---|---|
| `DXT1` | DXT1 |
| `DXT2` | the reader treats it as DXT3, which has the same blocks |
| 21 | 32 bits: red, green, blue, opacity |
| 23 | 16 bits: 5 of blue in the lowest bits, 6 of green, 5 of red |

## Open questions and notes

- 21 and 23 are the numbers that Direct3D 9 uses for A8R8G8B8 and R5G6B5. By that name, blue would come first in the 32-bit pixels, not red as in the reader.
- A search of public code found no other reader.

## Sources

- Date: [Wikipedia, "Armed and Dangerous"](https://en.wikipedia.org/wiki/Armed_and_Dangerous_%28video_game%29)
- [Game Extractor, `Viewer_BIG_2_TXTR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIG_2_TXTR.java)
