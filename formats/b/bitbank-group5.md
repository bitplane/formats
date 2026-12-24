---
id: bitbank-group5
name: "BitBank Group5 image"
also_known_as: ["G5", "Group5", "BB_BITMAP"]
kinds: ["raster"]
extensions: ["g5", "h"]
mime_types: []
platforms: ["Arduino", "Linux", "macOS", "Windows"]
developers: ["BitBank Software"]
first_released: "2024"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# BitBank Group5 image

A small picture format for e-paper and other one-bit screens driven by microcontrollers. Its author, Larry Bank, simplified fax compression ([CCITT Group 4](../c/ccitt-group-4.md)) so that a processor with little memory can unpack a picture row by row. It holds one or two bits for each pixel. The converter writes a binary file or a C header to compile into a program, and the same packing is used for fonts.

## How to recognise it

The first two bytes are `BF BB` (one bit per pixel) or `B2 BB` (two bits). A C header has the same bytes as text.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `BF BB` | one bit per pixel | Group5.h |
| `B2 BB` | two bits per pixel, as two pictures | Group5.h, main.cpp |
| `FF BB`, `F2 BB` | not pictures but fonts, normal and small, with the same packing for each letter | Group5.h |

## What opens it

| Program | What it does |
|---|---|
| g5_imageconvert | the author's converter, turns BMP and other pictures into G5 |
| bb_epaper and OneBitDisplay | the author's screen libraries, which unpack G5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [g5_imageconvert, `Group5.h`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/Group5.h): signatures, headers of pictures and fonts, limits
- [g5_imageconvert, `g5dec.inl`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/g5dec.inl) and [`g5enc.inl`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/g5enc.inl): unpacking and packing
- [g5_imageconvert, `main.cpp`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/main.cpp): how two-bit pictures are split, and which colours the values stand for
- [g5_imageconvert, README](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/README.md): purpose and an example with sizes
- [Larry Bank, "How to prepare graphics for E-Ink", 2025](https://bitbanksoftware.blogspot.com/2025/02/how-to-prepare-graphics-for-eink.html): the thinking behind it

## Samples

None recorded yet.

## Original software

- [g5_imageconvert](https://github.com/bitbank2/g5_imageconvert), open source

## Related formats

- [CCITT Group 4](../c/ccitt-group-4.md): the fax method it comes from

## Technical specification

**Header**, 8 bytes, low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | BBBF or BBB2, see above |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | size of the packed data |

The size has 16 bits, so a picture can't take more than 65,535 bytes.

**Packing.** Rows run from top to bottom and are described by the places where the colour changes, compared with the row above. Codes are read from the high bit down. Rows follow each other without filling, and there is no end mark. The row above the first one counts as all white. Every row starts with white; in the unpacked picture a white pixel is 1 and a black one 0.

| Code | Meaning |
|---|---|
| `1` | the colour changes at the same column as in the row above |
| `011`, `010` | 1 pixel further right, 1 further left |
| `000011`, `000010` | 2 further right, 2 further left |
| `0000011`, `0000010` | 3 further right, 3 further left |
| `0001` | pass: skip two changes of the row above |
| `001` | horizontal: two run lengths follow |

These are the codes of fax Group 4. The horizontal code is different. It doesn't use the fax tables of run lengths but two bits that say how the lengths are written: 00 short and short, 01 short and long, 10 long and short, 11 long and long. A short length has 3 bits (0 to 7). A long one has as many bits as are needed to write the width, for example 9 for 320. The first length counts from the last change, or from column 0 at the start of a row.

The library allows 512 changes in a row, or 32 on AVR processors.

**Two bits per pixel.** The data is one packed picture of double height: first all rows with the low bit of each pixel, then all rows with the high bit. The first row of the second half is compared with the last row of the first half. The file doesn't say what the four values mean. The converter uses 0 black, 1 white, 2 yellow and 3 red for colour screens, and 0 (dark) to 3 (light) for grey ones.

## Open questions and notes

- For a width that isn't a multiple of 8, the converter leaves the last pixels of a two-bit row in the low bits of the last byte. This is our reading of `main.cpp`, not something its author states.

## Sources

- [g5_imageconvert, `Group5.h`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/Group5.h)
- [g5_imageconvert, `g5dec.inl`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/g5dec.inl)
- [`g5enc.inl`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/g5enc.inl)
- [g5_imageconvert, `main.cpp`](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/main.cpp)
- [g5_imageconvert, README](https://github.com/bitbank2/g5_imageconvert/blob/611f578213653549c9068f3c43c41b102feb5fcd/README.md)
- [Larry Bank, "How to prepare graphics for E-Ink", 2025](https://bitbanksoftware.blogspot.com/2025/02/how-to-prepare-graphics-for-eink.html)
