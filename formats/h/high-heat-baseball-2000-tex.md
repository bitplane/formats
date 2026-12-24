---
id: high-heat-baseball-2000-tex
name: "High Heat Baseball 2000 TEX textures"
also_known_as: ["3TEX"]
kinds: ["texture"]
extensions: ["tex"]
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
needs: ["date", "developer", "samples", "original software", "specification"]
---

# High Heat Baseball 2000 TEX textures

Textures of the game High Heat Baseball 2000. A file holds several pictures with 256 colours, and the names give them the ending `.bmp`.

## How to recognise it

The file starts with `3TEX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX_3TEX_BMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_3TEX_BMP.java) and [`Plugin_TEX_3TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_3TEX.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first. After `3TEX` comes the number of pictures, then a name of 32 bytes for each of them. The pictures follow one after the other:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | 1 |
| 12 | width × height | the pixels, one byte each |
| | 1,024 | 256 colours: red, green, blue, opacity |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: no source
- [`Viewer_TEX_3TEX_BMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_3TEX_BMP.java)
- [`Plugin_TEX_3TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_3TEX.java)
