---
id: sysd-dbm
name: "SYSD DBM picture"
also_known_as: ["LiLiM DBM"]
kinds: ["raster"]
extensions: ["dbm"]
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

# SYSD DBM picture

A packed picture of the Japanese visual novel engine that GARbro calls SYSD. arc_unpacker has it under the maker LiLiM. One kind holds a colour picture and a mask of the same size.

## How to recognise it

The file starts with `DM`, and the four bytes from offset 4 are the length of the file. The byte at offset 2 is 0, 1 or 4 in the files GARbro accepts, and offset 3 is 0.

## Versions and variants

| Number at 0x0E | Contents, by arc_unpacker |
|---|---|
| 1, 2, 3 | 24-bit colours |
| 4 | a mask and a 24-bit picture |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; it doesn't look at the kind, so a mask isn't taken apart from the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG and uses the mask |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/SysD/ImageDBM.cs)
- [arc_unpacker, `dbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lilim/dbm_image_decoder.cc) and [`common.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lilim/common.cc): the picture and the packed block

## Samples

None recorded yet.

## Original software

Not found. GARbro names the game Nakanai Neko with the engine. It and the maker's name LiLiM were looked for in the titles of archive.org.

## Related formats

- [LiLiM ABM picture](../l/lilim-abm.md) and [LiLiM IMG hidden picture](../l/lilim-img.md): other pictures of the maker LiLiM

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `DM` |
| 0x02 | 2 | 0, 1 or 4 in GARbro's list; the meaning isn't known |
| 0x04 | 4 | length of the file |
| 0x08 | 2 | not known |
| 0x0A | 2 | width |
| 0x0C | 2 | height |
| 0x0E | 4 | kind |
| 0x12 | 2 | 1 |
| 0x14 | 4 | length of the block |
| 0x18 | | block |

The block:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 = not packed; anything else = packed |
| 1 | 4 | length of the block, with these nine bytes |
| 5 | 4 | length after unpacking |
| 9 | | data |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The pixels are blue, green, red, one byte each, with the bottom row first. In kind 4 the height in the header counts both parts, so the picture has half of it. The first half of the data is the mask, also with three bytes per pixel, and the second half is the picture.

## Open questions and notes

- GARbro ignores the kind, arc_unpacker reads it.

## Sources

- Date: no source
- [GARbro, `ImageDBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/SysD/ImageDBM.cs)
- [arc_unpacker, `dbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lilim/dbm_image_decoder.cc)
- [`common.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/lilim/common.cc)
