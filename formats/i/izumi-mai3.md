---
id: izumi-mai3
name: "Izumi MAI03 picture"
also_known_as: ["MAI03", "MI3"]
kinds: ["raster"]
extensions: ["mi3"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Izumi"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Izumi MAI03 picture

A picture with 16 colours for the PC-98, by the maker of [Izumi MAI2 picture](../i/izumi-mai2.md). It codes groups of four pixels, each as a copy or as four places in lists of colours.

## How to recognise it

The file starts with `MAI03` and the byte 1A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMAI3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Izumi/ImageMAI3.cs): header and packing

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games by Izumi for the PC-98.

## Related formats

- [Izumi MAI2 picture](../i/izumi-mai2.md): the earlier format

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `MAI03`, 1A |
| 0x06 | not known |
| 0x08 | width ÷ 8 |
| 0x0A | height |
| 0x0C | bits 0 to 14: where the data start; bit 15: a palette of 24 bytes stands there first |

The palette has 16 colours of red, green and blue with 4 bits each, read from the highest bit on. Without a palette GARbro shows 16 greys.

**Packing.** The bits are read from the lowest one of each byte. The picture is made of columns that are 4 pixels wide, from left to right, each from top to bottom. A unit is 4 pixels side by side. It starts with one bit.

**1 = new pixels.** Each of the four pixels is the number of zeros before a 1; after 15 zeros the 1 is left out. The number is a place in a list. There is one list for each colour that can stand before. For the first pixel of a unit, that is the last pixel of the unit to the left. At the start the list for colour a is a, a − 1, a − 2 and so on, modulo 16. The colour found moves to the front of its list.

**0 = copy.** First the column:

| Bits | Column |
|---|---|
| 1 | the same |
| 01 | one to the left |
| 00 | two to the left |

If it is the same column, only a way up can follow. If it is another one, a bit 1 means up, 01 means the same row, and 00 means down. Then the number of rows:

| Bits | Up | Down |
|---|---|---|
| 1 | 1 | 2 |
| 01 | 2 | 4 |
| 001 | 4 | 8 |
| 0001 | 8 | 16 (the bits are 000) |
| 0000 | 16 | |

Last comes the length. Count the zeros before a 1; after 8 zeros the 1 is left out. With n zeros, n bits follow, the highest first. The number of units is 2^n + these bits + 1.

The top row comes first.

## Open questions and notes

- For "one row up", GARbro always copies from the same column, also after the bits for another column. The other ways up keep the column. It isn't clear whether this is meant.
- GARbro has room for 432 rows only.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageMAI3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Izumi/ImageMAI3.cs)
