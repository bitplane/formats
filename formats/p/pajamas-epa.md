---
id: pajamas-epa
name: "Pajamas EPA picture"
also_known_as: ["EPA", "EP"]
kinds: ["raster"]
extensions: ["epa"]
mime_types: []
platforms: ["Windows"]
developers: ["Pajamas Soft"]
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

# Pajamas EPA picture

A picture with 8, 16, 24 or 32 bits per pixel from Windows visual novels made with the Pajamas Adventure System.

## How to recognise it

The file starts with `EP` and a byte 1. The next byte is 1 or 2.

## Versions and variants

The byte at offset 4 gives the kind of pixels:

| Value | Pixels |
|---|---|
| 0 | 8 bits with a palette |
| 1 | 24 bits |
| 2 | 32 bits |
| 3 | 16 bits |
| 4 | 8 bits with a palette, and opacity |

The byte at offset 3 is 1 for a whole picture and 2 for a part that is laid over another picture.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the kinds with 16, 24 and 32 bits into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns the kinds 0, 1, 2 and 4 into BMP |
| [ExtractData](https://github.com/lioncash/ExtractData) | turns the kinds 0, 1, 2 and 4 into BMP |
| [FuckGalEngine](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/PJADV/PrimulaKit/EPA2PNG/epa2png.cpp) | has a program that turns EPA into PNG and one that makes EPA files from BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEPA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Pajamas/ImageEPA.cs): header, packing and all kinds of pixels
- [arc_unpacker, `ep_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/pajamas/ep_image_decoder.cc): the same, without palettes
- [Crass, `PJADV.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui-1.0.4/PJADV/PJADV.cpp): the header with all fields, and the packing
- [ExtractData, `Pajamas.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/Pajamas.cpp): header and packing
- [FuckGalEngine, `Bmp2Epa.cpp`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/PJADV/Bmp2Epa/Bmp2Epa/Bmp2Epa.cpp): a writer

## Samples

None recorded yet.

## Original software

- [Patissier na Nyanko, extras disc](https://archive.org/details/patissier-na-nyanko-dvd-rom-edition-bonus-accessorydisc) (Pajamas Soft, 28 March 2003, Windows): the disc that came with the DVD edition

The game itself wasn't found on archive.org, and whether the extras disc has such pictures isn't known. The web archive's list for pajamas.co.jp has no program. It was not opened for this page.

## Related formats

- [Award BIOS logo](../a/award-bios-logo.md): another format with the ending `.epa`

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `EP` |
| 0x02 | 1 | 1, the version |
| 0x03 | 1 | 1 = whole picture, 2 = a part |
| 0x04 | 1 | kind of pixels, see above |
| 0x05 | 1 | in Crass: number of colours with 8 bits, 0 = 256 |
| 0x06 | 2 | not known |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 4 | only for a part: x position |
| 0x14 | 4 | only for a part: y position |
| 0x18 | 32 | only for a part: a name, see the open questions |

Then, for the kinds 0 and 4, a palette with 256 colours follows: blue, green, red, 3 bytes each. The packed pixels come after it.

**Packing.** The pixels are a chain of pieces that start with a byte. Its upper 4 bits are a code, the lower 4 bits a count.

- Code 0: as many plain bytes follow, 0 to 15.
- Other codes: a copy. If bit 3 of the count is 0, bits 0 to 2 are the length. If it is 1, bits 0 to 2 are the upper bits of the length, and one more byte with the lower 8 bits follows. The code gives the distance back, in bytes:

| Code | Distance | Code | Distance |
|---|---|---|---|
| 1 | 1 | 9 | width + 2 |
| 2 | width | 10 | 2 × width + 1 |
| 3 | width + 1 | 11 | 2 × width − 1 |
| 4 | 2 | 12 | 2 × width − 2 |
| 5 | width − 1 | 13 | width − 2 |
| 6 | 2 × width | 14 | 3 × width |
| 7 | 3 | 15 | 4 |
| 8 | 2 × width + 2 | | |

Distance 1 is the byte before. The length is used as it is. A copy goes byte by byte, so it can repeat what it has just written.

**Pixels.** The bytes of the pixels are stored apart: first the first byte of all pixels, then the second byte of all pixels, and so on. So a width in the table above is one row up. The order is blue, green, red, opacity. The top row comes first.

With kind 4 the opacity, one byte for each pixel, follows after the colours. It is packed as a stream of its own.

With 16 bits the first part has the upper bits of the colours and the second part the lower ones:

| Part | Bits 7 and 6 | Bits 5 to 3 | Bits 2 to 0 |
|---|---|---|---|
| first | upper 2 of red | upper 3 of green | upper 3 of blue |

| Part | Bits 7 to 5 | Bits 4 to 2 | Bits 1 and 0 |
|---|---|---|---|
| second | lower 3 of red | lower 3 of green | lower 2 of blue |

Together this gives 5 bits of red, 6 of green and 5 of blue.

## Open questions and notes

- For a part, Crass, ExtractData and the converter in FuckGalEngine skip 32 bytes with a name after the position. GARbro and arc_unpacker start with the palette or the pixels right after the position, at 0x18. One explanation would be two kinds of files. We couldn't check it without a sample.
- With 16 bits, arc_unpacker puts the two bytes of a pixel together as they are and reads 5 bits for each colour. This differs from GARbro, whose way is described above.
- Crass always reads a palette with 256 colours, whatever the number at 0x05 says.
- The [notes of Crass](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/crass-0.4.14.1/documentation/en/PJADV.txt) say that an older game has files with the same ending that are completely different.

## Sources

- Date: no source
- [GARbro, `ImageEPA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Pajamas/ImageEPA.cs)
- [arc_unpacker, `ep_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/pajamas/ep_image_decoder.cc)
- [Crass, `PJADV.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui-1.0.4/PJADV/PJADV.cpp)
- [ExtractData, `Pajamas.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/Pajamas.cpp)
- [FuckGalEngine, `Bmp2Epa.cpp`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/PJADV/Bmp2Epa/Bmp2Epa/Bmp2Epa.cpp)
