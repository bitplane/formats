---
id: alan-wake-tex
name: "Alan Wake TEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Remedy Entertainment"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Alan Wake TEX texture

Textures of the Windows version of the game Alan Wake: a short header and compressed blocks of pixels.

## How to recognise it

There is no signature. The first 4 bytes are 0, and the second number is 1, 5, 7 or 9.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_RMDP_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RMDP_TEX.java)

## Samples

None recorded yet.

## Original software

- [Alan Wake, GOG edition](https://archive.org/details/alan_wake_gog), Remedy, 2012, for Windows
- [Alan Wake, European discs](https://archive.org/details/Alan_Wake_Europe), for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first. The header has 32 bytes.

| Offset | Meaning |
|---|---|
| 0 | 0 |
| 4 | kind of pixels: 1 or 5 for DXT1, 7 or 9 for DXT5 |
| 8 | width |
| 12 | height |
| 16 | 1 |
| 20 | number of sizes of the picture |
| 24 | 0, 8 bytes |
| 32 | the pixels, largest picture first |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Alan_Wake>
- [`Viewer_RMDP_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RMDP_TEX.java)
