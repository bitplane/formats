---
id: kylotonn-ptx
name: "WRC 7 texture (.ptx)"
also_known_as: ["PATX", "PA__Head"]
kinds: ["raster", "texture"]
extensions: ["ptx"]
mime_types: []
platforms: ["Windows"]
developers: ["Kylotonn"]
first_released: "<=2017"
date_basis: "sourced limit: the release date of the game on Steam"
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

# WRC 7 texture (.ptx)

Textures of the rally game WRC 7 (2017) by Kylotonn, stored in its `.pkg` archives. A file is built of RIFF blocks, and the pixels are plain or packed with a BC block method.

## How to recognise it

The file starts with `RIFF`, `PA__Head` follows at offset 8 and `PATX-SP2ENDI` at offset 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PKG_PPKG_PTX_RIFF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKG_PPKG_PTX_RIFF.java): the header and the pixels

## Samples

None recorded yet.

## Original software

- [WRC 7 FIA World Rally Championship](https://store.steampowered.com/app/621830/) (KT Racing, 2017, Windows), on Steam

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RIFF` |
| 4 | 4 | length of the file − 8 |
| 8 | 8 | `PA__Head` |
| 16 | 4 | 78, meaning not known |
| 20 | 12 | `PATX-SP2ENDI` |
| 32 | 4 | 3, meaning not known |
| 36 | 8 | 0 |
| 44 | 4 | 2, the length of the next text |
| 48 | 2 | `PC` |
| 50 | 2 | 7, meaning not known |
| 52 | 8 | 0 |
| 60 | 4 | kind of pixels: `RGBA`, `DXT1`, `DXT5` or `BC5S` |
| 64 | 4 | width |
| 68 | 4 | height |
| 72 | 4 | 1, meaning not known |
| 76 | 4 | number of sizes |
| 80 | 18 | meaning not known |
| 98 | 16 | `LIST`, a length, `Surf` and `LIST` |
| 114 | 4 | length of the block with the pixels |
| 118 | 4 | `LevI` |

Then come pieces of the pixels, each with `PixI`, its length in 4 bytes and the data. All pieces joined make the picture, top row first. `RGBA` has a byte each for red, green, blue and opacity.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [Steam](https://store.steampowered.com/app/621830/) gives 15 September 2017 for WRC 7
- <https://en.wikipedia.org/wiki/WRC_7>
- [Game Extractor, `Viewer_PKG_PPKG_PTX_RIFF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKG_PPKG_PTX_RIFF.java)
