---
id: mapl-mi2
name: "Mapl MI2 picture"
also_known_as: ["MI2", "FCG"]
kinds: ["raster"]
extensions: ["mi2", "fcg"]
mime_types: []
platforms: ["Windows"]
developers: ["Mapl"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Mapl MI2 picture

A picture in blocks of 8 × 8 values with 14 ways of packing, from Japanese visual novels of 1998. The header is that of a Windows bitmap without its first 14 bytes.

## How to recognise it

There is no signature. The file starts with the number 40 in 4 bytes, and the depth at offset 0x0E is 8 or 24.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMI2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mapl/ImageMI2.cs): header and all ways of packing

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The maker's site was not found.

## Related formats

- [BMP](../b/bmp.md): where the header comes from

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 40, the length of this header |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0E | 2 | bits per pixel, 8 or 24 |
| 0x20 | 4 | number of colours, 0 = 256 |
| 0x28 | | with 8 bits: palette of blue, green, red and an unused byte |

GARbro doesn't use the other fields; they are likely those of a [Windows bitmap](../b/bmp.md).

**Order.** With 24 bits the picture has three parts: all blue values, all green ones, all red ones. A part is a series of blocks of 8 × 8 values. The bottom row of blocks comes first, each row from left to right. In a block the bottom row comes first too.

**Packing.** Each block starts with a control byte. "Values" are one byte each. "New" means a byte of its own, which follows after the masks or codes, in order.

| Control | What follows |
|---|---|
| 0 | 64 plain values |
| 1 | one value for the whole block |
| 2 | a value; 8 bytes of mask, one per row, highest bit first: 1 = the value, 0 = new |
| 3 | two values; 8 bytes of mask in the same order: 0 = the first value, 1 = the second |
| 4 | three values; 16 bytes with codes of 2 bits: 0 = new, 1 to 3 = first to third value |
| 5 | four values; 16 bytes with codes of 2 bits: 0 to 3 = first to fourth value |
| 6 | a count; that many values; 24 bytes with codes of 3 bits: 0 = new, 1 and up = first value and up |
| 7 | a count; that many values; 32 bytes with codes of 4 bits: 0 = new, 1 and up = first value and up |
| 8 to 13 | like 2 to 7, but see below |

All codes are read from the highest bits down.

With 8 to 13, GARbro skips one byte after each row of the block and then doubles all values of the block.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- What the skipped bytes of ways 8 to 13 mean isn't known. As all values are doubled, they may hold the 8 lost low bits of the row; that is a guess of ours.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageMI2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mapl/ImageMI2.cs)
