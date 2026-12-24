---
id: time-ace-background
name: "Time Ace background"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Trainwreck Studios"]
first_released: "<=2007"
date_basis: "sourced limit: the year of Time Ace, [Wikipedia](https://en.wikipedia.org/wiki/Time_Ace)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extension", "samples"]
---

# Time Ace background

Screen pictures of the flying game Time Ace for the Nintendo DS. Colours, tile map and tiles are in one file.

## How to recognise it

There is no mark. The first number is 0 or 1, and the number at offset 0x204 is 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/combo2d.c) (Windows, C) | opens and writes it |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TIMEACE/TIMEACE/Main.cs) (Windows, C#) | shows it. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the two programs.

## Samples

None recorded yet.

## Original software

- Time Ace, a game by Trainwreck Studios

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): Nintendo's own files for the same parts

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 for 4 bits, 1 for 8 bits |
| 4 | 512 | 256 colours |
| 0x204 | 4 | 0 |
| 0x208 | 2048 | map with 32×32 entries of 2 bytes |
| 0xA08 | 4 | number of tiles |
| 0xA0C | … | tiles of 8×8 pixels |

The visible picture has 256×192 pixels, so only the first 24 rows of the map show.

## Open questions and notes

None recorded yet.

## Sources

- [Wikipedia: Time Ace](https://en.wikipedia.org/wiki/Time_Ace): maker and year
