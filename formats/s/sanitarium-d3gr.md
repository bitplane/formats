---
id: sanitarium-d3gr
name: "Sanitarium graphics resource (D3GR)"
also_known_as: ["D3GR"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["DreamForge Intertainment"]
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
needs: ["date", "samples", "documentation"]
---

# Sanitarium graphics resource (D3GR)

The pictures, animations and fonts of the adventure game Sanitarium. A resource holds one or more frames of plain 256-colour pixels. Palettes are resources of the same kind. The resources sit in numbered packs without names.

## How to recognise it

The four letters `D3GR` at the start of a resource. The packs around them are files called `RES.000`, `RES.001` and so on.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |
| [scummvm-tools](https://github.com/scummvm/scummvm-tools) | `extract_asylum` takes the resources out of a pack |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/system/graphics.cpp) for frames, [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/system/screen.cpp) for palettes, [`text.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/system/text.cpp) for fonts and [`respack.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/respack.cpp) for the packs
- scummvm-tools: [`extract_asylum.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/asylum/extract_asylum.cpp)
- [Game Extractor, `Viewer_000_2_D3GR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_2_D3GR.java): frames and palettes

## Samples

None recorded yet.

## Original software

Sanitarium.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

### Pack

A 32-bit count, then a 32-bit offset for each resource. A resource ends where the next one starts. An offset of 0 stands for the end of the file.

### Resource

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `D3GR` |
| 4 | 4 | flags. 0x20 in the second byte marks a palette. |
| 8 | 4 | where the frames start |
| 12 | 4 | where the palette starts, if there is one |
| 16 | 8 | meaning not known. Game Extractor says that a list of numbers may start at the place given at offset 16. |
| 24 | 2 | number of frames |
| 26 | 2 | width of the widest frame |
| 28 | 4 each | offset of each frame, counted from where the frames start |

### Frame

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size |
| 4 | 4 | flag |
| 8 | 2 | x, signed |
| 10 | 2 | y, signed |
| 12 | 2 | height |
| 14 | 2 | width |
| 16 | width × height | pixels, one byte each, top row first |

There is no packing. Note that the height comes before the width. A font has a frame for each character.

### Palette

At the place given at offset 12: the number of colours (2 bytes), the first colour (1 byte) and a byte that is not used. Then red, green and blue for each colour, 0 to 63.

## Open questions and notes

- Game Extractor's reader has the same layout for frames and palettes. It takes the two bytes after the number of colours for the same number again, and adds 50 to each colour to make the picture brighter.

## Sources

- Date: <https://wiki.scummvm.org/index.php/Sanitarium>
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/system/graphics.cpp)
- [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/system/screen.cpp)
- [`text.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/system/text.cpp)
- [`respack.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/asylum/respack.cpp)
- [`extract_asylum.cpp`](https://github.com/scummvm/scummvm-tools/blob/bb4c90c16c7ae7b081f5acdc11f7ff00819ff9ce/engines/asylum/extract_asylum.cpp)
- [Game Extractor, `Viewer_000_2_D3GR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_000_2_D3GR.java)
