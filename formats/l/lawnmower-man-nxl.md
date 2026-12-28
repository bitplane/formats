---
id: lawnmower-man-nxl
name: "NXL video (The Lawnmower Man)"
also_known_as: ["NXL1", "NXL2"]
kinds: ["animation"]
extensions: ["nxl"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["The Sales Curve"]
first_released: "<=1994"
date_basis: "sourced limit: the dates of the files on the disc, January 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# NXL video (The Lawnmower Man)

The films of The Lawnmower Man on CD-ROM. The pictures aren't packed. They are small rectangles that are put into the last picture, often drawn twice as wide or high, and in 256 colours they have the order of the VGA card's four planes.

## How to recognise it

The first byte is 1, and `NXL1` or `NXL2` stands at offset 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/nxl.rs`: a reader

## Samples

- On the disc below: `CONTINUE.NXL` (1,316,032 bytes), `INTRO.NXL` (36,812,096 bytes), `CREDITS.NXL`, `END.NXL`, `MBANX/ACCESS.NXL` and others

## Original software

- [The Lawnmower Man](https://archive.org/details/TheLawnmowerManMSDOS), DOS, image of the CD
- [The Lawnmower Man](https://archive.org/details/the-lawnmower-man-r-2), image of a CD with the same files

Neither was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the high byte first, except the colours of the Macintosh. The file is a row of parts with a head of 64 bytes. The first 16 are the same in all:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind |
| 1 | 3 | in the first part the byte at 1 is a variant, 0x14 on the Macintosh |
| 4 | 4 | size of the part with its head |
| 8 | 4 | number of the part |
| 12 | 4 | time in 60ths of a second |

**Kind 1,** the first part, 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 16 | 4 | `NXL1` or `NXL2` |
| 20 | 2 | width, up to 640 |
| 22 | 2 | height, up to 480 |
| 24 | 2 | bits of a pixel d, 1 to 8 |
| 26 | 8 | unknown |
| 34 | 4 | samples in a second |
| 38 | 26 | unknown |

**Kind 4,** sound: samples in a second (2 bytes at 16), number of samples (2 bytes at 18). From 64 on the samples, 8 bits without a sign, one channel.

**Kind 0xFF** ends the film.

**Kind 3,** picture:

| Offset | Size | Meaning |
|---|---|---|
| 16 | 2 | width of the rectangle |
| 18 | 2 | height |
| 20 | 2 | left column |
| 22 | 2 | top row |
| 24 | 1 | enlargement: 0 none, 1 twice as wide, 2 twice as high, 3 both, 4 every second row only |
| 25 | 1 | flags, unknown |
| 26 | 2 | number of colours |
| 28 | 4 | size of the pixels. With 8 bits it can be too large; then width × height counts |
| 32 | 32 | unknown |

From 64 on come 3 × 2<sup>d</sup> bytes of palette and the pixels. With the enlargement 4 the rows are put 2 apart, and the rows between them stay as they were. The reader leaves out pictures of 64 × 64 pixels at 0, 0; it doesn't say what they are. Pictures without a width only have a palette.

*Palette:* red, green, blue up to 63. For `0x14` with 8 bits each colour is a number of 2 bytes, **low** byte first, with red in the lowest 5 bits, then green, then blue. The pixels follow right after these 512 bytes, and 256 bytes that aren't used come after the pixels.

*Pixels with less than 8 bits:* each row has d planes one after another, the lowest bit first, (width + 7) / 8 bytes each. The highest bit of a byte is the left pixel.

*Pixels with 8 bits:* a byte each. For `0x14` they stand in their normal order. In the others a row is divided:

| Enlargement | Order in a row |
|---|---|
| 0, 2 | first the pixels of the columns 0, 4, 8 …, then 1, 5, 9 …, then 2, 6, 10 …, then 3, 7, 11 … |
| 1 | first the pixels 0, 2, 4 …, then 1, 3, 5 …. Each is drawn twice |

## Open questions and notes

- The enlargements 3 and 4 aren't handled by the reader for 8 bits outside the Macintosh.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: [the file list of the disc](https://archive.org/details/TheLawnmowerManMSDOS)
- Maker: [Wikipedia: The Lawnmower Man](https://en.wikipedia.org/wiki/The_Lawnmower_Man_%28video_game%29)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
