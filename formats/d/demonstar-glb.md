---
id: demonstar-glb
name: "DemonStar GLB picture"
also_known_as: ["GLB2.0"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["glb"]
mime_types: []
platforms: ["Windows"]
developers: ["Mountain King Studios"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# DemonStar GLB picture

Pictures with 256 colours from the shooting game DemonStar. Its `.glb` archives hold them together with the palette. Sprites are stored as pieces of rows, so the empty parts take no room.

## How to recognise it

An archive starts with `GLB2.0` and two zeroes. A picture has no signature: it starts with width and height, and a third number that is 0 or 1. This has nothing to do with the 3D format GLB.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the pictures |
| [DemonStar-Glb-Extractor](https://github.com/Initial-Dot/DemonStar-Glb-Extractor) | takes pictures, sounds and music out of the archives |
| [extract-glb](https://github.com/vs49688/extract-glb) | takes the files out of the archives, without decoding the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_GLB_GLB2_GLBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GLB_GLB2_GLBTEX.java) and [`Plugin_GLB_GLB2`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GLB_GLB2.java)
- DemonStar-Glb-Extractor: [`extractor.py`](https://github.com/Initial-Dot/DemonStar-Glb-Extractor/blob/fd58a9f767d97c72cef0f5bc959a14f083b621aa/extractor.py)
- extract-glb: [`main.c`](https://github.com/vs49688/extract-glb/blob/3e74b9bba7a5119c7400e0c74cda223687346f2f/main.c)

## Samples

The ZIP file of [version 1.1](https://archive.org/details/DS-Retail-11version) has `DS/GAME.GLB` and `DS/GAME2.GLB` of December 1997, by its list. It was not opened for this page.

## Original software

- [DemonStar 1.1](https://archive.org/details/DS-Retail-11version) (Windows, the full game, 1997)
- [DemonStar 4.04](https://archive.org/details/demonstar-registered) with Secret Missions 1 and 2 (1998), full and shareware
- [DemonStar](https://archive.org/details/DemonStar) (shareware, 1998)
- [DemonStar](https://store.steampowered.com/app/2577180) at Steam (2023)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**Archive.** A header of 16 bytes: `GLB2.0` and two zeroes, the number of entries, and a number that is 0. Each entry has 28 bytes: place, length and a name of 20 bytes. Entries with the length 0 have names like `START...:` and `END...:` and mark groups.

**Picture.** Width, height and kind.

Kind 1 is plain: one byte per pixel, the top row first.

Kind 0 is a sprite. First comes the place of the data of each row, counted from the start of the picture, or 0 for an empty row. Then come the pieces:

| Size | Meaning |
|---|---|
| 4 | place of the piece in its row |
| 4 | number of the row |
| 4 | number of pixels; −1 at the end |
| | the pixels, one byte each |

Pixels without a piece are clear.

**Palette.** The entry with the name `palette` has 256 colours of red, green and blue. The values go from 0 to 63.

## Open questions and notes

- Game Extractor fills the empty parts of a sprite with colour 0. DemonStar-Glb-Extractor leaves them clear.
- DemonStar-Glb-Extractor widens a colour to 8 bits by moving it up by 2 bits and adding its highest 2 bits at the bottom. Game Extractor only doubles the values, because the game looked dark to its author.

## Sources

- Date: <https://en.wikipedia.org/wiki/DemonStar>
- [`Viewer_GLB_GLB2_GLBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GLB_GLB2_GLBTEX.java)
- [`Plugin_GLB_GLB2`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GLB_GLB2.java)
- [`extractor.py`](https://github.com/Initial-Dot/DemonStar-Glb-Extractor/blob/fd58a9f767d97c72cef0f5bc959a14f083b621aa/extractor.py)
- [`main.c`](https://github.com/vs49688/extract-glb/blob/3e74b9bba7a5119c7400e0c74cda223687346f2f/main.c)
- Maker: <https://en.wikipedia.org/wiki/DemonStar>
