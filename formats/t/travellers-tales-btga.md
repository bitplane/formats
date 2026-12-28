---
id: travellers-tales-btga
name: "BTGA texture (Lego games)"
also_known_as: ["LGA"]
kinds: ["texture"]
extensions: ["btga", "lga"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["TT Fusion"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BTGA texture (Lego games)

The textures of Lego games on the Nintendo 3DS. The name looks like "binary Targa", but the file has nothing in common with Targa. The ending `.lga` is used too, for light maps.

## How to recognise it

The first number of four bytes is 1 or 0x400. In the first case two numbers 0x20 follow.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/BTGA.cs) (Windows) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet, `BTGA.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/BTGA.cs): the only reader found. It is marked as unfinished

## Samples

None recorded yet.

## Original software

- [LEGO City Undercover: The Chase Begins, demo for shops](https://archive.org/details/LEGOCityUndercoverTheChaseBegins3DSKioskDemo)
- [LEGO City Undercover: The Chase Begins](https://archive.org/details/lego-city-undercover-the-chase-begins-n-3-ds.-7z): 2013

The reader names no single game. That this one has such files is likely, but not proven.
None of them was opened for this page.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the console, with the same format numbers

## Technical specification

Numbers have the low byte first. There are two headers of 56 bytes.

| Kind 1 | Kind 0x400 | Size | Meaning |
|---|---|---|---|
| 0x00 | 0x00 | 4 | 1 or 0x400 |
| 0x0C | 0x18 | 2 | width |
| 0x0E | 0x1A | 2 | height |
| 0x14 | 0x20 | 2 | format |
| 0x18 | 0x24 | 4 | number of mipmaps, with the picture itself |
| 0x30 | 0x14 | 4 | size of the data |
| 0x34 | 0x1C | 4 | size of the data, again |

The other fields aren't known. The pixels begin at 0x38 with the largest picture. Each next one has half the width and height.

The formats are the numbers from 0 to 13 of the 3DS: 0 is 32 bits, 1 is 24 bits, 2 is 16 bits with 5 for a colour and 1 of alpha, 3 is 16 bits with 5, 6 and 5, 4 is 16 bits with 4 for each part, 5 is grey and alpha with 8 bits each, 6 is two channels of 8 bits, 7 is 8 bits of grey, 8 is 8 bits of alpha, 9 is grey and alpha with 4 bits each, 10 is 4 bits of grey, 11 is 4 bits of alpha, 12 is ETC1, 13 is ETC1 with alpha. Rows are in tiles of 8 × 8 pixels, and the bottom row comes first. The author of the reader wasn't sure of the last point.

## Open questions and notes

- Some light maps have more pixel data than the header explains.

## Sources

- Date: no source
- [Scarlet, `BTGA.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/BTGA.cs)
