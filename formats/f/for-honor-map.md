---
id: for-honor-map
name: "For Honor MAP texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["map"]
mime_types: []
platforms: ["Windows"]
developers: ["Ubisoft Montreal"]
first_released: "<=2017"
date_basis: "sourced limit: the release of the game, 13 February 2017"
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

# For Honor MAP texture

Textures of the game For Honor by Ubisoft, as Game Extractor takes them out of the game's `.forge` archives. The pixels are packed in the blocks used by graphics cards.

## How to recognise it

No signature is known. The number at offset 16 is the kind of pixels (2, 4, 5, 6 or 8), and the length of the pixels is at offset 92.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_FORGEDAT_MAP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FORGEDAT_MAP.java): the whole layout

## Samples

None recorded yet.

## Original software

- [For Honor](https://store.steampowered.com/app/304390), Windows, at Steam, 2017
- [For Honor](https://www.ubisoft.com/en-gb/game/for-honor), the page of Ubisoft

It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT and BC blocks

## Technical specification

Numbers have the low byte first. The width isn't at an even offset.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | not known |
| 16 | 4 | kind of pixels |
| 20 | 31 | not known |
| 51 | 4 | width |
| 55 | 4 | height |
| 59 | 33 | not known |
| 92 | 4 | length of the pixels |
| 96 | | pixels, bottom row first |

| Kind | Pixels |
|---|---|
| 2 | DXT1 |
| 4 | DXT3 |
| 5 | DXT5 |
| 6 | BC5, two channels |
| 8 | 2 bytes: a shade of grey, then the opacity |

The stored picture can be smaller than the size in the header: the larger levels seem to be kept elsewhere. The reader halves the width and the height until the picture fits the length at offset 92. For DXT1, which needs only half a byte per pixel, it doubles both once again.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [For Honor at Steam](https://store.steampowered.com/app/304390)
- Date: no source
- [Game Extractor, `Viewer_FORGEDAT_MAP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FORGEDAT_MAP.java)
