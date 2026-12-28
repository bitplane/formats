---
id: ankh-gpd
name: "Ankh GPD and MSK"
also_known_as: ["GPD", "MSK"]
kinds: ["raster"]
extensions: ["gpd", "msk"]
mime_types: []
platforms: ["Windows"]
developers: ["Ankh"]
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

# Ankh GPD and MSK

Pictures from visual novels by Ankh, packed with LZSS. GPD files have 24 bits a pixel; MSK files have 8 bits and hold shades of grey.

## How to recognise it

The first four bytes are `gpd` or `msk` in small letters and a zero. [An*tique GPD](../a/antique-gpd.md) has the same ending but starts with `GPD ` in capitals.

## Versions and variants

| Signature | Pixels |
|---|---|
| `gpd` | 24 bits: blue, green, red |
| `msk` | 8 bits, grey |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ankh/ImageGPD.cs) and [`ImageMSK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ankh/ImageMSK.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Blaze of Destiny and Mozu. The address of the maker's site was not found.

## Related formats

- [An*tique GPD](antique-gpd.md): the same ending, another format

## Technical specification

Little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | signature |
| 4 | width |
| 8 | height |
| 12 | 0 in some files; then the pixels start at 16. If it is not 0, the pixels start here |

The pixels are one LZSS stream: window of 4,096 bytes filled with zeroes, writing from 0xFEE, flag bits from the lowest with 1 for a plain byte, copies in two bytes (12 bits of place, 4 bits of length less 3). The bottom row comes first and rows have no padding.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ankh/ImageGPD.cs)
- [`ImageMSK.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ankh/ImageMSK.cs)
