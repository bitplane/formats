---
id: dead-rising-4-bct
name: "Dead Rising 4 BCT texture"
also_known_as: []
kinds: ["texture"]
extensions: ["bct"]
mime_types: []
platforms: ["Windows"]
developers: ["Capcom"]
first_released: "<=2016"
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

# Dead Rising 4 BCT texture

Textures of the game Dead Rising 4, with compressed pixels in several sizes.

## How to recognise it

There is no signature. Width and height are at offsets 4 and 6, and 32 at offset 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.tex` files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX_4_BCT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_4_BCT.java)

## Samples

None recorded yet.

## Original software

- [Dead Rising 4 at Steam](https://store.steampowered.com/app/543460/Dead_Rising_4/), for Windows, for sale

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | not known |
| 3 | 1 | kind of pixels |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | second mark for the kind of pixels |
| 9 | 23 | not known |
| 32 | 4 | place of the largest picture |
| 36 | 4 | length of the largest picture |

If the byte at 8 is 40, the pixels are BC7. Else the byte at 3 tells the kind: 96 for BC5, 224 for DXT1, 228 for DXT5. For other values the reader takes DXT5 if the length equals width × height, and DXT1 if it doesn't.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dead_Rising_4>
- [`Viewer_TEX_4_BCT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_4_BCT.java)
