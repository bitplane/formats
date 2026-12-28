---
id: uo-outlands-animation
name: "Ultima Online: Outlands animation (.uoo)"
also_known_as: []
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["uoo"]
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
needs: ["date", "samples", "documentation"]
---

# Ultima Online: Outlands animation (.uoo)

Animations of Ultima Online: Outlands, a version of the online game Ultima Online, for Windows. An animation is a row of frames with 16-bit pixels, without packing.

## How to recognise it

There is no signature and no header; the first frame starts at once.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.uoo` archives and shows the frames as an animation |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_UOO_2_UOOANIM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UOO_2_UOOANIM.java): the frames
- [Game Extractor, `Viewer_UOO_UOOTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UOO_UOOTEX.java) and [Game Extractor, `Plugin_UOO.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_UOO.java): the single pictures

## Samples

None recorded yet.

## Original software

- [Ultima Online: Outlands](https://uooutlands.com/play/): the maker's page on how to install the game

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The frames follow each other until the end of the data. Each one has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x, can be negative |
| 2 | 2 | y, can be negative |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | number of pixels: width × height |
| 12 | width × height × 2 | pixels, top row first |

A pixel is a 16-bit number: red in bits 10 to 14, green in bits 5 to 9, blue in bits 0 to 4.

**Single pictures.** Other `.uoo` files hold pictures that don't move, with the same kind of pixels. The file starts with 109, 171, 127, 30 and the number 1 (4 bytes). Then come the pictures: an unknown number, the length of what follows (4 bytes each), the width and the height (2 bytes each), 8 unknown bytes, the length of the packed pixels (4 bytes), and the pixels, packed with Deflate.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_UOO_2_UOOANIM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UOO_2_UOOANIM.java)
- [Game Extractor, `Viewer_UOO_UOOTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_UOO_UOOTEX.java)
