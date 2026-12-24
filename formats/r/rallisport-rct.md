---
id: rallisport-rct
name: "RalliSport Challenge RCT texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["rct"]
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

# RalliSport Challenge RCT texture

Textures of the game RalliSport Challenge, kept in its `.rfa` archives.

## How to recognise it

No signature. The width and the height are at offsets 4 and 8, and the kind of pixels at 28.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_RFA_REFRACTOR2_RCT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RFA_REFRACTOR2_RCT.java): the whole layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): explains the DXT blocks

## Technical specification

Numbers have the low byte first, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | not known |
| 4 | width |
| 8 | height |
| 12 | 0 |
| 16 | number of levels |
| 20 | length of all levels |
| 24 | 0 = pixels of kind 2 are swizzled |
| 28 | kind of pixels |
| 32 | pixels |

| Kind | Pixels |
|---|---|
| 2 | 4 bytes: blue, green, red, opacity. Rows are filled up to a multiple of 16 pixels |
| 12 | DXT1 |
| 14 | DXT3 |
| 16 | DXT5 |

Swizzled pixels follow each other in small squares and not in rows.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_RFA_REFRACTOR2_RCT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RFA_REFRACTOR2_RCT.java)
