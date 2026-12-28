---
id: egn-bitmap
name: "EGN packed bitmap"
also_known_as: ["EGN"]
kinds: ["raster"]
extensions: ["egn"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# EGN packed bitmap

A packed [BMP](../b/bmp.md) picture from Japanese games. GARbro doesn't say which maker or engine it is from.

## How to recognise it

There is no signature. The first byte, with its bits inverted, has the packing kind in bits 4 to 6 (0 to 3).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows files with packing kind 0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEGN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImageEGN.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

The games and the engine are not known, so there was no program to look for.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

The first byte, with every bit inverted:

| Bits | Meaning |
|---|---|
| 7 | 1 = short header, 0 = long header |
| 4 to 6 | packing kind |
| 0 to 3 | number of a row in the table below |

With the short header, bytes 1 to 3 are the unpacked size, inverted too, high byte first, and the packed data start at 4. With the long header the size is in bytes 4 to 7, not inverted, high byte first, and the data start at 8.

Packing kind 0 is an LZ77 kind. A flag byte, read from the top bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes, high byte first. Its low bits are the distance back from the current place in the output (1 is the byte just before), its high bits plus a fixed number are the length. The row says how:

| Row | Bits for the distance | Added to the length |
|---|---|---|
| 0 | 12 | 3 |
| 1 | 11 | 3 |
| 2 | 10 | 3 |
| 3 | 9 | 3 |
| 4 | 6 | 3 |
| 5 | 5 | 3 |
| 6 | 6 | 2 |
| 7 | 5 | 2 |
| 8 | 8 | 4 |
| 9 | 7 | 4 |

Bytes from before the start of the data count as zero. The result is a whole BMP file.

## Open questions and notes

- GARbro knows kinds 1 to 3 exist, but not how they work.

## Sources

- Date: no source
- [GARbro, `ImageEGN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImageEGN.cs)
