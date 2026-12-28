---
id: kaas-pic
name: "KAAS engine picture"
also_known_as: ["PIC", "PIC/KAAS"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["KAAS"]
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

# KAAS engine picture

Packed pictures with 24 bits per pixel from the KAAS engine for Japanese visual novels. There are three ways of packing and one of scrambling. The files have no ending of their own.

## How to recognise it

There is no signature. The first byte is 5, 6, 8 or 9.

## Versions and variants

| First byte | Pixels |
|---|---|
| 5 | packed byte by byte |
| 6 | scrambled, not packed |
| 8 | packed pixel by pixel |
| 9 | as 8, with runs of plain pixels |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all four kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKAAS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaas/ImageKAAS.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games by KAAS, and the old copies of the maker's site show no program.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | kind |
| 0x01 | 1 | key, for kind 6 |
| 0x02 | 2 | width |
| 0x04 | 2 | height |
| 0x06 | 2 | not used by GARbro |
| 0x08 | 4 | size of part 1 |
| 0x0C | 4 | size of part 2 |
| 0x10 | 2 | not used by GARbro |
| 0x12 | | part 1, part 2 and, up to the end of the file, part 3 |

A pixel is blue, green, red, top row first.

**Kind 6.** The pixels stand at 0x12. From byte n a number is taken away that comes from a fixed table, at the place (key mod 64) + (n mod 256). The table stands in GARbro's source.

**Kinds 5, 8 and 9.** Part 1 has the codes, two bits each, from the lowest bit up. Part 2 has the bytes. Part 3 has extra groups of four bits, low half of a byte first. A distance counts back from the current place.

| Code | Kind 5 (bytes) | Kinds 8 and 9 (pixels) |
|---|---|---|
| 0 | one plain byte | kind 8: one plain pixel. Kind 9: two more bits of part 1 plus 1 say how many plain pixels follow |
| 1 | distance = a byte + 2; length = a group + 2 | a number of 12 bits, a byte with a group above it: low 10 bits + 1 = distance, high 2 bits + 1 = length |
| 2 | a number of 16 bits: low 12 bits + 2 = distance, high 4 bits + 2 = length; the number 0 is the end | a number of 16 bits: low 14 bits + 1 = distance, high 2 bits + 1 = length |
| 3 | distance = a byte with a group above it, + 2; length = the next byte + 18 | a number of 20 bits, two bytes with a group above them: low 14 bits + 1 = distance, high 6 bits + 5 = length; the number 0 is the end |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageKAAS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaas/ImageKAAS.cs)
