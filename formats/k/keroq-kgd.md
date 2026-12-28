---
id: keroq-kgd
name: "KeroQ KGD picture"
also_known_as: ["KGD"]
kinds: ["raster"]
extensions: ["kgd"]
mime_types: []
platforms: ["Windows"]
developers: ["KeroQ"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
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

# KeroQ KGD picture

A PNG file in another wrapping, from the visual novel maker KeroQ. The packed pixels are those of a PNG file, but with red and blue swapped.

## How to recognise it

The file starts with the byte 89 hex and `KGD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | builds a PNG file from it and shows that |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KeroQ/ImageKGD.cs): header and blocks

## Samples

None recorded yet.

## Original software

No game is linked yet: archive.org and the old copies of the maker's site were searched for Nijuubako and Moekan, games by KeroQ, without finding them.

## Related formats

- [PNG](../p/png.md): the source of the packing
- [KeroQ KGD1 picture](../k/keroq-kgd1.md): another format with this ending by the same maker
- [KeroQ CBM picture](../k/keroq-cbm.md): the maker's format for 256 colours

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 89, `KGD` |
| 0x04 | 4 | 16 |
| 0x08 | 1 | 1 |
| 0x09 | 4 | width |
| 0x0D | 4 | height |
| 0x11 | 1 | bits per channel |
| 0x12 | 1 | colour type, as in [PNG](../p/png.md) |
| 0x13 | 6 | not known |
| 0x19 | | blocks |

A block has a length (4 bytes), a type (1 byte) and data. Type 2 holds what an `IDAT` block of a PNG file holds: a part of a zlib stream with filtered rows. Any other type ends the picture. Red and blue stand the other way round than in PNG.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageKGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KeroQ/ImageKGD.cs)
