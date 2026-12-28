---
id: gspack-pic
name: "GsPack picture"
also_known_as: ["GsPIC", "GSWIN5 GRP"]
kinds: ["raster"]
extensions: ["pic", "grp"]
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

# GsPack picture

Packed bitmaps from the archives of GsWin 5, an engine for Japanese visual novels on Windows. Its archives start with `DataPack5` or `GsPack`. GARbro uses the ending `.pic`, which its author made up; Verviewer calls the files GRP.

## How to recognise it

The file starts with the bytes 00 00 04 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns pictures with 8 and 32 bits into PNG |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture. Its README says that GPT-5 wrote it in imitation of GARbro |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GsPack/ImageGS.cs): all depths
- [arc_unpacker, `gs_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/gs/gs_image_decoder.cc): the same header, for 8 and 32 bits
- [Verviewer, `GSWIN5 GRP.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/GSWIN5%20GRP.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for games that GARbro names, among them Aiyoku no Apron, Para-Sol, Puni Puni Handmaid and Touka Gettan; it has only their music.

## Related formats

- [Cherry Soft GRP picture](../c/cherry-soft-grp.md): pictures of an older version of the engine

## Technical specification

All numbers have four bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | 0x00040000 |
| 0x04 | packed size |
| 0x08 | unpacked size |
| 0x0C | size of the header, the place of the data |
| 0x10 | meaning not known |
| 0x14 | width |
| 0x18 | height |
| 0x1C | bits per pixel: 8, 16, 24 or 32 |
| 0x20 | not 0: the fourth byte of a pixel is alpha |
| 0x24 | place on the screen, x |
| 0x28 | place on the screen, y |

GARbro reads the last three only when the header has at least 0x2C bytes.

The data are packed. With 8 bits, the unpacked data start with a palette of 256 colours of four bytes: blue, green, red, unused. Pixels are palette numbers, 16 bits with 5 for red, 6 for green and 5 for blue, or blue, green, red and the fourth byte. The top row comes first and rows aren't filled up.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GsPack/ImageGS.cs)
- [arc_unpacker, `gs_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/gs/gs_image_decoder.cc)
- [Verviewer, `GSWIN5 GRP.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/GSWIN5%20GRP.cs)
