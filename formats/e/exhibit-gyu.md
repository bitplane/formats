---
id: exhibit-gyu
name: "ExHIBIT GYU picture"
also_known_as: ["GYU"]
kinds: ["raster"]
extensions: ["gyu", "lvg"]
mime_types: []
platforms: ["Windows"]
developers: ["Retouch"]
first_released: "<=2003"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# ExHIBIT GYU picture

The picture of ExHIBIT, a Japanese engine for visual novels by Retouch. The pixels are packed, and ten pairs of bytes in the packed data are swapped so that a key is needed to open it.

## How to recognise it

Starts with `GYU` and the byte 1A (hex).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture; also puts a difference picture on its base |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns the picture into a BMP |
| [gyu2bmp by asmodean](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/gyu2bmp.html) | turns the picture into a BMP |
| [ExtractData](https://github.com/lioncash/ExtractData) | turns the picture into a BMP |
| [arc_conv](https://github.com/amayra/arc_conv) | converts the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGYU.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ExHibit/ImageGYU.cs)
- [Crass, `ExHIBIT.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ExHIBIT/ExHIBIT.cpp): names the engine and its maker
- [ExtractData, `Retouch.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/Retouch.cpp): fills in a grey palette when the palette is all black
- [arc_conv, `conv_gyu.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_gyu.asm)
- [asmodean, gyu2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/gyu2bmp.html): the page of the tool, with the products it was tried on; the source came with it

## Samples

None recorded yet.

## Original software

- [EVE: New Generation X](https://archive.org/details/eve-new-generation-x), first edition, the disc for Windows

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GYU`, 1A |
| 0x04 | 2 | flags: 3 means alpha values from 0 to 255; 80 (hex) marks a difference picture |
| 0x06 | 2 | packing: 0100 (hex) none, 0800 the engine's own, others LZSS |
| 0x08 | 4 | key |
| 0x0C | 4 | bits per pixel: 8, 24 or 32 |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x18 | 4 | size of the packed pixels |
| 0x1C | 4 | size of the alpha part, or 0 |
| 0x20 | 4 | number of colours in the palette |
| 0x24 | | palette (blue, green, red, unused), pixels, alpha part |

**Key.** The key starts a Mersenne Twister (MT19937) with the first way of filling its table, from before 2002: for each of the 624 entries the upper 16 bits come from the seed, then the seed becomes 69069 × seed + 1, the lower 16 bits are the upper 16 of the new seed, and the seed is changed in the same way once more. Ten times two numbers are drawn from it, each reduced to the size of the packed pixels, and the bytes at these two places change places. The key FFFFFFFF means that nothing was swapped. When the key is 0, it was taken out of the file and is kept elsewhere in the game; GARbro needs a list for these games.

**LZSS.** LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**The engine's own packing.** Four bytes are skipped, and the first byte of the picture stands plain. Then bits are read from the top of a byte; whole bytes that are needed come from the same stream after it.

| Bits | Meaning |
|---|---|
| `1` | a plain byte |
| `01` | two bytes, high one first: 8192 less the top 13 bits is the way back, the low three bits are a length. When these are not 0, length + 2 bytes are copied. When they are 0, a further byte has the length less 1; a 0 there ends the data |
| `00` | two bits with the length less 2, then a byte; 256 less this byte is the way back |

**Pixels.** The bottom row comes first, and each row is filled up to a multiple of four bytes. The colours are blue, green, red, with a fourth, unused byte at 32 bits.

**Alpha.** One byte for each pixel with the same order and filling, plain when the size fits, otherwise LZSS. Without the flag 3 the values go from 0 to 16 and are multiplied by 16, with 255 as the limit.

**Difference picture.** In a file with the flag 80, 1,008 bytes before the end, stands a short text with three numbers and commas between them: the number of the base picture, and the place x and y where this one is put.

## Open questions and notes

Crass reads the flags and the packing as one number of four bytes and says that the modes with the bits 40 and 80 (hex) aren't supported.

## Sources

- [GARbro, `ImageGYU.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ExHibit/ImageGYU.cs)
- [Crass, `ExHIBIT.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ExHIBIT/ExHIBIT.cpp)
- [ExtractData, `Retouch.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/Retouch.cpp)
- [arc_conv, `conv_gyu.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_gyu.asm)
- [asmodean, gyu2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/gyu2bmp.html)
