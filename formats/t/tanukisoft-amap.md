---
id: tanukisoft-amap
name: "TanukiSoft AMAP mask"
also_known_as: ["AMAP"]
kinds: ["raster"]
extensions: ["af"]
mime_types: []
platforms: ["Windows"]
developers: ["TanukiSoft"]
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

# TanukiSoft AMAP mask

A packed 8-bit grey picture from visual novels of the Japanese maker TanukiSoft.

## How to recognise it

The file starts with `AMAP`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TanukiSoft/ImageAF.cs)

## Samples

None recorded yet.

## Original software

No program or game that could be linked was found. archive.org was searched for the maker.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `AMAP` |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 8 | not known |
| 0x10 | 4 | length after unpacking |
| 0x14 | | packed pixels |

Numbers have the low byte first. The pixels are one grey byte each.

LZSS with a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the first is the low 8 bits of the place in the window, and the upper half of the second is the high 4 bits. The lower half gives the length backwards: 15 means 3 bytes and 0 means 18.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TanukiSoft/ImageAF.cs)
