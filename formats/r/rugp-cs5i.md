---
id: rugp-cs5i
name: "rUGP CS5i picture"
also_known_as: ["S5I"]
kinds: ["raster"]
extensions: ["s5i"]
mime_types: []
platforms: ["Windows"]
developers: ["relic", "âge"]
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

# rUGP CS5i picture

An uncompressed 32-bit picture of rUGP (relic Unified Game Platform), the visual novel system used by the Japanese maker âge.

## How to recognise it

Picture files begin with A4 CB F6 29, like all single objects of this system. The class name `CS5i` follows a few bytes later.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [VisualNoveltools](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageS5I.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ImageS5I.cs)
- [VisualNoveltools, `rip_image.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py): more fields, with checks
- [chinesize, `s5i.cpp`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Rugp/alterdec/src2/s5i.cpp): the length of the header

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [rUGP CRip picture](../r/rugp-crip.md) and [rUGP CRip007 and Cr6Ti picture](../r/rugp-crip007.md): the packed pictures

## Technical specification

The start of a file is described at [rUGP CRip picture](../r/rugp-crip.md). The object follows, with the low byte of numbers first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | version |
| 0x04 | 4 | x, y, 2 bytes each |
| 0x08 | 4 | width, height, 2 bytes each |
| 0x0C | 4 | width, height of the visible part, 2 bytes each |
| 0x10 | 4 | bytes per row |
| 0x14 | 4 | length of the pixels; missing if the version of the class is 0 |

A pixel is blue, green, red, alpha.

## Open questions and notes

- The readers differ on the order of the rows. VisualNoveltools takes the bottom row first, GARbro the top row.

## Sources

- Date: no source
- [GARbro, `ImageS5I.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ImageS5I.cs)
- [VisualNoveltools, `rip_image.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py)
- [chinesize, `s5i.cpp`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Rugp/alterdec/src2/s5i.cpp)
