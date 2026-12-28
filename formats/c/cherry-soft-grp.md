---
id: cherry-soft-grp
name: "Cherry Soft GRP picture"
also_known_as: ["GRP", "GSWIN2"]
kinds: ["raster"]
extensions: ["grp", "pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Cherry Soft"]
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

# Cherry Soft GRP picture

Pictures from Windows visual novels by the Japanese maker Cherry Soft. The layout changed several times under one ending: there are two headers, and the data may be plain, packed, or packed and scrambled.

## How to recognise it

There is no signature. In the older header the bits per pixel (8 or 24) stand at offset 8 and the header is 24 bytes. In the later one offset 8 holds FF FF 00 00 and the header is 40 bytes. In scrambled files byte 3 is A5 and byte 7 is 35 (hex).

## Versions and variants

| Kind | Header | Data |
|---|---|---|
| 1 | 24 bytes; the field at 0x14 is the place of the pixels (0x418 for 8 bits, 0x18 for 24 bits) | palette not packed; each packed byte XORed with the low byte of its own position; bottom row first |
| 2 | 24 bytes; the field at 0x14 is 0x0F0F0F0F | palette and pixels packed together, or both plain if the packed size is 0; bottom row first |
| 3 (GSWIN2) | 40 bytes | palette and pixels packed together, or both plain if the packed size is 0; top row first; also 32 bits |
| Scrambled | 24 bytes, three fields scrambled | as kind 2, with the packed data scrambled |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all four kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the pictures into PNG |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows kind 3. Its README says that GPT-5 wrote it in imitation of GARbro |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cherry/ImageGRP.cs): all four kinds
- [arc_unpacker, `grp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/cronus/grp_image_decoder.cc): the same formats, filed under the name Cronus. It knows more scrambled games than GARbro
- [GARbro, `GsPack/ImageGS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GsPack/ImageGS.cs): kind 3 under the name GSWIN2, "GswSys 2.0 image format", with the ending `.pic`
- [Verviewer, `GSWIN2 GRP.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/GSWIN2%20GRP.cs): kind 3

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and its games Kyrie, Blood Royal, Exile and Crave, without a result. The [site of the maker](https://web.archive.org/web/20040202002800/http://www.cherrysoft.co.jp/cherrysoft/main.htm), saved in 2004, shows Kyrie of January 2004 as its last game.

## Related formats

None known.

## Technical specification

All numbers are 32-bit and little-endian.

| Offset | Older header |
|---|---|
| 0x00 | width |
| 0x04 | height |
| 0x08 | bits per pixel, 8 or 24 |
| 0x0C | packed size |
| 0x10 | unpacked size |
| 0x14 | place of the pixels, or a mark for the kind |
| 0x18 | data |

| Offset | Later header |
|---|---|
| 0x00 | packed size |
| 0x04 | unpacked size |
| 0x08 | 0xFFFF |
| 0x0C | meaning not known |
| 0x10 | width |
| 0x14 | height |
| 0x18 | bits per pixel: 8, 24 or 32 |
| 0x1C | 8 bytes, meaning not known |
| 0x24 | not 0: the fourth byte of a pixel is alpha |
| 0x28 | data |

The palette is 256 colours of blue, green, red and an unused byte. For kind 3, GARbro's GSWIN2 reader and Verviewer don't look at the field at 0x24: they use the fourth byte of the palette or the pixels as alpha when it isn't 0 everywhere. Pixels are blue, green, red (and alpha). The unpacked size counts the palette when it is packed too.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Scrambled files.** Width, height and unpacked size are each XORed with a 32-bit number. The two bytes of every pair in the packed data are swapped and XORed. The numbers aren't in the file; GARbro has one set and arc_unpacker has that and a second one. They stand in the sources. With the second set the data aren't swapped: each byte is XORed with the low byte of a running number. It starts as the sum of all characters of the file name, and after each byte the start number mod 32 is added to it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGRP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cherry/ImageGRP.cs)
- [arc_unpacker, `grp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/cronus/grp_image_decoder.cc)
- [GARbro, `GsPack/ImageGS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GsPack/ImageGS.cs)
- [Verviewer, `GSWIN2 GRP.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/GSWIN2%20GRP.cs)
