---
id: antique-gpd
name: "An*tique GPD"
also_known_as: ["GPD"]
kinds: ["raster"]
extensions: ["gpd"]
mime_types: []
platforms: ["Windows"]
developers: ["An*tique"]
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

# An*tique GPD

Pictures from visual novels by An*tique, with a palette or with 24 or 32 bits a pixel, plain or packed with LZSS.

## How to recognise it

Starts with `GPD ` in capitals and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Antique/ImageGPD.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for An*tique as the maker, also in Japanese. The address of the maker's site was not found.

## Related formats

- [Ankh GPD and MSK](ankh-gpd.md): the same ending, another format

## Technical specification

Little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `GPD ` |
| 4 | not known |
| 8 | width |
| 12 | height |
| 16 | number of colours in the palette |
| 20 | bits a pixel: 8, 24 or 32 |
| 24 | palette, only with 8 bits: blue, green, red and an unused byte for each colour |

After that comes the packed size in 4 bytes, and the pixels. If the size is -1, they are plain. If not, they are an LZSS stream: window of 4,096 bytes filled with zeroes, writing from 0xFEE, flag bits from the lowest with 1 for a plain byte, copies in two bytes (12 bits of place, 4 bits of length less 3).

The bottom row comes first and rows have no padding. With 32 bits the fourth byte isn't used.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Antique/ImageGPD.cs)
