---
id: terminal-reality-raw
name: "Terminal Reality RAW texture"
also_known_as: ["POD RAW", "POD2 RAW", "4x4 Evolution RAW", "Monster Truck Madness RAW"]
kinds: ["raster", "texture", "game graphics, sprite or bitmap font"]
extensions: ["raw", "act", "opa"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Terminal Reality"]
first_released: "<=1995"
date_basis: "sourced limit: the dates of the files in the shareware version of the oldest of these games"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Terminal Reality RAW texture

Bare 8-bit pictures from the `POD` archives of Terminal Reality's games: Terminal Velocity, Fury3, Hellbender, Monster Truck Madness 1 and 2, CART Precision Racing, 4x4 Evolution and Nocturne. The palette is a separate `.act` file. 4x4 Evolution can add a third file, `.opa`, with the opacity.

## How to recognise it

Nothing marks these files. Look for a file with the same name and the ending `.act` next to it, and for a length that is the square of a power of two. Not every `.raw` file in these archives is a picture: the heights of the landscape have the same ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenPhotex](https://github.com/juanputrerasm/OpenPhotex) | library that reads and writes `.raw`, `.act` and `.opa`; its repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`) |
| [JSPod](https://github.com/juanputrerasm/JSPod) | shows the pictures inside the archives |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture with the palette beside it; guesses the size from the file length |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenPhotex, `RAW_ACT.md`](https://github.com/juanputrerasm/OpenPhotex/blob/4937e2056852ec42d8038458b6033584c4bfca97/docs/RAW_ACT.md): the three files, the sizes and how each game picks its palette
- [Game Extractor, `Viewer_POD_POD2_RAW.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_POD2_RAW.java): the sizes that aren't square, and the palette

## Samples

- [Monster Truck Madness 2, Beta 2](https://archive.org/details/mtm-2-beta-2): `POD` archives lie open on the disc, such as `TRUCK2.POD` (3,487,326 bytes) and `MAIN.POD` (5,217,409). The files of this format are inside such archives; these were not opened

## Original software

- [Terminal Velocity 1.2](https://archive.org/details/TerminalVelocity), 1995, DOS, shareware
- [Terminal Velocity 1.2](https://archive.org/details/terminal-velocity-1.2_202204), July 1995, DOS, CD
- [Fury3](https://archive.org/details/microsoft-fury-3), August 1995, Windows 95, disc image
- [CART Precision Racing, demo](https://archive.org/details/CARTPrecisionRacing_1020), 1997, Windows
- [Hellbender, trial version](https://archive.org/details/HellTrial), 1996, Windows 95
- [Monster Truck Madness 2, Beta 2](https://archive.org/details/mtm-2-beta-2), 13 February 1998, Windows, disc image
- [Monster Truck Madness 2](https://archive.org/details/monster-truck-madness-2-pc), 1998, Windows, disc image

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): other pictures without a header

## Technical specification

**`.raw`** has one byte per pixel and nothing else, with the top row first. The size isn't stored. Textures are square with a power of two as side: 32 to 1,024 in the older games and 8 to 2,048 in 4x4 Evolution. So the side is the square root of the file length.

Game Extractor also knows these lengths:

| File length | Size |
|---|---|
| 307,200 | 640 × 480 |
| 480,000 | 800 × 600 |
| 176,000 | 640 × 275 |
| 143,750 | 250 × 575 |
| 133,300 | 310 × 430 |
| 85,312 | 248 × 344 |
| 81,840 | 248 × 330 |
| 76,800 | 320 × 240 |
| 34,928 | 148 × 236 |
| 3,840 | 40 × 96 |
| 1,728 | 27 × 64 |

**`.act`** has 256 colours of three bytes: red, green, blue, each from 0 to 255. In longer files only the first 768 bytes count.

**`.opa`** has one byte of opacity per pixel, for the `.raw` file with the same name.

**Which palette.** An `.act` file with the same name as the picture comes first. In the older archives (`POD1`) the entry of a picture may also name its palette, in the space after the file name. Otherwise the picture uses a palette shared by the whole game or level, such as `METALCR2.ACT` or `VGA.ACT`.

In Monster Truck Madness 2 black pixels are clear on some kinds of surface, such as glass, trees and fences. The model decides this, not the picture.

## Open questions and notes

- A palette could also hold values from 0 to 63, as graphics cards used them. OpenPhotex reads it so if the brightest value is exactly 63, but its author found no such palette in the games.

## Sources

- Date: [Terminal Velocity 1.2](https://archive.org/details/TerminalVelocity): the files are dated 30 June 1995
- [OpenPhotex, `RAW_ACT.md`](https://github.com/juanputrerasm/OpenPhotex/blob/4937e2056852ec42d8038458b6033584c4bfca97/docs/RAW_ACT.md)
- [Game Extractor, `Viewer_POD_POD2_RAW.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_POD2_RAW.java)
