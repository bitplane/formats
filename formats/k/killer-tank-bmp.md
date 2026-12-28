---
id: killer-tank-bmp
name: "Killer Tank BMP texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=1998"
date_basis: "sourced limit: the demo of the game, November 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Killer Tank BMP texture

Textures of the game Killer Tank, kept in its `.spr` archives. They have nothing in common with the [BMP](../b/bmp.md) format of Windows but the ending.

## How to recognise it

The file doesn't start with `BM`. It starts with the width and the height, 2 bytes each, and the pixels start at offset 36.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_SPR_2_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_2_BMP.java): the whole layout

## Samples

- In the demo below: `data/2d/EXP.SPR` (99,554 bytes), `data/2d/hud.spr` and others

## Original software

- [Killer Tank](https://archive.org/details/killer-tank), Windows, 2000, by 1C, image of the disc
- Changed copy: [Killer Tank, demo 1.0](https://archive.org/details/killer-tank-demo-v.-1.0), Windows, November 1998, by Electrotech Software and 1C. Files of dgVoodoo2, which make it run on newer systems, were added; no unchanged copy of the demo was found

Neither was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 4 | kind of pixels |
| 8 | 28 | not known |
| 36 | width × height × 2 | pixels |

| Kind | Bits 15 to 0 of a pixel |
|---|---|
| 0 | 5 red, 6 green, 5 blue |
| 1 | 1 opacity, 5 red, 5 green, 5 blue |
| 2 | 4 opacity, 4 red, 4 green, 4 blue |
| other | the first byte is a shade of grey, the second the opacity |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [the demo at archive.org](https://archive.org/details/killer-tank-demo-v.-1.0)
- [Game Extractor, `Viewer_SPR_2_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_2_BMP.java)
