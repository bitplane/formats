---
id: broken-sword-5-strm
name: "Broken Sword 5 STRM animation"
also_known_as: ["STRM"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["strm"]
mime_types: []
platforms: ["Windows"]
developers: ["Revolution Software"]
first_released: "<=2013"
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

# Broken Sword 5 STRM animation

Animations with 8 bits per pixel from the adventure game Broken Sword 5. They are kept in `VT7A` archives. Each frame is packed with zlib.

## How to recognise it

The file starts with `STRM` and the number 5.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the frames as an animation |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_VT7A_VT7A_STRM_STRM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VT7A_VT7A_STRM_STRM.java): header, frame table and palette

## Samples

None recorded yet.

## Original software

- [Broken Sword 5: The Serpent's Curse, GOG version 2.1.0.3](https://archive.org/details/broken-sword-5-the-serpents-curse-linux-gog-phoenix-games-lab) (Revolution Software, 2013, Linux)
- [Broken Sword 5, another copy](https://archive.org/details/broken-sword-5-linux): the game for Windows, packed in one file to run on Linux
- [The maker's page](https://revolution.co.uk/games_catalog/broken-sword-5/)

## Related formats

- [Broken Sword 5 SDW shadow](../b/broken-sword-5-sdw.md): the shadows of the same game
- [Broken Sword sprites and screens](../b/broken-sword-graphics.md): the first game of the series

## Technical specification

Numbers are stored with the low byte first. Two places in the file are counted from offset 16.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `STRM` |
| 4 | 4 | 5 |
| 8 | 8 | not known |
| 16 | 4 | not known |
| 20 | 2 | largest width |
| 22 | 2 | largest height |
| 24 | 2 | 1 |
| 26 | 2 | number of frames |
| 28 | 4 | place of the frame table |
| 32 | 4 | place of the palette |

Each frame has 16 bytes in the table:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x, signed |
| 2 | 2 | y, signed |
| 4 | 2 | a number close to the width |
| 6 | 2 | height |
| 8 | 4 | place of the data, counted from the start of this entry |
| 12 | 4 | packed length |

The data of a frame is one zlib stream with one byte per pixel, top row first. The true width is the unpacked length divided by the height.

The palette has 256 colours of 4 bytes: red, green, blue, opacity.

## Open questions and notes

- A search of public code found no other reader of the pictures. One script, [vt7a.py](https://github.com/vs-sr-dev/pc-themepark-doc/blob/c581fb9d36767b0ef318f3937d2f73abe9938d1b/tools/vt7a.py), knows the signature and reads the archive around it; its commits are marked as written with Claude.

## Sources

- Date, as a limit: [Wikipedia](https://en.wikipedia.org/wiki/Broken_Sword_5:_The_Serpent%27s_Curse), the first part came out in December 2013
- [Game Extractor, `Viewer_VT7A_VT7A_STRM_STRM.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VT7A_VT7A_STRM_STRM.java)
