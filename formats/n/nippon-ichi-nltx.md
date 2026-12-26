---
id: nippon-ichi-nltx
name: "Nippon Ichi NLTX texture"
also_known_as: ["NMPLTEX1"]
kinds: ["texture"]
extensions: ["nltx"]
mime_types: []
platforms: ["Nintendo Switch", "PlayStation 4", "Windows"]
developers: ["Nippon Ichi Software"]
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
needs: ["date", "samples", "versions", "specification"]
---

# Nippon Ichi NLTX texture

Textures in games of Nippon Ichi Software, such as Disgaea 1 Complete, Yomawari 3, Mad Rat Dead and Village in the Shade. The pixels are mostly packed with the maker's own scheme, YKCMP.

## How to recognise it

The file begins with the letters `NMPLTEX1`.

## Versions and variants

| Version at offset 0x10 | Difference |
|---|---|
| 0x64 | an older head |
| 0x65 | the pixels always begin at 0x80 |
| 0x66 | offset 0x34 says where the pixels begin. The files of Village in the Shade for Windows have this version |

On the Switch and the PlayStation 4 the order of the pixels is different, see below.

## What opens it

| Program | What it does |
|---|---|
| [Canopy](https://github.com/Zorkats/Canopy/blob/134228e0b0302a0a81916935ddd1ba656441efaf/src/CanopyCore/nltx.cpp) | tool for changing Village in the Shade on Windows. Reads 32-bit and BC7 textures and writes 32-bit ones |
| [nltxEx](https://github.com/masagrator/NXGameScripts/blob/70ad735de9c49d6462a915705fb615ef6e609951/Shin%20Hayarigami/nltxEx.cpp) | unpacks textures of Shin Hayarigami for the Switch |
| [`yomawari3_switch_nltx.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/nippon1/src/yomawari3_switch_nltx.py) (Python) | takes out and puts back textures of Yomawari 3 for the Switch |
| [MrdLevelEditor](https://github.com/UwUMacaroniTime/MrdLevelEditor/blob/4f7ca25d6043f07821685d4a646c302a05654707/Formats/Nltx.cs) (Windows, mostly AI-written) | level editor for Mad Rat Dead that shows textures for the Switch and PlayStation 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Canopy, [`nltx.h`](https://github.com/Zorkats/Canopy/blob/134228e0b0302a0a81916935ddd1ba656441efaf/src/CanopyCore/nltx.h) and [`nltx.cpp`](https://github.com/Zorkats/Canopy/blob/134228e0b0302a0a81916935ddd1ba656441efaf/src/CanopyCore/nltx.cpp): head, packing and pixels, with remarks
- Disgaea Modding Knowledge, [textures](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md) and [YKCMP](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/ykcmp.md): description. Most of the commits of this repository are marked as written with Claude, an AI tool

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TX2 and TXP](nippon-ichi-tx2.md), [TXF](nippon-ichi-txf.md) and [NMT](nippon-ichi-nmt.md): older textures of the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `NMPLTEX1` |
| 0x10 | 4 | version |
| 0x14 | 4 | format: the kind in the low 20 bits, bits for each pixel in the upper 12 |
| 0x18 | 4 | width |
| 0x1C | 4 | height |
| 0x20 | 1 | console: 1 PlayStation 4, 3 Switch, 4 Windows |
| 0x22 | 2 | number of colours in the palette, only for pictures with one. 255 means 256 |
| 0x25 | 1 | number of sizes (mipmaps). 0 and 1 both mean one |
| 0x26 | 1 | 1 = packed with YKCMP |
| 0x27 | 1 | number of layers. 0 and 1 both mean one |
| 0x28 | 4 | bytes in a row, used for the PlayStation 4 |
| 0x2C | 4 | size of the pixels, unpacked |
| 0x30 | 4 | size of the pixels, packed |
| 0x34 | 4 | place of the pixels, normally 0x80 |
| 0x38 | 4 | not 0: the texture changes while the game runs |

| Kind | Pixels |
|---|---|
| 1 | 32 bits. On Windows in the order blue, green, red, opacity |
| 2 | BC2, or BC1 if there are 4 bits for each pixel |
| 3 | BC3 |
| 6 | BC7 |

**Order of the pixels**

- Windows: row by row from the top, without filling
- PlayStation 4: squares of 8 × 8 pixels, or of 8 × 8 blocks for the packed kinds. Inside a square the pixels follow a Z curve that goes to the right first
- Switch: the order of its graphics chip. 16 bytes are the smallest piece. They form pieces of 64 bytes × 8 rows. A number of these stand on top of each other before the next column begins. The byte at 0x34 gives this number as a power of 2, and the byte after it, also as a power of 2, to what number of pieces the width is rounded up. In the older head they are at 0x30 and 0x31, where nltxEx reads them. The pixels then begin at 0x80

**YKCMP**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `YKCMP_V1` |
| 8 | 4 | type |
| 12 | 4 | packed size, with these 20 bytes |
| 16 | 4 | unpacked size |

Type 7 is zlib. Types 8 and 9 are one block of LZ4. Type 4 is a scheme of its own. Each piece begins with a byte b:

| b | Meaning |
|---|---|
| 0x00–0x7F | b plain bytes follow |
| 0x80–0xBF | copy (b ÷ 16) − 7 bytes from (b mod 16) + 1 bytes back |
| 0xC0–0xDF | copy b − 0xBE bytes. The next byte + 1 is the distance |
| 0xE0–0xFF | two more bytes c and d follow. Copy (b − 0xE0) × 16 + (c ÷ 16) + 3 bytes from (c mod 16) × 256 + d + 1 bytes back |

Divisions are rounded down. A copy may run into the bytes that it writes.

## Open questions and notes

- The game Village in the Shade also knows the types 2 and 10. No reader opened for this page unpacks them.
- Kind 2 is BC2 in nltxEx. MrdLevelEditor goes by the bits for each pixel and takes 4 as BC1, but shows all others with 8 bits as BC3 unless the kind is 6.
- MrdLevelEditor takes the colours of kind 1 on the consoles as red, green, blue, opacity.
- Still to find: layout of version 0x64
- Still to find: packing types 2 and 10

## Sources

- Date: no source
- [`nltx.h`](https://github.com/Zorkats/Canopy/blob/134228e0b0302a0a81916935ddd1ba656441efaf/src/CanopyCore/nltx.h)
- [`nltx.cpp`](https://github.com/Zorkats/Canopy/blob/134228e0b0302a0a81916935ddd1ba656441efaf/src/CanopyCore/nltx.cpp)
- [textures](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md)
- [YKCMP](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/ykcmp.md)
