---
id: tarzan-egf
name: "Disney's Tarzan EGF picture"
also_known_as: ["EGF"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["egf"]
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
needs: ["date", "samples", "documentation", "original software", "reverse engineering"]
---

# Disney's Tarzan EGF picture

Large pictures from the game Disney's Tarzan. They are cut into tiles of 256 × 256 pixels with 16 bits each.

## How to recognise it

The file starts with `EGF` and a byte with the value 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows pictures whose tiles aren't packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_FS_2_EGF_EGF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FS_2_EGF_EGF.java): the header and the plain tiles

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `EGF` and the byte 2 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 64 | length of each tile, 4 bytes each |
| 72 | | the tiles |

Width and height are rounded up to a multiple of 256 to get the number of tiles. The tiles go from left to right, then from top to bottom.

A tile with the length 131,072 is plain: 256 rows of 256 pixels with 2 bytes each, RGB555, the low byte first. A tile with another length is packed. The packing isn't known; the reader gives up.

## Open questions and notes

- The list has room for 16 lengths. The reader always starts with the tiles at offset 72, whatever the number of tiles is.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_FS_2_EGF_EGF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FS_2_EGF_EGF.java)
