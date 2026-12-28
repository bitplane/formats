---
id: dac-dgc
name: "DAC DGC picture"
also_known_as: ["DGC"]
kinds: ["raster"]
extensions: ["dgc"]
mime_types: []
platforms: ["Windows"]
developers: ["DAC"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# DAC DGC picture

A picture without loss from visual novels that use the DAC engine. It stands in the engine's `.dpk` archives.

## How to recognise it

Starts with `DGC` and a zero byte.

## Versions and variants

| Flag, in the highest byte of the u32 at 4 | Meaning |
|---|---|
| 2 | the colours are stored in tables, and the rows hold indexes |
| 4 | an alpha channel follows |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [exdpk](http://asmodean.reverse.net/pages/exdpk.html) | unpacks the archives and converts the pictures (the site is gone) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDGC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Dac/ImageDGC.cs)
- [asmodean, exdpk](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exdpk.html) (archived): a tool with source, which has a decoder of its own
- [Crass, `DAC.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/DAC/DAC.cpp): describes the header; its decoder is not finished, and the plug-in saves the file as it is

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Yumemiru Tsuki no Lunalutia, which [GARbro's list](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names, and for the games on the page of [exdpk](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exdpk.html), such as Hakugin no Karu (2010) and Shiromiko (2012), without a result. The address of a site of DAC was not found.

## Related formats

None known.

## Technical specification

Low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DGC`, 0 |
| 4 | 3 | largest number of colours in a table |
| 7 | 1 | flags, see above |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | | the pixels, B, G, R |

The rows go from the top down. A row starts with an i16:

| Value | Row |
|---|---|
| 0 | the pixels as they are |
| more than 0 | packed; the value is the length |
| less than 0 | a copy of an earlier row; the value says how many rows further up |

**Packed, no table (flag 2 not set).** u16 values *c*:

- highest bit set: copy (*c* and 63) + 1 pixels; the distance in pixels is the value with its sign, shifted right by 6. It is negative, and -1 is the pixel just before;
- highest bit not set: the number of pixels is *c* and 1FFF (hex). With bit 14 set, one colour follows and is repeated; otherwise that many colours follow.

**Table with up to 256 colours** (by the largest number at 4). There is one table, before the first row: a byte with the number of colours less 1, then the colours. In a packed row:

- a byte that is not 0 is a number of pixels, and the index of their colour follows;
- 0 is followed by a byte *v*. Below 128, *v* + 2 indexes follow as they are. Otherwise *v* and the next byte are one number with the high byte first: the lower 6 bits + 4 are the number of pixels to copy, the rest is the distance, negative as above.

**Table with more colours.** The rows come in groups, each with a table of its own. A group starts with a u16, the number of colours less 1, then the colours, then a u16 with the number of the row after its last one. If a group has 256 colours or fewer, its rows are packed as above. Otherwise a row works as without a table, but holds indexes. Bit 13 of *c* says that an index is one byte and not two, and a copy has (*c* and 63) + 2 pixels.

**Alpha.** With flag 4, one byte for each pixel follows all the colours, in rows that are packed like those with a small table, but with the values themselves in place of indexes.

## Open questions and notes

- The lowest flag (1) is set in some files, or Crass expects it to be: its unfinished decoder only unpacks rows when it is set. GARbro and exdpk do not look at it.

## Sources

- Date: the Crass plug-in is from 2009; exdpk is from 2010 and names products from June 2010 on
- [GARbro, `ImageDGC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Dac/ImageDGC.cs)
- [asmodean, exdpk](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exdpk.html)
- [Crass, `DAC.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/DAC/DAC.cpp)
