---
id: keroq-kgd1
name: "KeroQ KGD1 picture"
also_known_as: ["KGD1"]
kinds: ["raster"]
extensions: ["kgd"]
mime_types: []
platforms: ["Windows"]
developers: ["KeroQ"]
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

# KeroQ KGD1 picture

A plain picture with 256 colours or full colour, with an opacity mask if needed. It comes from the visual novel maker KeroQ.

## How to recognise it

The file starts with `KGD1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKGD1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KeroQ/ImageKGD1.cs): header and pixels

## Samples

None recorded yet.

## Original software

No game is linked yet: archive.org and the old copies of the maker's site were searched for Nijuubako and Moekan, games by KeroQ, without finding them.

## Related formats

- [KeroQ KGD picture](../k/keroq-kgd.md): another format with this ending by the same maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `KGD1` |
| 0x04 | 2 | not known |
| 0x06 | 2 | bits per pixel: 8 or 24 |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 4 | length of the mask, 0 = none |
| 0x14 | 4 | not known |
| 0x18 | | mask, palette, pixels |

1. The mask, one byte per pixel: 0 = solid, 255 = clear.
2. With 8 bits: 256 colours of blue, green, red and an unused byte.
3. The pixels: numbers of colours, or blue, green, red.

The top row comes first in both parts, without padding.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageKGD1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/KeroQ/ImageKGD1.cs)
