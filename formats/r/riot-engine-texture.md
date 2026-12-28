---
id: riot-engine-texture
name: "Riot Engine texture (The Suffering)"
also_known_as: ["SRSC", "TDU", "SDU"]
kinds: ["texture"]
extensions: ["tdu", "sdu"]
mime_types: []
platforms: ["Windows"]
developers: ["Surreal Software"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Riot Engine texture (The Suffering)

Textures of the game The Suffering by Surreal Software, whose tools for games are called the Riot Engine. They are entries of the game's archives.

## How to recognise it

The archive starts with `SRSC` and the bytes 1, 1. Its entries of kind 64 are textures. A texture alone has no signature; the number at 20 is −1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures with DXT blocks |
| [the-suffering-engine](https://github.com/jiyuu-jin/the-suffering-engine) | a new engine for the game in a web browser; all its commits are marked as made with an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_SDU_SRSC_SDUTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SDU_SRSC_SDUTEX.java) and [`Plugin_SDU_SRSC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SDU_SRSC.java)
- the-suffering-engine: [`texture.ts`](https://github.com/jiyuu-jin/the-suffering-engine/blob/a58ce701d1a8acf9b4c93addf93d3c3d39beb7a6/src/formats/texture.ts)

## Samples

None recorded yet.

## Original software

- [The Suffering](https://archive.org/details/the-suffering) (Surreal Software, 2004)
- [The Suffering, Spanish version](https://archive.org/details/Videogame_hjtr4t) (2004, Windows)
- [The Suffering: Ties That Bind, demo](https://archive.org/details/Suffering2) (Surreal Software, 2005, Windows): the next game

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Archive:** `SRSC`, 1, 1 (one byte each), the place of the list of files (4 bytes) and their number (2 bytes). The list starts with 14 unknown bytes. Then come 14 bytes for each file: the kind (2), two numbers (2 each), the place (4) and the length (4).

**Texture,** 4 bytes each:

| Offset | Meaning |
|---|---|
| 0 | width |
| 4 | height |
| 8 | length of a row in bytes, with DXT the average for one row of pixels |
| 12 | bits per pixel, 4 or 8 |
| 16 | opacity: 0 none, 1 yes or no, 4 smooth, 8 a single channel of 8 bits |
| 20 | −1 |
| 24 | flags |
| 28 | a floating-point number, not known |
| 32 | kind of pixels |
| 36 | 2, not known |
| 40 | 1, not known |
| 44 | 0 |
| 48 | the pixels |

| Kind | Pixels |
|---|---|
| 0 | 8 bits with a palette: 1, the number of colours, 0, 0 (4 bytes each), the colours (red, green, blue, opacity), the numbers of the colours |
| 2 | DXT1 |
| 3 | DXT5; or one channel of 8 bits if the opacity is 8 |

The bottom row comes first. There is only one size.

## Open questions and notes

- Game Extractor takes 4 bits per pixel for DXT1 and 8 bits for DXT5, and doesn't look at the kind. So it shows pictures with a palette wrongly.
- The meaning of the numbers at 8, 16, 28 and 32 rests on the-suffering-engine alone.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Suffering_%28video_game%29>
- [`Viewer_SDU_SRSC_SDUTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SDU_SRSC_SDUTEX.java)
- [`Plugin_SDU_SRSC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SDU_SRSC.java)
- [`texture.ts`](https://github.com/jiyuu-jin/the-suffering-engine/blob/a58ce701d1a8acf9b4c93addf93d3c3d39beb7a6/src/formats/texture.ts)
