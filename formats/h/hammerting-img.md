---
id: hammerting-img
name: "Hammerting IMG texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["img"]
mime_types: []
platforms: ["Windows"]
developers: ["Warpzone Studios"]
first_released: "<=2021"
date_basis: "sourced limit: the release of the game, 16 November 2021; it was on sale unfinished from 27 October 2020"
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

# Hammerting IMG texture

Textures of the game Hammerting, kept in its `.wkz` archives. They hold plain pixels or the blocks used by graphics cards.

## How to recognise it

No signature is known. The first three numbers of 4 bytes are the kind of pixels, the width and the height, and the pixels start at offset 72.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_WKZ_WKZ10_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WKZ_WKZ10_IMG.java): the whole layout

## Samples

None recorded yet.

## Original software

- [Hammerting](https://store.steampowered.com/app/760650/Hammerting/), Windows, at Steam

It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT and BC blocks

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind of pixels |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 60 | not explained; among them the width and the height once more |
| 72 | | pixels |

| Kind | Pixels |
|---|---|
| 0 | 8 bits, shades of grey |
| 3 | 4 bytes: red, green, blue, opacity |
| 5 | 4 bytes: opacity, red, green, blue |
| 8 | DXT1 |
| 9 | DXT3 (a guess by the reader's author) |
| 10 | DXT5 |
| 11 | BC4 |
| 12 | BC5 |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [Hammerting at Steam](https://store.steampowered.com/app/760650/Hammerting/)
- Date: no source
- [Game Extractor, `Viewer_WKZ_WKZ10_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WKZ_WKZ10_IMG.java)
