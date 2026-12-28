---
id: anotherroom-gr1
name: "AnotherRoom GR1 picture"
also_known_as: ["GR1", "LUVLLATIO"]
kinds: ["raster"]
extensions: ["gr1"]
mime_types: []
platforms: ["Windows"]
developers: ["AnotherRoom"]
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

# AnotherRoom GR1 picture

A picture with 15 bits per pixel, packed with LZSS, from the visual novel maker AnotherRoom.

## How to recognise it

The file starts with `LUVLLATIO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGR1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/AnotherRoom/ImageGR1.cs): header and packing

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for AnotherRoom as the maker. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 9 | `LUVLLATIO` |
| 0x09 | 19 | not known |
| 0x1C | 4 | width |
| 0x20 | 4 | height |
| 0x24 | | packed pixels |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

Each pixel has 2 bytes: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14. The bottom row comes first. The rows have no padding.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGR1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/AnotherRoom/ImageGR1.cs)
