---
id: paris-chase-dc2
name: "DC2 texture (Paris Chase)"
also_known_as: ["DCT"]
kinds: ["raster", "texture"]
extensions: ["dct"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# DC2 texture (Paris Chase)

Textures of the game Paris Chase, in `.dct` files. The same kind of file, with the letters `DC2`, also holds models and cameras.

## How to recognise it

The file starts with `DC2`, and the number after it, 4 bytes, is 2 for a picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |
| [GameImager](https://github.com/wattostudios/GameImager) | an older picture viewer by the same author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DCT_DC2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DCT_DC2.java): the whole layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `DC2` |
| 3 | 4 | what the file holds: 0 model, 2 picture, 3 camera |
| 7 | 4 | not known, 1 |
| 11 | 4 | 0 |
| 15 | 4 | not known |
| 19 | 8 | width and height, in which order isn't known |
| 27 | 4 | not known, 1 |
| 31 | 1 | kind of pixels |
| 32 | 4 | not known |
| 36 | 4 | width |
| 40 | 4 | height |
| 44 | 4 | length of the file minus 52 |
| 48 | | pixels |

| Kind | Pixels |
|---|---|
| 0 | 4 bytes: red, green, blue, opacity |
| 5 | 3 bytes: red, green, blue |
| 8 | DXT1 |
| 9 | DXT5 |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_DCT_DC2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DCT_DC2.java)
