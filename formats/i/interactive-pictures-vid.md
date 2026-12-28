---
id: interactive-pictures-vid
name: "VID video (Interactive Pictures)"
also_known_as: ["EVD", "GVD", "FVD", "IVD"]
kinds: ["animation"]
extensions: ["evd", "gvd", "fvd"]
mime_types: []
platforms: []
developers: ["Interactive Pictures"]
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
needs: ["date", "platform", "samples", "original software"]
---

# VID video (Interactive Pictures)

Films with 256 colours. Each square of 8 × 8 pixels is packed in one of seven ways. The most unusual one gives the pixels in one of 16 orders, such as a spiral or a chessboard, and only tells where the colour changes.

## How to recognise it

The file starts with the letters `VID` and a byte 1. The byte at 12 is 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ivd.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found: it isn't known which programs used the format. The disc [National Lampoon's Blind Date](https://archive.org/details/national-lampoons-blinddate) of a maker with this name has QuickTime films instead.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `VID`, 1 |
| 4 | 4 | number of frames |
| 8 | 4 | unknown |
| 12 | 1 | 8, probably the bits of a pixel |
| 13 | 2 | width, a multiple of 8 up to 320 |
| 15 | 2 | height, a multiple of 8 up to 240 |
| 17 | 1 | unknown |
| 18 | 1 | frames in a second. 0 means 1 |
| 19 | 2 | number of colours |
| 21 | 4 | samples in a second, 0 for no sound |

At 256 stands the palette, red, green, blue up to 63. The frames follow at once:

1. only if the film has sound: size (2 bytes) and samples of 8 bits without a sign, one channel
2. size of the colours in bytes (2) and the colours. They replace the **last** ones of the palette: with 30 bytes these are the colours 246 to 255
3. size of the picture (2) and its data. With 0 nothing changes

**Picture.** The squares of 8 × 8 pixels go from left to right and from top to bottom. Each starts with a byte:

| Byte | Data |
|---|---|
| 0x00 | 64 pixels, row by row |
| 0x01–0x10 | 8 bytes with a bit for each pixel, then colours. The byte tells the order of the pixels, see below. A 1 means that a new colour follows and is used for this pixel, a 0 that the pixel has the last colour |
| 0x80 | 8 bytes with bits and a colour c. A 0 is a pixel with colour c, a 1 a pixel of its own that follows |
| 0x81 | 8 bytes with bits and two colours. 0 is the first, 1 the second |
| 0xFB | 4 colours and 16 bytes with 2 bits for each pixel, the lowest bits of a byte first |
| 0xFD | 16 colours and 32 bytes with 4 bits for each pixel, the lower half of a byte first |
| 0xFF | one colour for all |

No byte is known that leaves a square as it was. In 0x80 and 0x81 each row has a byte, and its highest bit is the left pixel. The eight bytes of 0x01 to 0x10 are read in the same way, but the bits count along the order. The colour that was used last also stays from one such square to the next one; at the start of a picture it is 0.

**The 16 orders:**

| Byte | Order |
|---|---|
| 1 | rows from the top, each from left to right |
| 2 | rows from the top, each from right to left |
| 3 | columns from the left, each from the top down |
| 4 | columns from the left, each from the bottom up |
| 5 | rows from the top, in turn to the right and to the left, the first one to the right |
| 6 | the same, the first one to the left |
| 7 | columns from the left, in turn down and up, the first one down |
| 8 | the same, the first one up |
| 9 | the zigzag of JPEG: diagonals from the top left corner, second pixel to the right of the first |
| 10 | the same, mirrored, from the top right corner |
| 11 | a spiral from the top left corner to the right and inwards |
| 12 | row 0 to the right, row 7 to the left, row 1 to the right, row 6 to the left and so on to the middle |
| 13 | column 0 up, column 7 down, column 1 up, column 6 down and so on to the middle |
| 14 | from the four corners to the middle, see below |
| 15 | chessboard: row by row the pixels whose row + column is even, then those where it is odd |
| 16 | the same column by column |

The order 14, as row × 8 + column: 0, 7, 63, 56, 8, 1, 6, 15, 55, 62, 57, 48, 16, 9, 2, 5, 14, 23, 47, 54, 61, 58, 49, 40, 24, 17, 10, 3, 4, 13, 22, 31, 39, 46, 53, 60, 59, 50, 41, 32, 25, 18, 11, 12, 21, 30, 38, 45, 52, 51, 42, 33, 26, 19, 20, 29, 37, 44, 43, 34, 27, 28, 36, 35.

## Open questions and notes

- The descriptions of the orders 1 to 13, 15 and 16 were compared with the reader's tables by a script. All 64 places agree.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
