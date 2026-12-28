---
id: ponytail-nmi
name: "Ponytail Soft NMI picture"
also_known_as: ["NMI", "TSZ", "TCZ"]
kinds: ["raster"]
extensions: ["tsz", "tcz"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Ponytail Soft"]
first_released: "<=1993"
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

# Ponytail Soft NMI picture

A picture with 16 colours from PC-98 games of Ponytail Soft. There are two versions with different packing.

## How to recognise it

The file starts with `NMI ` (with a space). The version follows as text: `2.05` or `2.5` and a zero.

## Versions and variants

| Version | Ending | Unit of the packing |
|---|---|---|
| 2.05 | `.tsz` | 4 pixels in four planes |
| 2.5 | `.tcz` | 2 pixels in one byte |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTSZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ponytail/ImageTSZ.cs): version 2.05, the bit reader and the palette, with the date
- [GARbro, `ImageTCZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ponytail/ImageTCZ.cs): version 2.5

## Samples

None recorded yet.

## Original software

- [Yougen Doumu](https://archive.org/details/yougen-doumu) (Ponytail Soft, 13 April 1993, NEC PC-98)
- [Ginga Yuukyou Densetsu RC Tobacker](https://archive.org/details/rc-tobacker-pc98) (Ponytail Soft, 10 August 1995, NEC PC-98)

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `NMI ` |
| 0x04 | 4 | `2.05`, or `2.5` and a zero |
| 0x08 | 2 | version 2.5: x position, with sign |
| 0x0A | 2 | version 2.5: y position, with sign |
| 0x0C | 2 | width: in units of 4 pixels in version 2.05, in pixels in version 2.5 |
| 0x0E | 2 | height |
| 0x10 | 48 | 16 colours: red, green, blue, one byte each, 0 to 15 |
| 0x40 | | packed picture |

In version 2.05 the use of the 4 bytes at 0x08 isn't known. In version 2.5 the height is 400 at most.

**Bits.** They come in words of 2 bytes, low byte first, and are used from the highest bit down. The next word is read only when a bit of it is needed. Version 2.05 also has whole bytes in the data. They are read from the place after the last word that was read.

**Lengths.** A 0 bit means 1. Otherwise count the 1 bits up to the next 0. With n of them, n more bits follow as a number, and the length is 2^n plus that number.

Both versions go down the picture column by column, from the left. A column is one unit wide.

**Version 2.05.** A unit is a number of 2 bytes with 4 pixels. Its lowest 4 bits are plane 0, the next 4 plane 1, and so on. Plane 0 is the lowest bit of the colour number. In each group of 4 bits the highest bit is the left pixel. Count the 1 bits up to the next 0:

| 1 bits | Meaning |
|---|---|
| 0 | a length, then 4 bits: copy from the column before, beginning at this row plus the number minus 8 |
| 1 | a length, then a whole byte: the same with the byte minus 128 |
| 2 | a new unit: two whole bytes, the low one first |
| 3 | a length, then 4 bits: copy from the same column, beginning at this row plus the number minus 16, so 16 to 1 rows up |
| 4 | a whole byte. Take the unit to the left in the same row. The upper 4 bits mark pixels, the highest one the left pixel. Marked pixels get the colour in the lower 4 bits |

The lengths count units. The column before the first one counts as all zero.

**Version 2.5.** A unit is one byte with 2 pixels, the left one in the upper 4 bits. The unpacker keeps 16 columns in a ring, with room for 400 rows each, one after the other. At the start all of it is zero.

A first bit of 1 is a copy. The bits after it say from where:

| Bits | Column | Row |
|---|---|---|
| 0, then 4 bits | 1 to the left | this row plus one of −16, −8, −6, −4, −3, −2, −1, 0, 1, 2, 3, 4, 6, 8, 10, 16 |
| 10, then 2 bits | the same | this row plus the number minus 4, so 4 to 1 rows up |
| 110, then 3 bits | 2 to the left | this row plus the number minus 4 |
| 1110, then 3 bits | 4 to the left | the same |
| 1111, then 3 bits | 8 to the left | the same |

Then a length follows. The copy has one unit more than that.

A first bit of 0 is a new unit. It starts as the unit two places back in the column. Then a bit follows: if it is 1, 4 bits with a new left pixel follow. Then one more bit: if it is 1, 4 bits with a new right pixel follow.

At the top of a column "two places back" means the last two places in the room of the column before, rows 398 and 399. In a picture with fewer than 400 rows these are not part of the picture. Above the columns 0, 16, 32 and so on, the two places always hold 3.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro for version 2.05. Its reader for version 2.5 names no game.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageTSZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ponytail/ImageTSZ.cs)
- [GARbro, `ImageTCZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ponytail/ImageTCZ.cs)
