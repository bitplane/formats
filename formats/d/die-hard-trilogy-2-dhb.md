---
id: die-hard-trilogy-2-dhb
name: "Die Hard Trilogy 2 DHB picture"
also_known_as: ["DHB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dhb"]
mime_types: []
platforms: ["Windows"]
developers: ["n-Space"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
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

- Perhaps a changed copy: [Die Hard Trilogy 2](https://archive.org/details/die-hard-trilogy-2-pc-game-ri-p) (Windows, 2000). It is called a "rip", which often means that parts were left out.
- Changed copy: [Die Hard Trilogy 2: Viva Las Vegas](https://archive.org/details/1-5_20260513) (Windows, 2000), a Russian and English edition by 7th Wolf Multimedia

No unchanged copy was found. None of them was opened for this page.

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

- Date: <https://en.wikipedia.org/wiki/Die_Hard_Trilogy_2:_Viva_Las_Vegas>
- [Game Extractor, `Viewer_DHB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DHB.java)
