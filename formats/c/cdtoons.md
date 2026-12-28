---
id: cdtoons
name: "CDToons video"
also_known_as: ["QkBk"]
kinds: ["video", "animation"]
extensions: ["mov"]
mime_types: []
platforms: []
developers: ["Broderbund"]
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

# CDToons video

A way to store cartoons in a QuickTime film. Instead of whole frames it keeps the drawings themselves: each frame brings new drawings, says how long they will be needed, and lists which of them to show and where. Every pixel is one byte.

## How to recognise it

The video track of a QuickTime film has the code `QkBk`. A frame starts with 00 09, and has 0x0A at offset 35.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | decodes it |
| [ScummVM](https://www.scummvm.org/) | plays it in games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`cdtoons.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdtoons.c)
- ScummVM, [`cdtoons.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/image/codecs/cdtoons.cpp)

## Samples

None recorded yet.

## Original software

The codec is the file `QB32.QTC`, which came with Broderbund's game Logical Journey of the Zoombinis, version 1.11KR ([ScummVM](https://github.com/scummvm/scummvm/commit/b99f3648690110b4655e907589741701a35ead12)). Other versions of the game:

- [Logical Journey of the Zoombinis](https://archive.org/details/logical-journey-of-the-zoombinis) (1996)
- [Version 1.0BR](https://archive.org/details/RareZoombinis) (1996)

None of them was opened for this page. Whether they have the same codec is not known.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. A rectangle is top, left, bottom, right, 2 bytes each.

**Frame**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 9 |
| 2 | 2 | number of the frame |
| 4 | 2 | frame up to which the blocks are valid |
| 6 | 1 | a hint about the first action |
| 7 | 1 | background colour |
| 8 | 8 | clip rectangle |
| 16 | 8 | rectangle that changes |
| 24 | 4 | flags |
| 28 | 2 | number of new blocks |
| 30 | 2 | place of the first block, from the start of the frame |
| 32 | 2 | highest number of a block |
| 34 | 1 | number of actions |
| 35 | 1 | size of an action: 10 |
| 36 | 2 | number of the palette block, or 0 |
| 38 | 2 | not 0: this palette is already set |
| 40 | 2 | unused |
| 42 | 2 | revision of the same frame |
| 44 | 10 each | the actions: number of a block (2), rectangle (8) |

An action draws the block with its left top corner at that of the rectangle. An action whose right side is 0 is left out.

**Block**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number |
| 2 | 2 | type: 1 palette, 2 picture |
| 4 | 4 | size, with these 14 bytes |
| 8 | 2 | first frame that uses it |
| 10 | 2 | last frame |
| 12 | 2 | not needed |
| 14 | | the data |

*Palette*: 256 colours of 6 bytes, with 2 bytes each for red, green and blue. The readers use only the upper byte. Colour 0 is see-through.

*Picture*: height (2 bytes), width (2), 10 more bytes that the readers skip, then the rows from the top. Every row starts with its size in 2 bytes, not counting these two. Then come runs, as in PackBits but with another count:

| First byte | Meaning |
|---|---|
| 0 to 0x7F | copy (byte + 1) bytes |
| 0x80 to 0xFF | repeat the next byte (byte - 0x7F) times |

Runs of colour 0 are see-through: they leave what is there. Colour 0 in copied bytes is drawn.

**After the blocks** come pieces with a name of 4 letters and a size (4 bytes, with these 8).

| Name | Meaning |
|---|---|
| `Diff` | a number of pictures (2), a clip rectangle (8), then the pictures. If there is one, the actions are not used |
| `XFrm` | which actions belong to the background that is kept: first one, counted from 1 (1), how many (1), rectangle (8) |
| `BckR`, `FrtR` | a count (2) and rectangles to clear |
| `Mrks` | marks for the program |
| `Scal`, `WrMp` | unknown |

A picture in `Diff` has a rectangle (8 bytes), its size with this header of 20 bytes (4), width (2), height (2) and 4 unused bytes. Rows follow as in a picture block.

## Open questions and notes

- FFmpeg clears the frame only if the first action has block number 0, and uses none of the pieces but `Diff`. ScummVM keeps a second picture for the background, as the `XFrm` piece asks.
- FFmpeg drops a block after its last frame. The reader in ScummVM keeps it.
- FFmpeg reads the "already set" value as one byte, ScummVM as two.

## Sources

- Date: no source
- The code `QkBk`: [`isom_tags.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/isom_tags.c)
- [`cdtoons.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdtoons.c), [`cdtoons.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/image/codecs/cdtoons.cpp)
- Maker: [FFmpeg, the change that added the reader](https://github.com/FFmpeg/FFmpeg/commit/732d77dc500e01fb8ca2e11bf0f9836e65a0f3b7), January 2020, and [ScummVM, the change of September 2026](https://github.com/scummvm/scummvm/commit/b99f3648690110b4655e907589741701a35ead12)
