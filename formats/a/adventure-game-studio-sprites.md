---
id: adventure-game-studio-sprites
name: "Adventure Game Studio sprite file"
also_known_as: ["acsprset.spr", "sprindex.dat", "AGS sprites"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "dat"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Chris Jones", "the AGS community"]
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
needs: ["date", "samples"]
---

# Adventure Game Studio sprite file

All the pictures of a game made with Adventure Game Studio (AGS), in one file with the name `acsprset.spr`: people, objects, buttons and backgrounds for the user interface. A second file, `sprindex.dat`, lists where each picture starts. The format has changed several times, and today's program still reads older versions.

## How to recognise it

The file starts with the version (2 bytes, the low byte first) and then ` Sprite File `, 13 characters with a space at both ends. The list file starts with `SPRINDEX`.

## Versions and variants

| Version | What is new |
|---|---|
| 4 | not packed, with a palette of 256 colours in the header |
| 5 | run lengths, no palette |
| 6 | a mark for the packing, and a number that must be the same in the list file |
| 10 | places of 8 bytes in the list file |
| 11 | more than 65,535 pictures |
| 12 | from AGS 3.6 on: each picture has its own packing and can have a palette |

## What opens it

| Program | What it does |
|---|---|
| [Adventure Game Studio](https://github.com/adventuregamestudio/ags) | the editor and the player of the makers read all versions from 4 on and write version 12 |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | reads version 4, from the game Blackwell Unbound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- AGS source: [`spritefile.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/ac/spritefile.cpp) and [`spritefile.h`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/ac/spritefile.h): the two files and their versions
- AGS source: [`sprite_data_fmt.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/gfx/sprite_data_fmt.cpp) and [`sprite_data_fmt.h`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/gfx/sprite_data_fmt.h): one picture
- AGS source: [`compress.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/util/compress.cpp) and [`lzw.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/util/lzw.cpp): the packing
- Game Extractor: [`Plugin_SPR_SPRITEFILE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_SPRITEFILE.java) and [`Viewer_SPR_SPRITEFILE_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_SPRITEFILE_SPRTEX.java)

## Samples

None recorded yet.

## Original software

- [Adventure Game Studio](https://github.com/adventuregamestudio/ags): free, with its source

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Header:**

| Size | Versions | Meaning |
|---|---|---|
| 2 | all | version |
| 13 | all | ` Sprite File ` |
| 768 | 4 | palette, 256 × 3 bytes |
| 1 | from 6 | packing: 0 none, 1 run lengths, 2 LZW, 3 Deflate |
| 4 | from 6 | number that ties the file to its list |
| 2, or 4 from 11 | all | number of the last picture; the first is 0 |
| 1 | from 12 | flags: bit 0 when pictures may be stored with a palette to save room |
| 3 | from 12 | 0 |

Version 5 is always packed with run lengths.

**Pictures**, one after the other. An empty place has only the first 2 bytes, both 0.

| Size | Versions | Meaning |
|---|---|---|
| 1 | all | bytes per pixel, 1 to 4 |
| 1 | all | from 12: kind of palette; before: not used |
| 1 | from 12 | number of colours, less 1 |
| 1 | from 12 | packing of this picture |
| 2 | all | width |
| 2 | all | height |
| | from 12 | the palette |
| 4 | from 12, or if packed | length of the pixels in the file |
| | all | the pixels, top row first |

| Kind of palette | Colours |
|---|---|
| 0 | none |
| 32 | 3 bytes |
| 33 | 4 bytes |
| 34 | 2 bytes, RGB565 |

With a palette, the pixels are stored as one byte each, whatever the first byte says; that byte tells what they become when the picture is loaded.

**Run lengths.** A signed byte n comes first. From 0 to 127, n + 1 single pixels follow. From −1 to −127, one pixel follows and is repeated 1 − n times. −128 counts as 0. The unit is a whole pixel of 1, 2 or 4 bytes, and runs go on from row to row.

**"LZW".** The program uses this name, but it is LZSS. The window has 4,096 bytes and writing starts at place 4,080. A byte holds eight marks, the lowest bit first. Mark 0: one plain byte. Mark 1: a 2-byte number; its highest 4 bits plus 3 are the length, and its lower 12 bits plus 1 are the distance back from the place where the next byte goes. Pictures of less than 16 bytes are stored plain.

**Deflate** has the zlib header.

**List file:**

| Size | Meaning |
|---|---|
| 8 | `SPRINDEX` |
| 4 | version: 1, 2, 10 or 11 |
| 4 | from version 2 on: the number from the header of the sprite file |
| 4 | number of the last picture |
| 4 | the same plus 1 |
| 2 each | widths of all pictures |
| 2 each | heights of all pictures |
| 4 each, or 8 from version 10 | places of all pictures in the sprite file |

If the list is missing or doesn't fit, the program goes through the sprite file and makes a new one.

## Open questions and notes

- For 4 bytes per pixel, Game Extractor takes red first. The AGS source treats a pixel as one number and calls its layout ARGB, so blue comes first in the file.
- Game Extractor takes the number in the header as the count of pictures. In the AGS source it is the number of the last one, so Game Extractor misses one picture.
- In version 4, pictures with 256 colours use the palette from the header in Game Extractor. AGS skips it.

## Sources

- Date: no source
- [`spritefile.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/ac/spritefile.cpp)
- [`spritefile.h`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/ac/spritefile.h)
- [`sprite_data_fmt.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/gfx/sprite_data_fmt.cpp)
- [`sprite_data_fmt.h`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/gfx/sprite_data_fmt.h)
- [`compress.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/util/compress.cpp)
- [`lzw.cpp`](https://github.com/adventuregamestudio/ags/blob/f24b330a202626aacc0f3b9773115e4a98052762/Common/util/lzw.cpp)
- [`Plugin_SPR_SPRITEFILE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_SPR_SPRITEFILE.java)
- [`Viewer_SPR_SPRITEFILE_SPRTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SPR_SPRITEFILE_SPRTEX.java)
