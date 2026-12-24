---
id: m4-engine-graphics
name: "M4 engine graphics (M4SS)"
also_known_as: ["M4SS", "HAG", "SS4M"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["tt", "fnt", "cod", "ss", "ssb", "ssc", "hag"]
mime_types: []
platforms: ["DOS"]
developers: ["Sanctuary Woods"]
first_released: "<=1995"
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

# M4 engine graphics (M4SS)

Sprites, backgrounds and fonts of two adventures by Sanctuary Woods: Ripley's Believe It or Not!: The Riddle of Master Lu (1995) and Orion Burger (1996). The program behind them is called M4. The files are kept in archives with the ending `.hag`.

## How to recognise it

| File | Start |
|---|---|
| Sprites | `M4SS` or `SS4M`, depending on the byte order |
| Font | `TNOF` |
| Background, `.tt` | two spaces and `TT`, skipped by ScummVM; pixels at 1,056 |
| Codes of a background, `.cod` | no mark; 2 + 2 bytes with the width and the height |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays both games from their original files |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows sprites, backgrounds and code pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`ws_load.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/wscript/ws_load.cpp) reads the sprites, [`gr_sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/graphics/gr_sprite.cpp) unpacks them, [`tile_read.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/platform/tile/tile_read.cpp) reads backgrounds and [`gr_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/graphics/gr_font.cpp) fonts
- ScummVM: [`adv_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/adv_r/adv_file.cpp): the code pictures
- Game Extractor: [`Viewer_HAG_SS_SS4M.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HAG_SS_SS4M.java), [`Viewer_HAG_TT_TT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HAG_TT_TT.java) and [`Viewer_HAG_COD.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HAG_COD.java)

## Samples

None recorded yet.

## Original software

The Riddle of Master Lu (1995) and Orion Burger (1996), for MS-DOS.

## Related formats

- [MADS engine graphics (MADSPACK)](../m/mads-engine-graphics.md)

## Technical specification

Pixels are places in a palette of 256 colours. Unless it says otherwise, all numbers are 32 bits. In a sprite file the mark tells the byte order; the other files are little-endian.

### Sprites

The mark and a version number, 101 or higher for 1.01. Then parts with a mark each. The palette part, ` PAL`, may be missing. It has its size, the number of colours, and for each colour one number: place in the palette in the highest byte, then red, green and blue from 0 to 63.

The sprite part, `  SS`, has these numbers, counted from its mark:

| Number | Meaning |
|---|---|
| 0 | mark |
| 1 | size |
| 2 | not explained |
| 3 | frame rate |
| 4 | speed in pixels |
| 5 | greatest width |
| 6 | greatest height |
| 7–12 | not explained |
| 13 | number of sprites |
| 14 on | place of each sprite, counted from the end of this list |

Each sprite starts with 15 numbers:

| Number | Meaning |
|---|---|
| 1 | marks a sprite that is loaded while it plays |
| 2 | x |
| 3 | y |
| 4 | width |
| 5 | height |
| 6 | packing: 0 none, 1 run lengths; 128 is added for a shadow |
| 0, 7–14 | not explained |

**Run lengths:** a count and a pixel that is repeated. After a count of 0:

| Next byte | Meaning |
|---|---|
| 0 | end of the row |
| 1 | end of the picture |
| 2 | jump: 2 bytes follow, the steps to the right and down |
| 3 or more | that many different pixels follow, without padding |

Pixel 0 is clear.

### Background (`.tt`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark and size, both skipped |
| 8 | 4 + 4 | width and height of the picture |
| 16 | 4 + 4 | number of tiles across and down |
| 24 | 4 + 4 | width and height of a tile |
| 32 | 1,024 | 256 colours: blue, green, red (0 to 63) and an unused byte |
| 1,056 | | tiles, one after another, plain pixels |

### Codes of a background (`.cod`)

Width and height with 2 bytes each, then one byte for each pixel of the background, the top row first. The byte isn't a colour. Its lowest 4 bits are the depth: a figure is hidden behind pixels with a depth that isn't 0 and isn't greater than its own. Bit 4 (0x10) says that figures can walk there. ScummVM explains no other bits. Game Extractor shows the codes as greys of its own choice.

### Font (`.fnt`)

| Size | Meaning |
|---|---|
| 4 | `TNOF` |
| 1 | height |
| 1 | greatest width |
| 4 | size of the pixels |
| 4 + 256 | `TDIW` and the width of each character |
| 4 + 512 | `SFFO` and the place of each character, 16 bits |
| 4 | `SXIP`, then the pixels |

Letters have 2 bits per pixel, highest bits first. A row is width / 4 + 1 bytes.

## Open questions and notes

- The readers agree on sprites and backgrounds. Game Extractor multiplies the background's colours by 4, so they run from 0 to 63, and it reads the packed sprites with only two of the codes: it doesn't know the ends of rows and of the picture.
- The [MADS games](../m/mads-engine-graphics.md) of MicroProse use the endings `.tt` and `.hag` too, for other layouts.

## Sources

- <https://wiki.scummvm.org/index.php/Orion_Burger>
- <https://en.wikipedia.org/wiki/Orion_Burger>
- <https://en.wikipedia.org/wiki/The_Riddle_of_Master_Lu>
- [`ws_load.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/wscript/ws_load.cpp)
- [`gr_sprite.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/graphics/gr_sprite.cpp)
- [`tile_read.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/platform/tile/tile_read.cpp)
- [`gr_font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/graphics/gr_font.cpp)
- [`adv_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/m4/adv_r/adv_file.cpp)
