---
id: symbos-graphic
name: "SymbOS graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["sgx", "gfx"]
mime_types: []
platforms: ["Amstrad CPC", "MSX"]
developers: []
first_released: "~2006"
date_basis: "sourced"
registry_ids:
  just_solve: "SymbOS graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["symbOSGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# SymbOS graphic

SymbOS graphic is a raster image file format associated with SymbOS operating system, and used mainly on  Amstrad CPC, MSX, MSX2.

## How to recognise it

There is no signature. The first byte is the width of the first part in bytes (1 to 63 for 4 colours), or 40 (hex) for a part with the longer header. The highest bit is set when the part is packed.

## Versions and variants

| Start of a part | Colours | Header | Source |
|---|---|---|---|
| 1 to 3F (hex) | 4 | 3 bytes | RECOIL, gfx2sgx, conv2SGX |
| 40 05 (hex) | 16 | 8 bytes | RECOIL, conv2SGX |
| 40 00 (hex) | 4 | 8 bytes | conv2SGX's notes only |
| the first byte with its highest bit set | 4 or 16 | the same, then a packed part | conv2SGX |
| width in bytes, with 05 as the tenth byte | 16 | 10 bytes | gfx2sgx |

`gfx2sgx` can also write a set of small pictures as one `.gfx` file.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads 4-colour parts and 16-colour parts with the 8-byte header; no packed parts; no writing |
| [gfx2sgx](https://github.com/danielgaskell/scc) (C) | writes one picture or a set of pictures, 4 or 16 colours; comes with a C compiler for SymbOS |
| [conv2SGX](https://github.com/salvogendut/conv2SGX) (Python) | writes pictures of 4 and 16 colours, plain or packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://www.cpcwiki.eu/index.php/Format:SGX_(SymbOS_graphic_files)> (not checked: the site refuses automated readers)
- [gfx2sgx's source](https://github.com/danielgaskell/scc/blob/4186e2c37522ee99703bf64f840b877096d460c6/src/gfx2sgx.c): both headers it writes, the order of the pixels, the 16 colours and the picture set
- [The graphics library of the SCC compiler](https://github.com/danielgaskell/scc/blob/4186e2c37522ee99703bf64f840b877096d460c6/doc/graphics.md): limits, picture sets, masks and the table of colours
- [conv2SGX's source](https://github.com/salvogendut/conv2SGX/blob/d809c611145235fb36d0376cfb6744106e92078a/conv2sgx.py): the 3-byte and 8-byte headers, packed parts and the limits of the desktop background
- [ZX0](https://github.com/einar-saukas/ZX0/tree/ecde3a2ae05061fe06469ed46df81a33b7de7d86): the packing method, with a description and an unpacker in C

## Samples

- [dexvert samples: symbOSGraphic](https://sembiance.com/fileFormatSamples/image/symbOSGraphic/)

## Original software

- [gfx2sgx](https://github.com/danielgaskell/scc), part of the SCC compiler for SymbOS

## Related formats

- [SymbOS font](../s/symbos-font.md): the letters of the same system

## Technical specification

A picture is made of parts that lie side by side. A part whose first byte is `FF` starts a new row of parts and has two more bytes that aren't used. A part whose first byte is 0 ends the file; conv2SGX writes three zero bytes there. All parts of a row must have the same height, and all rows the same width. Numbers of two bytes have the low byte first.

### Headers

| Offset | Size | 4 colours, 3 bytes |
|---|---|---|
| 0 | 1 | bits 0 to 6: bytes in a row, 63 at most; bit 7: packed |
| 1 | 1 | width in pixels |
| 2 | 1 | height |

| Offset | Size | 8 bytes |
|---|---|---|
| 0 | 1 | 40 (hex), or C0 when packed |
| 1 | 1 | 5 for 16 colours; 0 for 4 colours |
| 2 | 2 | bytes in a row |
| 4 | 2 | width in pixels |
| 6 | 2 | height |

| Offset | Size | 16 colours, 10 bytes, as gfx2sgx writes it |
|---|---|---|
| 0 | 1 | bytes in a row: half the width |
| 1 | 1 | width in pixels, 252 at most |
| 2 | 1 | height |
| 3 | 4 | zero |
| 7 | 2 | length of the pixels |
| 9 | 1 | 5 |

### Pixels

Rows go from top to bottom. With 16 colours a byte has two pixels, the left one in the high half. With 4 colours a byte has four pixels, in the way of the Amstrad CPC's screen mode 1: the low bit of the colour number of the four pixels is in bits 7, 6, 5 and 4, and the high bit in bits 3, 2, 1 and 0.

### Colours

There is no palette in the file. These are the standard colours of SymbOS in gfx2sgx; the 4-colour kind uses the first four.

| Number | Colour | Number | Colour |
|---|---|---|---|
| 0 | F7F790 | 8 | F7F7F7 |
| 1 | 060606 | 9 | 069006 |
| 2 | F79006 | 10 | 06F706 |
| 3 | 900606 | 11 | F706F7 |
| 4 | 06F7F7 | 12 | F7F706 |
| 5 | 060690 | 13 | 909090 |
| 6 | 9090F7 | 14 | F99090 |
| 7 | 0606F7 | 15 | F70606 |

### Packed parts

This comes from conv2SGX. After the header follows the length of the packed data in two bytes. The data starts with the last four bytes of the unpacked pixels, then two zero bytes, then the rest of the pixels packed with ZX0, version 2.

ZX0 reads bits from the highest to the lowest of a byte, and takes a new byte when it needs one. A number is written as pairs: starting from 1, a bit 0 means that one more bit follows, which is added at the low end; a bit 1 ends the number. Data starts with a copy block.

- Copy: a number says how many bytes follow; they are taken as they are. Then a bit 0 means "repeat from the last distance", a bit 1 "repeat from a new distance".
- Repeat from the last distance: a number gives the length. Then a bit 0 means a copy block, a bit 1 a new distance. The first "last distance" is 1.
- Repeat from a new distance: a number, whose added bits are inverted, gives the high part; 256 ends the data. One byte follows. The distance is the high part times 128, minus the upper seven bits of that byte; it counts bytes back from the place that is written next. The lowest bit of the same byte is the first bit of the next number, which is the length minus 1. Then a bit 0 means a copy block, a bit 1 a new distance.

### Picture set (.gfx)

The file starts with the length of one picture, header included (2 bytes), and the number of pictures (1 byte). The pictures follow, each with its own header. With masks, each picture has its mask before it, and the number counts both: 0 where the picture is drawn, and the highest colour (15 or 3) where it is clear.

## Open questions and notes

- The three sources give the colours differently. RECOIL shows the 4-colour kind in four greys, and uses purer values for the 16 colours. The two converters use the table above. The table in SCC's manual has F79090 for colour 14, where its program has F99090.
- RECOIL doesn't take the 10-byte header: it reads the first byte as the row of a 4-colour part, finds that the width doesn't fit, and stops. SCC's manual says that MSX Viewer 5 writes a wrong header for smaller 16-colour pictures.
- conv2SGX says that the desktop of SymbOS takes 4-colour backgrounds only in parts 160 pixels wide, and that an unpacked 16-colour part should have at most 16,384 bytes.
- Most commits of conv2SGX are marked as written with an AI assistant. The packed parts and the 8-byte header with 4 colours were found only there.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SymbOS_graphic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SymbOS_graphic), CC0
- [recoil: `recoil.fu` line 6287](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6287)
- [recoil: `recoil.fu` line 6349](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6349)
- [gfx2sgx's source](https://github.com/danielgaskell/scc/blob/4186e2c37522ee99703bf64f840b877096d460c6/src/gfx2sgx.c)
- [The graphics library of the SCC compiler](https://github.com/danielgaskell/scc/blob/4186e2c37522ee99703bf64f840b877096d460c6/doc/graphics.md)
- [conv2SGX's source](https://github.com/salvogendut/conv2SGX/blob/d809c611145235fb36d0376cfb6744106e92078a/conv2sgx.py)
- [ZX0](https://github.com/einar-saukas/ZX0/tree/ecde3a2ae05061fe06469ed46df81a33b7de7d86)
