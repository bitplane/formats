---
id: eushully-gp
name: "Eushully GP picture"
also_known_as: ["GP", "GPC"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Eushully"]
first_released: "<=2001"
date_basis: "sourced limit: the game Genrin no Kishougun, which the [list of GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names, came out in April 2001, [Wikipedia](https://en.wikipedia.org/wiki/Eushully)"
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

# Eushully GP picture

The picture of an early game of the Japanese maker Eushully. The pictures lie in an archive of two files, `.gpc` and `.gph`, and have no ending of their own; GARbro made up `.gpcf` for them.

## How to recognise it

There is no signature. The first five bytes are small numbers, see the table below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eushully/ImageGP.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Genrin no Kishougun, the game that the [list of GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names for this format, and one web search was made. The [maker's list of games](https://www.eukleia.co.jp/eushully/eugame_eu.html) was looked at and shows no download of it.

## Related formats

- [Eushully AGF picture](../e/eushully-agf.md): the later picture of the same maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 when an alpha part follows the pixels |
| 1 | 1 | method: 0, 1 or 2 |
| 2 | 1 | bytes in a group of pixels, up to 4 |
| 3 | 1 | pixels in a group, up to 4 |
| 4 | 1 | bits per pixel; 0 stands for 24 |
| 5 | 4 | number of colours in the palette |
| 9 | 2 | width |
| 11 | 2 | height |
| 13 | | data |

Rows go from top to bottom.

- **Method 0:** three bytes for each pixel: red, green, blue. No palette is read.
- **Method 1:** the palette with red, green and blue for each colour, then the numbers of the colours. They come in groups: the bytes of a group make one number, and the first pixel has the lowest bits. A row starts with a new group.
- **Method 2:** the palette, then the numbers of two background colours and the size of the data, four bytes each. When the second colour number is negative, it counts from the end of the palette. After that each row is made of pairs: two bytes with the length of a background run and two bytes with the count of pixels after it. The top bit of the first says that the run has the second background colour. The pixels are groups as in method 1, and each run starts with a new group.

**Alpha part:** width and height again, four bytes each, then pairs of an alpha value and a count until the picture is full.

## Open questions and notes

None recorded yet.

## Sources

- Date: the game Genrin no Kishougun, which the [list of GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names, came out in April 2001, [Wikipedia](https://en.wikipedia.org/wiki/Eushully)
- [GARbro, `ImageGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eushully/ImageGP.cs)
