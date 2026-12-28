---
id: eagls-gr
name: "EAGLS GR picture"
also_known_as: ["GR"]
kinds: ["raster"]
extensions: ["gr"]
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

# EAGLS GR picture

The picture of visual novels that use the EAGLS engine: a Windows [BMP](../b/bmp.md) file, packed, with its beginning encrypted.

## How to recognise it

There is no text to go by. The ending `.gr` and the engine's `.pak` and `.idx` archives show it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | converts it |
| [EAGLS Engine Tool](https://github.com/vagmr/Eagls_engine_tool) | turns GR into BMP with 24 or 32 bits, and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eagls/ImageGR.cs), and [`ArcEAGLS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eagls/ArcEAGLS.cs) for the encryption
- [arc_unpacker, `gr_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/eagls/gr_image_decoder.cc)
- [EAGLS Engine Tool, `gr_encode.cpp`](https://github.com/vagmr/Eagls_engine_tool/blob/b7e4c68c71e8796c0e215c9559ef375fbfdde863/src/codec/gr_encode.cpp) (remarks in Chinese): how a file is packed again

## Samples

None recorded yet.

## Original software

No game or copy of the engine was found. The items of the Internet Archive were searched by the name of the engine.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

**Encryption.** The first 5,963 bytes (174B hex) of the file are encrypted, and the last byte of the file belongs to the key. A random number generator (the one by Park and Miller) starts from that byte XOR 123459876. For each byte of the file, from the first on, the state becomes state × 48271 modulo 2147483647; the state / 2147483647 × 256, rounded down, is the number. The number modulo the length of a fixed text picks a character of it, and the byte is XORed with that character. The text stands in the sources. GARbro also has the generator of the C runtime library: state × 214013 + 2531011, of which the bits 16 to 30 are the number; it starts from the last byte as it is. arc_unpacker says, after Crass, that the length of the encrypted part, the text and the generator differ between games.

**Packing.** After that the whole file but the last byte is LZSS data. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

There is no unpacked size. The BMP header, which comes out first, gives the width, the height and the bits for each pixel. With 32 bits the fourth byte is a real alpha value. The size of the file in the BMP header can be wrong; EAGLS Engine Tool says that the engine does not look at it.

## Open questions and notes

- When a program packs a file that is shorter than 5,963 bytes, it has to fill it up first (from EAGLS Engine Tool).

## Sources

- Date: no source
- [GARbro, `ImageGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eagls/ImageGR.cs)
- [`ArcEAGLS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eagls/ArcEAGLS.cs)
- [arc_unpacker, `gr_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/eagls/gr_image_decoder.cc)
- [EAGLS Engine Tool, `gr_encode.cpp`](https://github.com/vagmr/Eagls_engine_tool/blob/b7e4c68c71e8796c0e215c9559ef375fbfdde863/src/codec/gr_encode.cpp)
