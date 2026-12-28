---
id: plantech-pac
name: "PlanTech PAC bitmap package"
also_known_as: ["PAC"]
kinds: ["raster"]
extensions: ["pac"]
mime_types: []
platforms: ["Windows"]
developers: ["PlanTech"]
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
needs: ["date", "samples", "original software"]
---

# PlanTech PAC bitmap package

A BMP picture with 8 bytes in front, from Windows visual novels made with the PlanTech engine.

## How to recognise it

Four zero bytes, then the length of the bitmap with 4 bytes, then `BM` at offset 8. The number at offset 10 is the length again.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [VisualNoveltools](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/plantech/Rumble%20%EF%BD%9E%E3%83%90%E3%83%B3%E3%82%AB%E3%83%A9%E5%A4%9C%E5%8F%89%E5%A7%AB%EF%BD%9E/plantech_pac_tool.py) | a Python program that takes the bitmap out and puts a changed one back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PlanTech/ImagePAC.cs): header and row order
- [VisualNoveltools, `plantech_pac_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/plantech/Rumble%20%EF%BD%9E%E3%83%90%E3%83%B3%E3%82%AB%E3%83%A9%E5%A4%9C%E5%8F%89%E5%A7%AB%EF%BD%9E/plantech_pac_tool.py): the same layout, and a note about the row order. It names GARbro as its source for the layout

## Samples

None recorded yet.

## Original software

- [Aoki Shinjuku](https://archive.org/details/aoki-shinjuku) (Penguin Works, published by Nihon Plantech, 25 August 1999, Windows)

This is a game of the publisher Nihon Plantech. Whether it has files of this kind isn't known.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 0 |
| 0x04 | 4 | length of the bitmap |
| 0x08 | | a whole [BMP](../b/bmp.md) file |

The bitmap has 8, 16, 24 or 32 bits per pixel. GARbro takes 16 bits as 5, 6 and 5 bits for red, green and blue. Rows are filled up to a multiple of 4 bytes.

The top row comes first, although a normal BMP with a positive height starts with the bottom row. A program that opens the inner bitmap without knowing this shows it upside down.

## Open questions and notes

- GARbro shows pictures with 8 bits as greys and doesn't read a palette.
- The archives of the same engine also have the ending `.pac`.

## Sources

- Date: no source
- [GARbro, `ImagePAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PlanTech/ImagePAC.cs)
- [VisualNoveltools, `plantech_pac_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/plantech/Rumble%20%EF%BD%9E%E3%83%90%E3%83%B3%E3%82%AB%E3%83%A9%E5%A4%9C%E5%8F%89%E5%A7%AB%EF%BD%9E/plantech_pac_tool.py)
