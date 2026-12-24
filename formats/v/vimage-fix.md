---
id: vimage-fix
name: "Vimage image (FIX)"
also_known_as: ["FIX", "FIXIMAGE"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["fix"]
mime_types: []
platforms: ["Windows"]
developers: ["Rolf Böhm"]
first_released: "<=2013"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Vimage image (FIX)

The image format of Vimage, a program by the map maker Rolf Böhm for shaded relief and other pictures for maps. It holds one or more layers of colour or measured values, from single bits to floating point, with the place of the picture on the map.

## How to recognise it

The first eight bytes are `FIXIMAGE`.

## Versions and variants

The program's handbook describes one form of the file, with "0,0,0,0,0,0,0,3" as the number of the header's generation. It says nothing of the earlier generations.

## What opens it

| Program | What it does |
|---|---|
| Vimage | the program itself, for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vimage handbook, 5th edition](https://www.boehmwanderkarten.de/vimage/vimage_buch_aufl_5.pdf): the header and the number types are in appendix B. In German.

## Samples

None recorded yet.

## Original software

- Vimage, by [Böhm Wanderkarten](https://www.boehmwanderkarten.de/).

## Related formats

- [Vimage Vector Plot Assembler (VPA)](../v/vimage-vpa.md), the drawing format of the same program.

## Technical specification

**Header**, 512 bytes, in fields of 8 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | `FIXIMAGE` |
| 8 | 8 | Version |
| 16 | 8 | Columns |
| 24 | 8 | Rows |
| 32 | 8 | Bands (colour layers) |
| 40 | 8 | Layers, 1 |
| 48 | 8 | Name of the number type |
| 56 | 8 | Standard layer, 1 |
| 64 | 16 | Not used |
| 80 | 8 | Unit of the reference system |
| 88 | 8 | Unit on the map, `MM` |
| 96 | 16 | X and Y of the centre of the south-west pixel |
| 112 | 16 | X and Y of the centre of the north-east pixel |
| 128 | 8 | Colour model: RGB, CMYK, MONO or XY |
| 136 | 8 | Unit of heights, `M` |
| 144 | 16 | Not used |
| 160 | 8 | Value for black |
| 168 | 8 | Value for white |
| 176 | 16 | Scale in X and Y |
| 192 | 48 | Not used |
| 240 | 8 | Generation of the header: 0, 0, 0, 0, 0, 0, 0, 3 |
| 248 | 8 | Length of the header, 512 |
| 256 | 64 | Title |
| 320 | 64 | Note |
| 384 | 128 | Description |

The numbers in the header are 64-bit integers, or the "Currency" type of Visual Basic: a 64-bit integer to be divided by 10,000.

**Pixels** begin at byte 512: band after band, each row by row. The number types:

| Name | Bits | Value |
| --- | --- | --- |
| `VOID` | | No pixels |
| `BINARY` | 1 | 0 or 255 |
| `NONARY` | 3.2 | One of 9 values; ten pixels form a 10-digit number to the base 9, kept in 32 bits |
| `BYTE` | 8 | Unsigned |
| `CHAR` | 16 | Unsigned |
| `SHORT` | 16 | Signed |
| `RELIEF` | 16 | Heights, −10,268 to 10,267: numbers up to ±25,000 are tenths, larger ones go on from ±2,500 in whole steps |
| `TETRABYTE` | 32 | Unsigned |
| `INTEGER` | 32 | Signed |
| `FIXPOINT` | 32 | Integer, to be divided by 10,000 |
| `SINGLE` | 32 | Floating point |
| `OCTYBYTE` | 64 | Unsigned |
| `LONG` | 64 | Signed |
| `CURRENCY` | 64 | Integer, to be divided by 10,000 |
| `DOUBLE` | 64 | Floating point |
| `COMPLEX` | 64 | Two floating point numbers of 32 bits |

The value −9999 stands for an empty pixel. The program counts rows from the bottom: pixel (1, 1) is the lower left corner.

## Open questions and notes

- The handbook doesn't state the byte order, nor clearly which row comes first in the file.
- A short passage earlier in the handbook gives the columns, rows and bands in another order (bytes 16, 32 and 24) than the table in appendix B. The table is used here.
- The handbook describes a program library of 2013; the format itself may be much older.

## Sources

- [Vimage handbook, 5th edition](https://www.boehmwanderkarten.de/vimage/vimage_buch_aufl_5.pdf)
