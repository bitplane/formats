---
id: heart-of-darkness-lvl
name: "Heart of Darkness level file"
also_known_as: ["HOD.LVL", "SETUP.DAT"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation", "document, catalogue or container"]
extensions: ["lvl", "dat", "dax"]
mime_types: []
platforms: ["Windows", "PlayStation"]
developers: ["Amazing Studio"]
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

# Heart of Darkness level file

Backgrounds, figures and masks of the adventure game Heart of Darkness. Each level has one `.lvl` file with up to 40 screens of 256 × 192 pixels in 256 colours. The file `setup.dat` holds the loading picture, the hint pictures and the letters of the menus.

## How to recognise it

A `.lvl` file starts with the bytes 0x00 `DOH`, which are the letters "HOD" and a zero in a little-endian 32-bit number. `setup.dat` starts with a 32-bit version, 10 or 11.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| first Windows release | parts follow each other directly | [`resource.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.cpp) |
| Windows release 1.2 and later | the data is arranged in blocks of 2,048 bytes with a check number | [`resource.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.cpp) |
| PlayStation (`setup.dax`) | backgrounds are coded for the console's film unit | [`resource.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.cpp), [`game.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/game.cpp) |

## What opens it

| Program | What it does |
|---|---|
| hode | the rebuilt game engine (C++); reads the Windows and PlayStation files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hode, `resource.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.cpp) and [`resource.h`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.h): the level file and `setup.dat`
- [hode, `lzw.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/lzw.cpp): the unpacker for backgrounds
- [hode, `video.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/video.cpp): the figures
- [hode, `game.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/game.cpp) and [`menu.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/menu.cpp): how palettes, backgrounds and masks are used

## Samples

None recorded yet.

## Original software

- [Heart of Darkness 1.1.04](https://archive.org/details/heart-of-darkness-us-1998-win-1.1.04us), Windows, 1998, American disc
- [demo for Windows](https://archive.org/details/hod_demo-weben1_2), 1998
- [large demo for Windows](https://archive.org/details/Heart_of_Darkness_demo_big), 1998; its file list shows a film (`paf/hod_demo.paf`) but no `.lvl` file
- [demo given away with Kellogg's cereals](https://archive.org/details/hodkelloggs), about 2001
- [Heart of Darkness for the PlayStation](https://archive.org/details/heart-of-darkness-psx-german), 1998, German release

None of them was opened for this page.

## Related formats

- [Flashback sprite](../f/flashback-sprite.md): sprites of another game with a rebuilt engine by the same author

## Technical specification

This is the Windows form. Numbers are little-endian.

**Level file.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 4 | 0x00 `DOH` |
| 4 | 4 | one byte each: number of screens, fixed objects, other objects, figures |
| 8 | 4 each | neighbours of each screen, room for 40 |
| 0xA8 | 8 each | placing of each screen, room for 40 |
| 0x1E8 | 4 each | state of each screen, room for 40 |
| 0x288 | 96 each | objects |

After 104 objects (96 in version 1.0) come a table of 32 figures and a table of 40 backgrounds. Each entry has 16 bytes: place, size in memory, size in the file, and 4 more bytes. Then come 40 headers of 160 bytes for the backgrounds, and masks.

**Background.** The header has counts in its first bytes. Places counted from the start of the background's data follow: 4 palettes from offset 16, 4 pictures from 32, 4 masks from 64, 4 sound lists from 80, 8 animations from 96 and 8 objects from 128. The meaning of the four numbers from 48 isn't known.

- A palette has a 16-bit sound number (0xFFFF = none), then 256 × 3 bytes: red, green, blue, from 0 to 255.
- A picture has a 16-bit sound number, then LZW data for 256 × 192 bytes, row by row from the top left.

**LZW.** Codes start with 9 bits and are read from the lowest bit up. 256 clears the table, 257 is the end, and the first free number is 258. Codes get one bit longer when the next free number reaches 512, 1,024 and 2,048. They stay at 12 bits, and a full table isn't changed until the next 256. This is the LZW of GIF, without GIF's blocks.

**Masks.** Shadow masks are LZW data too, after 2 bytes. Unpacked they have a 20-byte header, a table that moves pixels, and a colour table; they aren't pictures by themselves. The masks for walls are 32 × 24 cells of one byte, packed in runs: a signed byte *n* below 0 repeats the next byte 1 − *n* times, any other *n* has *n* + 1 bytes behind it.

**Figure.** The data starts with a header of 44 bytes. It holds the numbers of frames, hot spots and moves (16 bits each) and the places of their tables: moves at 0x14, frames at 0x1C, places on screen at 0x24, hot spots at 0x28. A frame starts with a 16-bit length that counts itself, a 16-bit width and a 16-bit height. Then come codes. The upper 2 bits of a byte are the kind, the lower 6 a count:

| Kind | Meaning |
|---:|---|
| 0 | that many pixels follow |
| 1 | repeat the next byte that many times |
| 2 | pass over that many clear pixels; if the count is 0, it is in the next byte |
| 3 | go down that many rows; if the count is 0, it is in the next byte, and if that is 0 too, the frame ends. Then a byte gives the column where the new row starts, counted from the left edge |

Nothing is added to the counts.

**`setup.dat`.** A header with counts, then at 0x4C the places of the hint pictures (20 or 46) followed by their sizes. From 2,048 on:

- the loading picture: a 32-bit packed size, 4 unknown bytes, LZW data for 256 × 192 pixels, then a palette of 256 × 3 bytes (red, green, blue, from 0 to 63)
- after an animation, the letters: a 32-bit size, then a picture 256 pixels wide with 4 rows of 16 characters of 16 × 16 pixels; packed with LZW in version 11, not packed in version 10
- the hint pictures, each at its place from the header: up to 256 × 192 bytes, not packed, then a palette like the one of the loading picture. In version 11 the palette starts at the next block of 2,048 bytes

## Open questions and notes

- The game's date is only a limit for the format.
- No second reader was found in one search of public code beyond copies of hode.

## Sources

- [Wikipedia, "Heart of Darkness (video game)"](https://en.wikipedia.org/wiki/Heart_of_Darkness_%28video_game%29): maker and release date
- [hode, `resource.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.cpp)
- [`resource.h`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/resource.h)
- [hode, `lzw.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/lzw.cpp)
- [hode, `video.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/video.cpp)
- [hode, `game.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/game.cpp)
- [`menu.cpp`](https://github.com/cyxx/hode/blob/30c17903958f096ba1c9fcde8f6e93e82642c404/menu.cpp)
