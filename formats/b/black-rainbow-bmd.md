---
id: black-rainbow-bmd
name: "Black Rainbow BMD"
also_known_as: []
kinds: ["raster"]
extensions: ["bmd"]
mime_types: []
platforms: ["Windows"]
developers: ["Black Rainbow"]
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

# Black Rainbow BMD

Pictures with 32 bits a pixel, packed with LZSS, from visual novels by Black Rainbow.

## How to recognise it

Starts with `_BMD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBMD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlackRainbow/ImageBMD.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and the web for its site; neither had a visual novel by it.

## Related formats

None known.

## Technical specification

Little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `_BMD` |
| 4 | packed size |
| 8 | width |
| 12 | height |
| 16 | not 0 if the transparency counts |
| 20 | packed pixels |

The packing is LZSS with a window of 4,096 bytes filled with zeroes, writing from 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window, then its high 4 bits in the upper half and the length less 3 in the lower half.

Pixels are blue, green, red, transparency, top row first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageBMD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlackRainbow/ImageBMD.cs)
