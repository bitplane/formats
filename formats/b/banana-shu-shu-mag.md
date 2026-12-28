---
id: banana-shu-shu-mag
name: "BANANA Shu-Shu MAG"
also_known_as: []
kinds: ["raster"]
extensions: ["mag"]
mime_types: []
platforms: ["Windows"]
developers: ["BANANA Shu-Shu"]
first_released: "<=2006"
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

# BANANA Shu-Shu MAG

Pictures with 24 bits a pixel and an optional mask from visual novels by the maker BANANA Shu-Shu. The files give a place on the screen as well as the picture.

## How to recognise it

No signature. The file starts with four 4-byte numbers for the edges of the picture and two zeroes. Other formats with this ending are [MAG by Maki-chan](../m/makichan-graphics.md) and more.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| mag2bmp by asmodean | turned the picture into a BMP; its site is gone |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Banana/ImageMAG.cs)
- [mag2bmp by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/mag2bmp.html): names the maker and two games from 2006, the older from 25 August. The tool came with its source, which agrees with GARbro.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and the web for its site; neither had a game.

## Related formats

None known.

## Technical specification

Little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | left edge |
| 4 | top edge |
| 8 | right edge |
| 12 | bottom edge |
| 16 | 0 |
| 20 | 0 |
| 24 | width of the screen |
| 28 | height of the screen |
| 32 | place of the mask, counted from 36; 0 if there is none |
| 36 | packed pixels |

Pixels and mask are each packed with LZSS: a window of 4,096 bytes filled with zeroes, writing from 0xFEE, flag bits from the lowest with 1 for a plain byte, copies in two bytes (low 8 bits of the place, then its high 4 bits and the length less 3).

In the first row of the unpacked pixels each byte is added to the one three places before. In all other rows each byte is added to the one a row before. Pixels are blue, green, red, and the bottom row comes first. The mask has the size of the screen, one byte for each pixel, bottom row first.

## Open questions and notes

None recorded yet.

## Sources

- Date limit: the archived page of mag2bmp
- [GARbro, `ImageMAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Banana/ImageMAG.cs)
- [mag2bmp by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/mag2bmp.html)
