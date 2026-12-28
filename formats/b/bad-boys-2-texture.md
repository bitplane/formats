---
id: bad-boys-2-texture
name: "Bad Boys 2 texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["0", "1", "2", "3", "4", "5"]
mime_types: []
platforms: ["Windows"]
developers: ["Blitz Games"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the Russian edition of the game"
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

# Bad Boys 2 texture

Textures with 32 bits per pixel from the PC game Bad Boys 2. The names look like `picture.bmp.0`; the last number runs from 0 to 5.

## How to recognise it

There is no signature. Look for `.bmp.` in the file name. The files are not BMP files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows single files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PC_2_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PC_2_BMP.java): the header and the pixels

## Samples

None recorded yet.

## Original software

- [Bad Boys II](https://archive.org/details/2-1_20260116), Blitz Games and Empire Interactive, 2004, Windows, Russian disc

## Related formats

- [BMP](../b/bmp.md): the format the name suggests

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width, low byte first |
| 4 | 4 | height, low byte first |
| 8 | 24 | not known; a 1 and bytes of 255 are among them |
| 32 | | pixels: blue, green, red, opacity; top row first |

## Open questions and notes

- Whether the numbers in the names stand for parts of one large picture or for smaller copies isn't said.
- A search of public code found no other reader.

## Sources

- Date: [Bad Boys II](https://archive.org/details/2-1_20260116)
- [Game Extractor, `Viewer_PC_2_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PC_2_BMP.java)
- Developer: [Bad Boys II](https://archive.org/details/2-1_20260116) on archive.org
