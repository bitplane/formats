---
id: dicesystem-rbp
name: "DiceSystem RBP picture"
also_known_as: ["RBP", "RBP1"]
kinds: ["raster"]
extensions: ["rbp"]
mime_types: []
platforms: ["Windows"]
developers: ["Marimo"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# DiceSystem RBP picture

A picture with opacity of the visual novel engine DiceSystem. It isn't packed. The opacity has 64 levels.

## How to recognise it

The file starts with `RBP1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Dice/ImageRBP.cs): header and pixels

## Samples

None recorded yet.

## Original software

- [Setsunai](https://archive.org/details/v16679_JP_PKG_v115a), Marimo, June 2000, for Windows: the disc image, with the maker's update 1.15a beside it. Whether it holds pictures of this kind was not checked

## Related formats

None known.

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `RBP1` |
| 0x04 | 1 = three bytes per pixel, other = four |
| 0x08 | width |
| 0x0C | height |
| 0x10 | where the pixels start |

- Three bytes: the first two hold blue in bits 0 to 4, green in 5 to 10 and red in 11 to 15. The third is the opacity.
- Four bytes: blue, green, red, opacity.

The opacity goes from 0 to 63. The top row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageRBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Dice/ImageRBP.cs)
