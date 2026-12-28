---
id: high-heat-baseball-2000-tex
name: "High Heat Baseball 2000 TEX textures"
also_known_as: ["3TEX"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Team .366"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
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

- On the disc of 1999 below, in `ART/Animations/UNIFORMS/Away`: `a-Anaheim.tex` (237,868 bytes), `a-AllStars-A.tex` and many more

## Original software

- [High Heat Baseball 2000, demo](https://archive.org/details/HighHeatBaseball2000Demo), Windows, 1999, published by 3DO
- [High Heat Baseball 2000](https://archive.org/details/High_Heat_Baseball_2000_3DO_1999), Windows, 1999, image of the disc
- [High Heat Baseball 2000](https://archive.org/details/psx_highh2k), PlayStation

None of them was opened for this page.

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

- Date, maker: [the demo at archive.org](https://archive.org/details/HighHeatBaseball2000Demo)
- [`Viewer_TEX_3TEX_BMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_3TEX_BMP.java)
- [`Plugin_TEX_3TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_3TEX.java)
