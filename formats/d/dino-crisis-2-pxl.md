---
id: dino-crisis-2-pxl
name: "Dino Crisis 2 PXL picture"
also_known_as: ["PXL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pxl"]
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

# Dino Crisis 2 PXL picture

Bare pictures of 320 × 240 pixels with 16 bits each, from the PC version of the game Dino Crisis 2.

## How to recognise it

There is no header. The file always has 153,600 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |
| [dino-crisis2-pc-recomp](https://github.com/andruxaster/dino-crisis2-pc-recomp) | its script `dc2dat.py` turns the picture into a PNG file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PXL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PXL.java): size and pixels
- [dino-crisis2-pc-recomp, `dc2dat.py`](https://github.com/andruxaster/dino-crisis2-pc-recomp/blob/ef8ec9ef45f89ebfff65f7e34979396c4247f555/tools/dc2dat.py): says the same. Most commits of this repository are marked as written with Claude

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Dino Crisis 2 DAT and DBS graphics](../d/dino-crisis-2-dat.md): the packed pictures of the same game
- [Raw bitmap](../r/raw-bitmap.md): other pictures without a header
- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md): uses the same order of colours

## Technical specification

The file has 240 rows of 320 pixels, top row first. Each pixel has 2 bytes, the low byte first: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14.

## Open questions and notes

- Both readers ignore the highest bit.

## Sources

- Date: no source
- [Game Extractor, `Viewer_PXL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PXL.java)
- [dino-crisis2-pc-recomp, `dc2dat.py`](https://github.com/andruxaster/dino-crisis2-pc-recomp/blob/ef8ec9ef45f89ebfff65f7e34979396c4247f555/tools/dc2dat.py)
