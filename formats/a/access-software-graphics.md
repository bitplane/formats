---
id: access-software-graphics
name: "Access Software game graphics"
also_known_as: ["DBE"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font", "video"]
extensions: ["ap"]
mime_types: []
platforms: ["DOS"]
developers: ["Access Software"]
first_released: "<=1991"
date_basis: "sourced limit: the year of Martian Memorandum"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Access Software game graphics

The pictures of Martian Memorandum (1991) and Amazon: Guardians of Eden (1992) by Access Software. Noctropolis, a game of another maker, uses nearly the same files. There are full screens, sets of sprites, rooms made of tiles, animations and videos.

## How to recognise it

Packed files start with `DBE`. The newer kind of video starts with `VID` and a zero byte. Nothing else has a signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the three games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`files.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/files.cpp) (archive, screens), [`decompress.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/decompress.cpp), [`asurface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/asurface.cpp) (sprites), [`room.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/room.cpp), [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/animation.cpp), [`video.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/video.cpp)

## Samples

- [Martian Memorandum, demo](https://archive.org/details/MartianMemorandumDemo): `marmemo.zip` has files with the endings `.LZ`, `.VID` and `.RS`
- [Noctropolis, demo](https://archive.org/details/Noctropolis_demo_big): the folder `DEMO1/DEMO` has `SCENE01.AP`, `ICONS.AP`, `PLAYER.AP` and more, and the film `TITL.VID`

## Original software

- [Martian Memorandum, demo](https://archive.org/details/MartianMemorandumDemo), Access Software, 1991, for DOS
- [Amazon: Guardians of Eden, demo](https://archive.org/details/AmazonGuardiansOfEdenDemo), 1992, for DOS
- [Amazon: Guardians of Eden](https://archive.org/details/003122-AmazonGuardiansOfEden), 1992, seven disks, for DOS
- [Noctropolis, demo](https://archive.org/details/Noctropolis_demo_big), 1994, for DOS
- [Noctropolis](https://archive.org/details/noctropolis-us-1994-dos-1.0), 1994, for DOS

None of them was opened for this page.

## Related formats

- [Access Software game font](../a/access-software-font.md): the fonts of the same games

## Technical specification

Numbers have the low byte first. Pictures have one byte for a pixel, and the rows go from top to bottom. Palettes are 256 × 3 bytes for red, green and blue with values from 0 to 63.

**Archive:** the number of parts (2 bytes, at most 200), then 4 bytes for each with its place in the file. A part ends where the next begins.

**Packing (`DBE`):** the size when unpacked is at 4 (4 bytes), and the data starts at 16. It is LZW, with the lowest bit of a byte first. Codes start with 9 bits. 256 clears the table and 257 ends the data. The first free code is 258. The codes grow by a bit as soon as the reader's next free code is 512, then 1024 and so on, up to 13 bits. The code after a clear code is a plain byte.

**Screen:** a palette, then the pixels of the whole screen. In some files the part after the palette is packed again and starts with `DBE`.

**Sprites:** the number of pictures (2 bytes) and 4 bytes for each with its place. A picture has the width and the height (2 bytes each), and in Martian Memorandum also its size (2 bytes). Each row has one byte for the pixels to skip, one for the number of pixels, and those pixels. The others are clear, and so is colour 0.

**Room:**

| Part | Size |
|---|---|
| width and height in tiles | 1 each |
| number of tiles | 1 (2 in Noctropolis) |
| width and height of the part that is seen, in tiles | 1 each |
| not used | 1 |
| number of walls, number of blocks | 2 each |
| not known | 6 (8 in Noctropolis) |
| palette | 768 |
| tiles of 16 × 16 pixels | 256 each |
| map: the number of a tile for each place, row by row | 1 each (2 in Noctropolis) |

The walls and blocks for walking follow.

**Animations:** a file has the number of animations (2 bytes) and 4 bytes for each with its place. An animation:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | how it is played |
| 1 | 1 | scale; -1 means the size never changes |
| 2 | 1 | not known |
| 3 | 1 | first frame |
| 4 | 2 | time for a frame |
| 6 | 4 | not known |
| 10 | 2 | number of times to play |
| 12 | 2 | time left at the start |
| 14 | 2 | times left at the start |
| 16 | 2 | not known |
| 18 | 2 each | place of each frame, from the start of this animation; 0 ends the list |

Ways to play: 0 once, and back to the first frame; 1 once, and stay on the last; 2 without end; 3 and 4 so many times; 7 only the first frame. 8 to 12 are for the figures and are only partly understood.

A frame has a byte not known, x, y and an extra delay (2 bytes each), and the place of its first part (2 bytes). A part has 9 bytes: flags, number of the sprite set, number of the picture (1 byte each), x and y to add (2 each), and the row that decides what is in front (2). After every part come 2 bytes with the place of the next part, or 0. Flag 2 turns the picture round, and flag 8 keeps its size.

**Older video:** number of frames, width and height (2 bytes each), a byte not used, and a flag byte. Then the pieces follow, each with its size in 2 bytes. If the flag is 1, a whole picture without packing stands between the first size and the second. A piece is a row of counts: below 0x80, so many pixels follow; from 0x80 on, the count less 0x80 is the number of pixels that stay as they were. Both can run over the end of a row. The number of frames in the header is 2 more than the number of pieces that are played.

**Newer video (`VID`):** `VID` and 0, a version byte, then number of frames, width, height, time for a frame in 1/60 second, and a number not known (2 bytes each). The pieces start with a byte for their kind:

| Kind | Content |
|---|---|
| 1 | delay (2 bytes), then what changed |
| 2 | palette |
| 3 | delay, then a whole frame |
| 4 | delay, number of the first row that changes (2 bytes), then what changed |
| 0x7C | time (2 bytes), a byte d for the sound rate 1000000 / (256 - d), size (2 bytes) and sound with 8 bits without sign |
| 0x7D | size (2 bytes) and more sound |
| 0x14 | end |

Counts below 0x80 are followed by so many pixels. From 0x80 on, the count less 0x80 is the number of pixels to skip (kinds 1 and 4) or to fill with the byte that follows (kind 3). In kinds 1 and 4 a count of 0 ends the frame.

## Open questions and notes

- This page rests on one reader, the one in ScummVM.
- The ending `.ap` is the one of the archives in ScummVM's list for Noctropolis. The names in the two older games were not looked up.

## Sources

- Date and maker: <https://en.wikipedia.org/wiki/Martian_Memorandum>, <https://en.wikipedia.org/wiki/Amazon:_Guardians_of_Eden>
- [`noctropolis_resources.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/noctropolis/noctropolis_resources.cpp), for the file names
- [`files.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/files.cpp)
- [`decompress.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/decompress.cpp)
- [`asurface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/asurface.cpp)
- [`room.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/room.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/animation.cpp)
- [`video.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/access/video.cpp)
