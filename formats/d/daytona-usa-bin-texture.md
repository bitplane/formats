---
id: daytona-usa-bin-texture
name: "Daytona USA BIN texture"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Sega"]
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
needs: ["date", "samples", "specification"]
---

# Daytona USA BIN texture

Plain 16-bit textures from the racing game Daytona USA.

## How to recognise it

There is no signature. Width and height come twice, at offsets 4 and 8 and again at 20 and 24.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.bin` files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_27_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_27_BINTEX.java)

## Samples

None recorded yet.

## Original software

- [Daytona USA, demo](https://archive.org/details/DAYTONA_201603), Sega, 1996, for Windows
- [Daytona USA Deluxe, demo](https://archive.org/details/Daytona_201402), 1997, for Windows
- [Daytona USA Deluxe](https://archive.org/details/SEGA_PC_Daytona_USA_Deluxe_Win95_1999_Eng), for Windows
- [Sega PC demo disc](https://archive.org/details/daytona-vs-vf), with a demo of Daytona USA, for Windows

None of them was opened for this page. The demo of Daytona USA Deluxe has `.bin` files in `GAME/Resource`, such as `cs0_blk.bin`; which of them are textures is not known.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

| Offset | Meaning |
|---|---|
| 0 | not known |
| 4 | width |
| 8 | height |
| 12 | 0, 8 bytes |
| 20 | width |
| 24 | height |
| 28 | the pixels, 2 bytes each |

A pixel has blue in bits 0 to 4, green in 5 to 9, red in 10 to 14 and opacity in 15.

## Open questions and notes

- The reader's name for the game doesn't say which version of Daytona USA the files are from.
- This rests on one reader.

## Sources

- Date: no source
- [`Viewer_BIN_27_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_27_BINTEX.java)
