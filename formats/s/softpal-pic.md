---
id: softpal-pic
name: "Softpal PIC picture"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Softpal"]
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

# Softpal PIC picture

A packed picture of the Japanese visual novel engine of Softpal, made of blocks of 8 x 8 pixels. The files have no ending of their own and no signature.

## How to recognise it

There is no signature. The first 2-byte number is 1, 3 or 4, and the two block counts at 0x06 and 0x07, times 8, are at least the width and the height.

## Versions and variants

| Bytes per pixel | Contents |
|---|---|
| 1 | grey |
| 3 | 24-bit colours |
| 4 | 32-bit with alpha |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Softpal/ImagePIC.cs)

## Samples

None recorded yet.

## Original software

- [Nanatsuiro Drops Pure!!](https://archive.org/details/nanatsuiro-drops-pure-japan-shokai-genteiban-ps2), PlayStation 2, Japan, a game of Softpal's brand Unison Shift for all ages. Whether it has the format is unproven

## Related formats

- [Softpal BPIC picture](../s/softpal-bpic.md) and [Softpal PGD picture](../s/softpal-pgd.md): other pictures of the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | bytes per pixel: 1, 3 or 4 |
| 0x02 | 2 | width |
| 0x04 | 2 | height |
| 0x06 | 1 | blocks across |
| 0x07 | 1 | blocks down |
| 0x08 | 1 each | a control byte for every block |
| | | data of the blocks |

The control bytes start with the top row of blocks, but the data starts with the bottom row of blocks. Inside a block the bottom row of pixels comes first too. Both go from left to right. If the height isn't a multiple of 8, the surplus rows are at the bottom of the picture.

A control byte of 0x80 is a block of zeroes without data (1 and 3 bytes per pixel). With 1 byte per pixel, 0x81 is a block of 0xFF. Any other block starts with one start value for each channel, in the order blue, green, red, or alpha, blue, green, red. Then come 64 differences for the first channel, 64 for the next, and so on. How they are stored is given by the control byte, two bits for each channel, the lowest first. With 1 byte per pixel, the whole byte is this number.

| Value | Differences |
|---|---|
| 0 | signed 2-bit numbers, the highest bits of a byte first |
| 1 | signed 4-bit numbers, the upper half of a byte first |
| 2 | signed 6-bit numbers, four in three bytes: the lower 6 bits of each byte are the first three, and the upper 2 bits of the three bytes together are the fourth, those of the first byte highest |
| 3 | one byte each |

The 64 differences go row by row through the block. They are added from the middle outwards:

- The four pixels in the middle add the start value.
- A pixel on a diagonal adds its neighbour on the diagonal, one step nearer to the middle.
- Of the other pixels, those nearer to the left or right edge add the neighbour beside them, and those nearer to the top or bottom edge add the neighbour above or below, always on the side of the middle.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Softpal/ImagePIC.cs)
