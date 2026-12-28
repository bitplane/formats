---
id: captain-blood-txx
name: "Captain Blood TXX texture"
also_known_as: ["TXX"]
kinds: ["raster", "texture"]
extensions: ["txx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2004"
date_basis: "sourced limit: the year of the oldest demo with such files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Captain Blood TXX texture

Textures of the PC game Captain Blood. They stand beside [TX textures](../s/storm-engine-tx.md) in a rebuild of the engine.

## How to recognise it

The file starts with `TXX 1.0` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the largest level |
| [seawolves](https://github.com/maxyo/seawolves) | an open rebuild of a game with the Storm engine; loads two of the formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PKX_STORMPKX210_TXX_TXX10.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKX_STORMPKX210_TXX_TXX10.java): the header and six formats
- [seawolves, `texture_file.cpp`](https://github.com/maxyo/seawolves/blob/149f18342777d23e2fd8f58303edb8db8eb58f9d/engine/src/libs/renderer_bgfx/src/texture/core/texture_file.cpp): the header with names, and two formats

## Samples

In [the demos](https://archive.org/details/captain-blood-ects-2004-demo-improved):

- `Captain Blood E3 2005 Demo.7z`: `1.txx` (21,804 bytes), `2.txx` to `7.txx` (21,884 bytes each) and `complete.txx` (699,084 bytes)
- `Captain Blood ECTS 2004 Demo (Improved).zip`, folder `Resource/Missions/mission9/textures`: `Blade02.txx` (86,060 bytes) and `Blood.txx` (688,172 bytes)

## Original software

- [Age of Pirates: Captain Blood, demos](https://archive.org/details/captain-blood-ects-2004-demo-improved) (Windows): the demos for the ECTS fair of 2004 ("Improved", so perhaps a changed copy) and the E3 fair of 2005, the press version of April 2009, and one of 2008 for the Xbox 360

## Related formats

- [Storm engine TX texture](../s/storm-engine-tx.md): the usual textures of the same engine

## Technical specification

After the 8 bytes `TXX 1.0 ` come nine numbers of 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 8 | 1 |
| 12 | pixel format |
| 16 | width |
| 20 | height |
| 24 | 1 |
| 28 | number of levels |
| 32 | bytes per row of the first level |
| 36 | bits per pixel |
| 40 | zero |
| 44 | pixels |

| Format | Pixels |
|---|---|
| 1 | 32 bits: blue, green, red, opacity |
| 3 | 16 bits: 5 of red in the lowest bits, 6 of green, 5 of blue |
| 5 | 16 bits: 4 each for blue, green, red and opacity, from the lowest bits up |
| 9 | DXT1 |
| 10 | DXT3 |
| 11 | DXT5 |

The levels follow each other, the largest first. The bytes per row × 8 are the width × bits per pixel.

## Open questions and notes

- seawolves reads only the formats 9 and 11, with 4 and 8 bits per pixel.

## Sources

- Date, as a limit: [the demo for the ECTS fair of 2004](https://archive.org/details/captain-blood-ects-2004-demo-improved)
- [Game Extractor, `Viewer_PKX_STORMPKX210_TXX_TXX10.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PKX_STORMPKX210_TXX_TXX10.java)
- [seawolves, `texture_file.cpp`](https://github.com/maxyo/seawolves/blob/149f18342777d23e2fd8f58303edb8db8eb58f9d/engine/src/libs/renderer_bgfx/src/texture/core/texture_file.cpp)
