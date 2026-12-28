---
id: myharvest-unh
name: "MyHarvest UNH picture"
also_known_as: ["UNH", "UNH0"]
kinds: ["raster"]
extensions: ["unh"]
mime_types: []
platforms: ["Windows"]
developers: ["MyHarvest"]
first_released: "<=2002"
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

# MyHarvest UNH picture

A picture with 16 bits per pixel, packed with an LZ method that works with whole pixels. It comes from the visual novel maker MyHarvest.

## How to recognise it

The file starts with `UNH0`, and the next four bytes are the number 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageUNH.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Harvest/ImageUNH.cs): header and unpacking

## Samples

None recorded yet.

## Original software

- [Final Romance 4, update](https://web.archive.org/web/20030430022228/http://www.myharvest.co.jp:80/support/fr4update.exe) (MyHarvest, Windows): from the maker's site, saved in April 2003
- [Idol Mahjong Final Romance 4](https://archive.org/details/arcade_fromanc4) (Video System, 1998): the arcade version

The sources name the edition for Windows of 2002. Only its update was found; archive.org and the web archive's list of the maker's site were searched. The arcade machine has other files. None of them was opened for this page.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `UNH0` |
| 0x04 | 4 | 1 |
| 0x08 | 8 | not known |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x18 | 44 | not known |
| 0x44 | | packed pixels |

A flag byte, read from the lowest bit, says for eight items whether each is a pixel (0) or a copy (1). Every item has 2 bytes.

- A pixel has blue in bits 0 to 4, green in 5 to 10 and red in 11 to 15.
- A copy has the place in the window in the upper 12 bits, and the length − 2 in the lower 4 bits.

The window holds 4,096 pixels, all 0 at the start, and is filled from place 0. The place in a copy is a fixed place in the window, not a distance. The top row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageUNH.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Harvest/ImageUNH.cs)
