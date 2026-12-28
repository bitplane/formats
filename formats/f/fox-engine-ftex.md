---
id: fox-engine-ftex
name: "FTEX (Fox Engine)"
also_known_as: ["FTEXS"]
kinds: ["texture"]
extensions: ["ftex", "ftexs"]
mime_types: []
platforms: ["Windows"]
developers: ["Konami", "Kojima Productions"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the first game with the engine"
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

# FTEX (Fox Engine)

Textures of the Fox Engine, used in Metal Gear Solid V and Pro Evolution Soccer. The `.ftex` file has the header. The pixels are in up to several files beside it, named `.1.ftexs`, `.2.ftexs` and so on. The game can thus load the larger sizes later.

## How to recognise it

The file starts with `FTEX` and the bytes `85 EB 01 40`, which are the number 2.03 as a float. The [FTEX files of Independence War 2](../f/ftex-independence-war-2.md) are something else. `.ftexs` files have no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FtexTool](https://github.com/Atvaark/FtexTool) | changes the files to DDS and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`FtexFile.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftex/FtexFile.cs) and [`FtexFileMipMapInfo.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftex/FtexFileMipMapInfo.cs), FtexTool: the header
- [`FtexsFileMipMap.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftexs/FtexsFileMipMap.cs) and [`FtexsFileChunk.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftexs/FtexsFileChunk.cs), FtexTool: the pixels
- [Converting between FTEX and DDS](https://mgsvmoddingwiki.github.io/Converting_Between_FTEX_and_DDS), MGSV Modding Wiki
- [TrID's list](https://mark0.net/soft-trid-deflist-f.html)

## Samples

None recorded yet.

## Original software

- [Metal Gear Solid V: Ground Zeroes on Steam](https://store.steampowered.com/app/311340/): 18 December 2014, sold for Windows
- [Metal Gear Solid V: The Phantom Pain on Steam](https://store.steampowered.com/app/287700/): 1 September 2015, sold for Windows
- [Pro Evolution Soccer 2015](https://archive.org/details/Pro_Evolution_Soccer_2015_CSF): the files of the Windows version as Steam gave them out

The files are not visible in the file lists.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): has the same kinds of pixels

## Technical specification

From FtexTool. Numbers are little-endian. The header of a `.ftex` file has 64 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `FTEX` |
| 4 | 4 | 2.03 (float) |
| 8 | 2 | pixel format: 0 32 bits with alpha (A8R8G8B8), 1 grey of 8 bits, 2 DXT1, 4 DXT5 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | depth |
| 16 | 1 | number of sizes |
| 17 | 1 | 0 if the file name ends in `_nrt`, else 2 |
| 18 | 2 | flags: mostly 111 (hex); 0 if the name ends in `_clp` |
| 20 | 4 | 1 |
| 24 | 4 | 0 |
| 28 | 4 | kind of texture, in hex: 01000001 material, 01000003 colour, 01000007 cube map, 01000009 normal map |
| 32 | 1 | number of `.ftexs` files |
| 33 | 1 | that number − 1 |
| 34 | 14 | zero |
| 48 | 16 | a hash |

Then 16 bytes for each size, the largest first:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | place in the `.ftexs` file |
| 4 | 4 | length of the pixels |
| 8 | 4 | length as stored |
| 12 | 1 | number of the size, from 0 |
| 13 | 1 | number of the `.ftexs` file. The large sizes are in the files with high numbers |
| 14 | 2 | number of pieces |

If the number of pieces is 0, the pixels are stored in one run without packing. Otherwise there is a list with 8 bytes for each piece:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | length as stored |
| 2 | 2 | length unpacked |
| 4 | 4 | place, counted from the start of the list. If the highest bit is set, the piece is not packed and the rest of the number is 8 |

A piece has up to 16,384 bytes of pixels. It is packed with zlib if its two lengths differ.

## Open questions and notes

FtexTool's author worked out the meaning of the flags from how often they appear.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Fox_Engine)
- [`FtexFile.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftex/FtexFile.cs)
- [`FtexFileMipMapInfo.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftex/FtexFileMipMapInfo.cs)
- [`FtexsFileMipMap.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftexs/FtexsFileMipMap.cs)
- [`FtexsFileChunk.cs`](https://github.com/Atvaark/FtexTool/blob/b92003125be2a05e737f0388e1e0e7e0db240d3f/FtexTool/Ftexs/FtexsFileChunk.cs)
- [Converting between FTEX and DDS](https://mgsvmoddingwiki.github.io/Converting_Between_FTEX_and_DDS)
- [TrID's list](https://mark0.net/soft-trid-deflist-f.html)
- Platform: [Metal Gear Solid V: Ground Zeroes on Steam](https://store.steampowered.com/app/311340/)
