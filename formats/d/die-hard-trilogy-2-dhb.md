---
id: die-hard-trilogy-2-dhb
name: "Die Hard Trilogy 2 DHB picture"
also_known_as: ["DHB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dhb"]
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

# Die Hard Trilogy 2 DHB picture

Plain 16-bit pictures from the game Die Hard Trilogy 2, with a header of 20 bytes.

## How to recognise it

The first number is 1. A short name follows it. The length of the file is 20 plus two bytes for each pixel.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_DHB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DHB.java): the header and the pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): other simple pictures

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 1 |
| 4 | 8 | name, filled up with zeroes |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | | pixels: 2 bytes each, RGB565, top row first |

Numbers and pixels have the low byte first.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_DHB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DHB.java)
