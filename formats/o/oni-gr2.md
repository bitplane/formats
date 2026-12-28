---
id: oni-gr2
name: "ONI GR2 picture"
also_known_as: []
kinds: ["raster"]
extensions: ["gr2"]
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

# ONI GR2 picture

A packed 16-bit or 24-bit picture of a Japanese visual novel engine called ONI. It starts with the information header of a BMP file.

## How to recognise it

The first four bytes are the number 40, and the packed data starts at 0x4C. The width and height at 0x04 and 0x08 stand again at 0x44 and 0x48.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VisualNoveltools, `gr2_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/%E9%AC%BC%E3%83%8E%E6%A3%B2%E3%83%A0%E6%A1%9C/gr2_tool.py) | turns it into PNG and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VisualNoveltools, `gr2_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/%E9%AC%BC%E3%83%8E%E6%A3%B2%E3%83%A0%E6%A1%9C/gr2_tool.py): the header, the packing and a writer

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the game that the tool names, 鬼ノ棲ム桜.

## Related formats

- [AdvSys GR2](../a/advsys-gr2.md) and [NeXAS GRP picture](../n/nexas-grp.md): other formats with this name or signature
- [BMP](../b/bmp.md): the first header comes from it

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 40 | information header of a BMP file; width at 0x04, height at 0x08, 16 or 24 bits per pixel at 0x0E |
| 0x28 | 8 | title of the game, in Shift JIS |
| 0x30 | 12 | zeroes |
| 0x3C | 4 | 1; the meaning isn't known |
| 0x40 | 4 | usually 0x1F; the meaning isn't known |
| 0x44 | 4 | width |
| 0x48 | 4 | height |
| 0x4C | | packed pixels |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

With 24 bits the pixels are blue, green, red, with the bottom row first. The script takes 16 bits as well.

## Open questions and notes

- One search of public code found no other reader.

## Sources

- Date: no source
- [VisualNoveltools, `gr2_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/%E9%AC%BC%E3%83%8E%E6%A3%B2%E3%83%A0%E6%A1%9C/gr2_tool.py)
