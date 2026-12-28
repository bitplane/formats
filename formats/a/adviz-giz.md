---
id: adviz-giz
name: "ADVIZ GIZ picture"
also_known_as: ["GIZ", "GIZ2", "GIZ3"]
kinds: ["raster"]
extensions: ["giz"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["ADVIZ"]
first_released: "<=1995"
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

# ADVIZ GIZ picture

A picture with 16 colours in four planes, used on the PC-98 by the visual novel engine ADVIZ. There are two versions with the same header and different packing.

## How to recognise it

The file starts with `GIZ2` or `GIZ3`.

## Versions and variants

| Signature | Packing | Palette |
|---|---|---|
| `GIZ2` | runs in each plane | in the file `PLT_TBL.SYS` |
| `GIZ3` | Huffman codes with copies from rows, planes and columns | in the file, or missing |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both; `GIZ2` needs the file with the palettes, `GIZ3` without a palette is shown in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGIZ2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageGIZ2.cs): `GIZ2`
- [GARbro, `ImageGIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageGIZ.cs): `GIZ3`
- [GARbro, `ImageBIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageBIZ.cs): how the palette is found

## Samples

None recorded yet.

## Original software

- [Coin](https://archive.org/details/coin-pc9801), Ange, 30 August 1996, disks for the PC-98: the game that GARbro names for `GIZ3`

It was not opened for this page.

## Related formats

- [ADVIZ BIZ picture](../a/adviz-biz.md): the format with 256 colours; its page says how the palette files work
- [ADVIZ BIZ2 picture](../a/adviz-biz2.md): the format in full colour

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GIZ2` or `GIZ3` |
| 0x04 | 2 | place on the screen, as in screen memory with 80 bytes per row: x = (value mod 80) × 8, y = value ÷ 80 |
| 0x06 | 2 | width ÷ 8 |
| 0x08 | 2 | height |
| 0x0A | 2 | not known |
| 0x0C | 1 | `GIZ2`: the run code R; `GIZ3`: not 0 = a palette follows |
| 0x0D | 1 | not known |
| 0x0E | 1 | planes that are left out: bit 0 = plane 0 and so on |
| 0x0F | 1 | not known |
| 0x10 | | palette (`GIZ3`), then the packed data |

Plane 0 gives the lowest bit of the colour. The highest bit of a byte is the pixel on the left. A palette has 48 bytes: blue, red, green for 16 colours, each from 0 to 15.

**`GIZ2`.** The picture is stored in columns 8 pixels wide, from left to right. In each column the planes follow one another, each from top to bottom with one byte per row. For each byte b, take c = (b − R) mod 256:

| c | Meaning |
|---|---|
| 0, 1 | a run of 00, or of FF; the next byte is the length |
| 2 | the next byte is a plain byte |
| 3 | a run of the next byte; the length follows it |
| 4, 5 | two bytes follow: V and N. The run alternates between V and V turned by 1 bit (4) or 2 bits (5): to the left if N is below 80 hex, else to the right. The length is the lower 7 bits of N, with 0 for 128 |
| 6 | three bytes follow: V, W and N. V and W alternate, N times both |
| 7 and up | b itself is a plain byte |

A length of 0 means 256. The runs stop at the end of the column.

**`GIZ3`.** After the palette comes the Huffman tree. It starts with the length of the tree in 2 bytes, which counts these 2 bytes too. The packed data start right after it. The tree is a list of pairs. A pair is two numbers of 12 bits in 3 bytes: the first is the lower 12 bits of the first two bytes, the second is the upper 4 bits of them with the third byte above. If bit 11 of a number is set, its lowest 8 bits are a code. Otherwise the number leads to another pair: (number − 2) ÷ 2 is the place of that pair's first number, when the single numbers of the list are counted from 0. The last pair of the list is the root. A 0 bit takes the first number of a pair, a 1 bit the second. The bits come from words of 2 bytes, the highest bit first.

The picture is stored in columns 4 pixels wide: the left half of a byte column, then the right half. In each, the planes follow one another from top to bottom. A code below 10 hex gives the 4 pixels of one row. A code from 10 hex up is a copy, and the next code + 2 is the number of rows:

| Code (hex) | Rows are filled with |
|---|---|
| 10, 11 | 0000, 1111 |
| 12, 13 | the pixels 1 row or 2 rows above, which may overlap |
| 14, 15, 16 | the same rows of the plane 1, 2 or 3 before |
| 17 | the same rows of this plane, one column of 4 pixels to the left |
| 18 | the same, two columns to the left |

## Open questions and notes

- The dates in GARbro's source are 1995 for `GIZ2` and 1996 for `GIZ3`.
- GARbro doesn't clear a plane that is left out in `GIZ3`: it keeps what was in memory from an earlier column. It isn't known if this is meant.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGIZ2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageGIZ2.cs)
- [GARbro, `ImageGIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageGIZ.cs)
- [GARbro, `ImageBIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageBIZ.cs)
