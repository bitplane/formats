---
id: caramel-box-fcb
name: "Caramel BOX FCB (fcb1)"
also_known_as: ["FCB1", "F&C fcb1"]
kinds: ["raster"]
extensions: ["fcb"]
mime_types: []
platforms: ["Windows"]
developers: ["Caramel BOX"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Caramel BOX FCB (fcb1)

Pictures with 32 bits a pixel from visual novels by the Japanese maker Caramel BOX. A pixel is a small difference to its neighbour, written with 1 to 5 bytes. The result is packed once more.

## How to recognise it

Starts with `fcb1`.

## Versions and variants

| Method | Second packing |
|---|---|
| 0 | the maker's own, marked `tZ` |
| 1 | zlib |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both methods |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |
| [fcb2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exarc4.html) | asmodean's tool, with source; turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFCB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CaramelBox/ImageFCB.cs): header and pixels
- [GARbro, `ArcARC4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CaramelBox/ArcARC4.cs): the `tZ` packing
- [Crass, `CaramelBox.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CaramelBox/CaramelBox.cpp): a second reader for both
- [exarc4 by asmodean](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exarc4.html): a page with a list of games and their release dates. It gives F&C as the maker of the picture format

## Samples

None recorded yet.

## Original software

- [Shamana Shamana, trial](https://archive.org/details/shamana_trial), Caramel BOX, April 2004, for Windows. Whether it holds files of this kind was not checked

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian, 4 bytes each, if nothing else is said.

| Offset | Meaning |
|---|---|
| 0 | `fcb1` |
| 4 | width |
| 8 | height |
| 12 | method |
| 16 | method 0: the `tZ` data |
| 20 | method 1: unpacked size, big-endian |
| 28 | method 1: the zlib stream |

### Pixels

Each pixel has one code. It gives a difference to the pixel on the left; for the first pixel of a row, to the first pixel of the row above. The first pixel of all starts from red, green and blue 80 hex and alpha FF hex. The top row comes first.

A code has up to four numbers a, b, c and d. Green grows by a, blue by a + b, red by a + c and alpha by d. In the table, "3 bits - 4" is a number of 3 bits from which 4 is taken away.

| First bits | Bytes | a | b | c | d |
|---|---|---|---|---|---|
| `0` | 1 | 3 bits - 4 | 2 bits - 2 | 2 bits - 2 | |
| `10` | 2 | 6 bits - 32 | 4 bits - 8 | 4 bits - 8 | |
| `110` | 3 | 8 bits - 128 | 6 bits - 32 | 7 bits - 64 | |
| `1110` | 3 | 6 bits - 32 | 4 bits - 8 | 4 bits - 8 | 6 bits - 32 |
| `11110` | 4 | 7 bits - 64 | 6 bits - 32 | 6 bits - 32 | 8 bits - 128 |
| the byte FE | 4 | 8 bits - 128 | 8 bits - 128 | 8 bits - 128 | |
| any other `11111` | 5 | 8 bits - 128 | 8 bits - 128 | 8 bits - 128 | 8 bits - 128 |

### The `tZ` packing

`tZ` and the unpacked size (4 bytes) are followed by blocks. A block has four numbers of 2 bytes: its kind (`St` plain, `Zt` packed), its packed size, its unpacked size and the start value of a key. The data of a block is scrambled in words of 2 bytes. The key is a number of 32 bits. For each word it first becomes key × 1336793 + 4021, and then its upper half is taken away from the word. The start value is also a checksum of the unpacked block (from Crass).

In a packed block the first byte of each item says what it is:

| First byte | Item |
|---|---|
| 0 | end |
| highest bit 0 | that many plain bytes follow |
| `10`, 4 bits, 2 bits | a copy: distance less 1, length less 2 |
| `110`, then 13 bits | a copy: 10 bits distance less 1, 3 bits length less 3 |
| `111`, then 21 bits | a copy: 15 bits distance less 1, 6 bits length less 4 |

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageFCB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CaramelBox/ImageFCB.cs)
- [GARbro, `ArcARC4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CaramelBox/ArcARC4.cs)
- [Crass, `CaramelBox.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CaramelBox/CaramelBox.cpp)
- [exarc4 by asmodean](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exarc4.html)
