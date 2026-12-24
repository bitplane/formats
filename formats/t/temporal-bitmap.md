---
id: temporal-bitmap
name: "Temporal bitmap (.bmp)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Oren Bartal"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Temporal bitmap (.bmp)

Pictures of the free platform game Temporal (2008) by Oren Bartal, stored in the game's data file. The names end in `.bmp`, but a file has only a header of 6 bytes and no `BM` signature, so programs for [Windows bitmaps](../b/bmp.md) can't open it.

## How to recognise it

There is no signature. The first two bytes are 0 and 24 in the files the reader knows, and the length is width × height × 3 + 6.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's data file and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DAT_SLHALL_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_SLHALL_BMP.java): the header and the pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 24, probably the bits per pixel |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | width × height × 3 | pixels: red, green, blue |

The top row comes first, and rows aren't filled up. Nothing is packed.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- <https://en.wikipedia.org/wiki/Temporal_%28video_game%29>
- [Game Extractor, `Viewer_DAT_SLHALL_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_SLHALL_BMP.java)
