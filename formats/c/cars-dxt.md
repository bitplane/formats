---
id: cars-dxt
name: "Cars DXT texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dxt"]
mime_types: []
platforms: ["Windows", "Xbox"]
developers: ["Rainbow Studios"]
first_released: "<=2006"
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

# Cars DXT texture

Textures of the racing game Cars, for Windows and the Xbox: DXT blocks, or 256 colours with a palette.

## How to recognise it

The first number is 2, the second 38, 54, 55 or 56.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.pak` and `.xbr` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PAK_27_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_27_DXT.java) and [`Viewer_XBR_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XBR_DXT.java) and [`Plugin_XBR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_XBR.java)

## Samples

None recorded yet.

## Original software

- [Cars Demo](https://archive.org/details/swizzle_demu_Cars) (Windows, 2006)
- [Cars](https://archive.org/details/THQ_Disney_Pixar_Cars_Game_Win2000_MacG4_2006_Eng) (Windows and Mac, two CDs, 2006)
- [Cars](https://archive.org/details/cars-original-xbox) (Xbox, 2006)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Size | Meaning |
|---|---|
| 4 | 2 |
| 4 | kind of pixels |
| 4 | number of colours; 0 without a palette |
| 4 each | the colours |
| 4 | number of sizes |
| 4, 4 | width and height of the largest picture |

Then come the pictures, each with its width, its height, the length of its pixels (4 bytes each) and the pixels. In the Xbox version the largest picture is the last.

| Kind | Windows | Xbox |
|---|---|---|
| 38 | not used by the reader | DXT1 |
| 54 | DXT1, or DXT3 when the length equals width × height | DXT5 |
| 55 | 8 bits with a palette | 8 bits with a palette, in Z order |
| 56 | not used by the reader | the same as 55 |

The colours of the palette are red, green, blue, opacity for Windows and blue, green, red, opacity for the Xbox.

## Open questions and notes

- The two parts of the reader for Windows and Xbox disagree about kind 54. They were written for different files, so both may be right. In the Windows part, the first picture is taken as the largest.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cars_(video_game)>
- [`Viewer_PAK_27_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_27_DXT.java)
- [`Viewer_XBR_DXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XBR_DXT.java)
- [`Plugin_XBR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_XBR.java)
