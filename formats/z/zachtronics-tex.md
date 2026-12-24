---
id: zachtronics-tex
name: "Zachtronics texture (TEX)"
also_known_as: ["EXAPUNKS texture"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Zachtronics"]
first_released: "<=2018"
date_basis: "sourced limit: the first description is from September 2018"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Zachtronics texture (TEX)

Pictures from the games of Zachtronics, a studio known for puzzles about programming. The descriptions were made with EXAPUNKS. A file holds one picture, packed with LZ4.

## How to recognise it

The first 4 bytes are a version number, low byte first: `EA 03 00 00` (1002) or `ED 03 00 00` (1005).

## Versions and variants

| Version | Header | Packed data from |
|---|---|---|
| up to 1003 | 60 bytes | 60 |
| 1004 | 68 bytes | 68 |
| 1005 | 76 bytes | 76 |

## What opens it

| Program | What it does |
|---|---|
| [tex2png](https://github.com/juliand665/tex2png) | converts to PNG, up to version 1004 |
| [Exapunks-Tex2Png](https://github.com/underscoren/Exapunks-Tex2Png) | converts version 1002 to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TEX file format](https://gist.github.com/sigsegv-mvm/0f07b1c6d8dd56885f74e03758c11e58/23c8bf775eee8309f1a61726936be77a169748e8), version 1002, 2018
- [TEX file format](https://gist.github.com/FiddyFive/ca6d110823f7dce31bc8d2884e9fdc0f/793d88592bd6452f8c856cc3b7dc74ceacea7d03), version 1005, 2024

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| 1002 | 1005 | Meaning |
|---|---|---|
| 0 | 0 | version |
| - | 4 | length of a list of pictures, 1 for a single one |
| 4 | 8 | width of the stored picture |
| 8 | 12 | height |
| 12 | 16 | 1: 8 bits for each pixel, 2: red, green, blue, opacity |
| 16, 20 | 20, 24 | width and height at which the game shows it |
| 24, 28 | 28, 32 | lower corner of the used area, x and y |
| 32, 36 | 36, 40 | upper corner |
| 40, 44 | 44, 48 | offset of the cut, float, not fully understood |
| 48, 52 | 52, 56 | float values that join the parts of a figure |
| - | 60, 64 | resolution, float |
| - | 68 | not known |
| 56 | 72 | size of the packed data |
| 60 | 76 | packed data |

The data is one bare LZ4 block without a frame around it. Both converters turn the picture over, so the bottom row comes first.

Some pictures exist a second time at half size. There only the stored width and height are halved, and the size on the screen stays the same.

Figures of the players are made of parts. Pixels in full magenta (`FF 00 FF FF`) are said to mark where parts meet.

## Open questions and notes

- For version 1004 only the place of the size and of the data are known from a program; the meaning of its extra 4 bytes compared with 1002 and 1005 is open.
- tex2png takes the colours as already multiplied by the opacity. Exapunks-Tex2Png does not.

## Sources

- Date: <https://gist.github.com/sigsegv-mvm/0f07b1c6d8dd56885f74e03758c11e58/23c8bf775eee8309f1a61726936be77a169748e8>
- <https://github.com/underscoren/Exapunks-Tex2Png/blob/dc55461ddda7c1e0dc4c009f97a4a140a3ff4462/tex.py>
- <https://github.com/underscoren/Exapunks-Tex2Png/blob/dc55461ddda7c1e0dc4c009f97a4a140a3ff4462/tex2png.py>
- <https://github.com/juliand665/tex2png/blob/685839edf5cc05301f1617de463a7305868d2588/Source/Shared/Texture.swift>
- [TEX file format](https://gist.github.com/sigsegv-mvm/0f07b1c6d8dd56885f74e03758c11e58/23c8bf775eee8309f1a61726936be77a169748e8)
- [TEX file format](https://gist.github.com/FiddyFive/ca6d110823f7dce31bc8d2884e9fdc0f/793d88592bd6452f8c856cc3b7dc74ceacea7d03)
