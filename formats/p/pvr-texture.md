---
id: pvr-texture
name: "PVR Texture (Sega Dreamcast)"
also_known_as: []
kinds: ["texture"]
extensions: ["pvr", "spr"]
mime_types: []
platforms: ["Dreamcast"]
developers: ["Sega"]
first_released: "1998"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: "PVR Texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pvrTexture"]
opened_by: "open tool"
status: researched
needs: []
---

# PVR Texture (Sega Dreamcast)

Textures for games on Sega's Dreamcast, in the forms that its PowerVR graphics chip can use directly. Sega used relatives of the format on later consoles.

## How to recognise it

Begins `PVRT`, or `GBIX` with `PVRT` after it, normally at offset 16. In the run-packed kind these letters come 4 bytes later.

## Versions and variants

| Beginning | What it is |
|---|---|
| `PVRT` | texture alone |
| `GBIX`, then `PVRT` | with an index number in front |
| 4 bytes, then `GBIX` or `PVRT` | packed with runs; read by Puyo Tools |
| `TEXN`, then `GBIX` at offset 16 and `PVRT` at 28 | files with the extension `.pvr` or `.spr`; known only from TrID, which made its rule from 12 files |

Imagination Technologies has its own `.pvr` format with a different layout. Some of those files begin `PVR` and the byte 3 (TrID).

## What opens it

| Program | What it does |
|---|---|
| [Puyo Tools](https://github.com/nickworonekin/puyotools) | reads all kinds of storage, also with palettes and runs, but not YUV or bump maps; writes all but VQ |
| [rom-properties](https://github.com/GerbilSoft/rom-properties) | shows a preview of the 16-bit and VQ kinds; not YUV, bump maps or palettes |
| Game Extractor | reads three 16-bit kinds; no writing |
| [pvr2png](https://fabiensanglard.net/Mykaruga/) | named by the ArchiveTeam wiki; not checked |
| GIMP | named by dexvert as a converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PVR Graphic Formats](https://fabiensanglard.net/Mykaruga/tools/segaPVRFormat.txt), version 0.1, March 2006, a fan's description of the headers and the numbers of the kinds. The [Shenmue modding notes](https://github.com/Shenmue-Mods/Knowledgebase/blob/30ea1cf7b965db63a2d78e382f0a3f11a85b4ee5/Dreamcast_Information/PVR_Graphic_Format.md) have the same text
- [Puyo Tools: PVR texture](https://github.com/nickworonekin/puyotools/wiki/PVR-Texture): the headers, field by field
- [Puyo Tools: `PvrTextureDecoder.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrTextureDecoder.cs): order of the parts, sizes of the VQ tables, filler before the smaller copies
- [rom-properties: `pvr_structs.h`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/pvr_structs.h) and [`ImageDecoder_DC.cpp`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/decoder/ImageDecoder_DC.cpp): the headers and kinds, also for GameCube and PlayStation 2, and the order of the pixels
- [Ikaruga guide: PVR](https://ikaruga.dashgl.com/guides/pvr/): the kinds and a picture of the twiddled order

## Samples

- [dexvert samples: pvrTexture](https://sembiance.com/fileFormatSamples/image/pvrTexture/)

## Original software

- [Katana SDK, release 9](https://archive.org/details/sega-dreamcast-katana-sdk-r-9-installer-cd-rip.-7z), Sega's development kit for the Dreamcast, without a year
- [Several Katana SDKs](https://archive.org/details/official-katana-sdks)

Whether these copies hold the programs for PVR pictures was not checked.

## Related formats

- [Sega GVR](../s/sega-gvr.md): the GameCube relative
- [PowerVR texture](../p/powervr-texture.md): another format with the same extension, by the maker of the chip

## Technical specification

All numbers have the low byte first.

An optional first part holds an index number, by which a game finds the texture:

| Offset | Size | Field |
|---:|---:|---|
| 0 | 4 | `GBIX` |
| 4 | 4 | length of what follows in this part, normally 8 |
| 8 | 4 | index |
| 12 | 4 | filler; missing if the length is 4 |

Then comes the texture:

| Offset | Size | Field |
|---:|---:|---|
| 0 | 4 | `PVRT` |
| 4 | 4 | length of the rest, from offset 8 |
| 8 | 1 | kind of pixels |
| 9 | 1 | kind of storage |
| 10 | 2 | 0 |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | | data |

### Kinds of pixels

| Value | Pixels |
|---:|---|
| 0 | 16 bits, from the highest: opacity 1, red 5, green 5, blue 5 |
| 1 | 16 bits: red 5, green 6, blue 5 |
| 2 | 16 bits: opacity 4, red 4, green 4, blue 4 |
| 3 | YUV 4:2:2 |
| 4 | bump map |
| 5 | 4 bits in the 2006 text and rom-properties; 5 bits each of red, green and blue in the Ikaruga guide |
| 6 | 8 bits in the 2006 text and rom-properties; 32 bits (opacity, red, green, blue) in Puyo Tools and the guide |

### Kinds of storage

| Value | Order | Smaller copies |
|---:|---|---|
| 1 | square, twiddled | no |
| 2 | square, twiddled | yes, with 2 bytes before them |
| 3 | VQ | no |
| 4 | VQ | yes |
| 5 to 8 | numbers into a palette, twiddled; see below | see below |
| 9 | rows from top to bottom | no |
| 0B | rows from top to bottom, read by Puyo Tools like 9, but only with a width that is a multiple of 32 | no |
| 0D | rectangle, twiddled | no |
| 10 | VQ with a small table | no |
| 11 | VQ with a small table | yes |
| 12 | square, twiddled | yes, with 6 bytes before them |

**Twiddled** means that the bits of the two coordinates take turns in the position of a pixel. The lowest bit is the lowest bit of y, the next one is the lowest bit of x, and so on. So the second pixel is below the first, the third is to the right of the first and the fourth below that. In a rectangle, squares with the shorter side as their size follow each other, each twiddled by itself. (The code in the Ikaruga guide puts x lowest; Puyo Tools and rom-properties agree on y.)

**VQ** data start with a table of 256 blocks. A block is 2×2 pixels: top left, bottom left, top right, bottom right, 2 bytes each, so the table has 2,048 bytes. Then comes one byte for every 2×2 pixels of the picture, in twiddled order: the number of a block, counted from 0. The kinds 10 and 11 have fewer blocks in small textures:

| Width | Blocks in kind 10 (Puyo Tools and Ikaruga guide) | Blocks in kind 11 (Puyo Tools) |
|---:|---:|---:|
| up to 16 | 16 | 16 |
| up to 32 | 32 | 64 |
| up to 64 | 128 | 256 |
| larger | 256 | 256 |

rom-properties has 8 blocks for kind 10 up to a width of 16, and 128 for kind 11 up to a width of 64.

**Palettes** are in a file of their own, a [PVP palette](../d/dreamcast-pvp-palette.md). In Puyo Tools and the guide the kinds 5 and 6 have 4 bits for a pixel and 7 and 8 have 8 bits, and 6 and 8 have smaller copies. The 2006 text and rom-properties name them otherwise: 5 and 6 are 8 and 4 bits with a palette, 7 and 8 are 8 and 4 bits "direct". With 4 bits, the low half of a byte is the upper of two pixels.

**Smaller copies** are stored from the smallest (1×1) to the largest, before the picture itself. Each has twice the width and height of the one before. A copy takes at least one byte. In the kinds 2 and 12 there are 2 and 6 bytes of filler in front of the first; with a palette, Puyo Tools skips 1 byte (4 bits) or 3 bytes (8 bits).

### Packed with runs

In this kind the file has 4 more bytes at the start: the length of the file when it is unpacked. The headers follow as they are. After them, each pixel is followed by one byte: how often it is repeated. The byte is one less than the number of pixels, so 0 is a single pixel. A run is counted in whole pixels (2 bytes in the 16-bit kinds, 1 byte with an 8-bit palette).

## Open questions and notes

- The 2006 text says that width and height are "multiples of 256". That comes from reading them with the high byte first; the readers take them as plain numbers.
- rom-properties also knows the PlayStation 2 relative (SVR), which has the same headers with pixel kinds 8 and 9 and storage kinds 60 to 6D, and names an Xbox one that starts with `PVRX`, which it doesn't read.
- How YUV and bump map pixels are stored isn't described by the sources used here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dreamcast>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PVR_Texture), CC0
- <https://github.com/nickworonekin/puyotools>
- [Game Extractor: `Viewer_PVM_PVMH_PVR_PVRT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PVM_PVMH_PVR_PVRT.java)
- [dexvert: `src/format/image/pvrTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pvrTexture.js)
- <https://fabiensanglard.net/Mykaruga/tools/segaPVRFormat.txt>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Dreamcast PVR texture; PowerVR PVR texture)
- [Shenmue modding notes](https://github.com/Shenmue-Mods/Knowledgebase/blob/30ea1cf7b965db63a2d78e382f0a3f11a85b4ee5/Dreamcast_Information/PVR_Graphic_Format.md)
- [Puyo Tools: PVR texture](https://github.com/nickworonekin/puyotools/wiki/PVR-Texture)
- [Puyo Tools: `PvrTextureDecoder.cs`](https://github.com/nickworonekin/puyotools/blob/62118d22d06ca19c66e8d97cb14358ffd2be1df1/src/PuyoTools.Core/Textures/Pvr/PvrTextureDecoder.cs)
- [rom-properties: `pvr_structs.h`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/pvr_structs.h)
- [`ImageDecoder_DC.cpp`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/decoder/ImageDecoder_DC.cpp)
- [Ikaruga guide: PVR](https://ikaruga.dashgl.com/guides/pvr/)
