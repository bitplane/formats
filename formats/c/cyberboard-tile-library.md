---
id: cyberboard-tile-library
name: "CyberBoard tile library"
also_known_as: ["CyberBoard GTL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["gtl"]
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
needs: ["date", "samples"]
---

# CyberBoard tile library

A set of pictures for playing pieces and board parts, saved by CyberBoard, a program for designing and playing board games by mail. The file moves pictures from one game design to another. Every picture is there twice, at full and at half size, together with one colour that stands for it when the board is shown very small.

## How to recognise it

The first four bytes are `GTLB`. The version follows as two bytes, `00 01` for version 1.0.

## Versions and variants

Only version 1.0 is described. The program refuses files with a higher version than its own.

## What opens it

| Program | What it does |
|---|---|
| CyberBoard Designer | reads and writes the files; its source is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Technical note in the program's help](https://github.com/CyberBoardPBEM/cbwindows/blob/98ec7f205bee7e8a6e3cb977c1f366236bc8c987/GHelp/gen-tech-gtl-files.htm): the layout of the file.
- [Reading and writing in the designer](https://github.com/CyberBoardPBEM/cbwindows/blob/98ec7f205bee7e8a6e3cb977c1f366236bc8c987/GM/VwPrjgbx.cpp): signature and version check.
- [The tile manager](https://github.com/CyberBoardPBEM/cbwindows/blob/98ec7f205bee7e8a6e3cb977c1f366236bc8c987/GShr/TileMgr.cpp): the pictures themselves, in `CopyTileImagesToArchive` and `CreateTilesFromTileImageArchive`.

## Samples

None recorded yet.

## Original software

- [CyberBoard on GitHub](https://github.com/CyberBoardPBEM/cbwindows)

## Related formats

- [BMP](../b/bmp.md), whose header and pixels are used for each picture, without the file header.

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `GTLB` |
| 4 | 2 | Version, 0100h |
| 6 | 4 | Number of tiles |

Each tile then has three parts:

1. The colour for the smallest view, 4 bytes as a Windows `COLORREF` (red, green, blue, 0).
2. The full-size picture: 4 bytes with its length, then a Windows bitmap in memory form (`BITMAPINFO` with the header and any palette, then the pixels).
3. The half-size picture, in the same form.

Half a size is rounded up: a tile 15 pixels wide has a half-size picture of 8 pixels.

## Open questions and notes

- One code search for the signature found no reader besides CyberBoard itself.

## Sources

- Date: no source
- [Technical note in the program's help](https://github.com/CyberBoardPBEM/cbwindows/blob/98ec7f205bee7e8a6e3cb977c1f366236bc8c987/GHelp/gen-tech-gtl-files.htm)
- [Reading and writing in the designer](https://github.com/CyberBoardPBEM/cbwindows/blob/98ec7f205bee7e8a6e3cb977c1f366236bc8c987/GM/VwPrjgbx.cpp)
- [The tile manager](https://github.com/CyberBoardPBEM/cbwindows/blob/98ec7f205bee7e8a6e3cb977c1f366236bc8c987/GShr/TileMgr.cpp)
