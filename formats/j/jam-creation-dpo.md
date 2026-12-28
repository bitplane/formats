---
id: jam-creation-dpo
name: "Jam Creation DPO divided picture"
also_known_as: ["DPO", "Divided Picture"]
kinds: ["raster", "texture"]
extensions: ["dpo"]
mime_types: []
platforms: ["Windows"]
developers: ["Jam Creation"]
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

# Jam Creation DPO divided picture

A plan for putting a picture together from square pieces that lie in other picture files. The file has no pixels itself. It is from games of the Japanese maker Jam Creation.

## How to recognise it

The file starts with `Divided Picture` and a zero byte.

## Versions and variants

| Version | Size of a piece |
|---|---|
| 1 | the same for all |
| 2 | each piece has its own |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | puts the picture together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDPO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/JamCreation/ImageDPO.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games by Jam Creation. The maker's site, jam-creation.com, is gone, and the web archive's list of it has no program.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `Divided Picture`, 0 |
| 0x10 | 4 | 1 |
| 0x14 | 4 | version, 1 or 2 |
| 0x18 | 4 + 4 | place and size of the part with the width and the height, two bytes each |
| 0x20 | 4 + 4 | place and size of the list of names |
| 0x28 | 4 | place of the list of pieces |

The **list of names** has a count in two bytes and 32 bytes for each name of a picture file, which can start with `.\`.

The **list of pieces** has the number of pieces and the width of a piece, four bytes each. Then for each piece:

| Size | Meaning |
|---|---|
| 8 × 4 | eight floating point numbers. The first is the left edge in the source picture as a part of its width, the fifth the top edge as a part of its height. GARbro doesn't use the others |
| 2 | number of the source picture in the list of names |
| 2 + 2 | place in the finished picture, x and y |
| 2 + 2 | width and height, only in version 2 |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageDPO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/JamCreation/ImageDPO.cs)
