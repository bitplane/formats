---
id: eushully-agf
name: "Eushully AGF picture"
also_known_as: ["ACGF"]
kinds: ["raster"]
extensions: ["agf"]
mime_types: []
platforms: ["Windows"]
developers: ["Eushully", "ARC Software Laboratory"]
first_released: "<=2005"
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

# Eushully AGF picture

The picture of the games of the Japanese maker Eushully and some related labels. Crass calls the engine ARCGameEngine and names ARC Software Laboratory as its maker. Inside it is a Windows bitmap in two packed parts, with an optional third part for the transparency.

## How to recognise it

Starts with `ACGF` and then 1 or 2 as a number of four bytes. Some files have four zero bytes in place of `ACGF`. Files with this ending can also be plain BMP pictures or MPEG films; Crass looks for both.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |
| [agf2bmp by asmodean](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exs4alf.html) | turns the picture into a BMP; part of exs4alf |
| [amayui-cn](https://github.com/neko-para/amayui-cn) | its scripts read the picture and write it again. The repository has a file for AI agents (`AGENTS.md`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eushully/ImageAGF.cs)
- [Crass, `ARCGameEngine.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ARCGameEngine/ARCGameEngine.cpp): names the fields of the bitmap header
- [amayui-cn, `format.js`](https://github.com/neko-para/amayui-cn/blob/4b8021bbaa18d0f40f6c93b27bc4b20edf652e9f/scripts/agf/format.js): also handles files without the first header
- [asmodean, exs4alf](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exs4alf.html): the page of the tool, with the products it was tried on; the source came with it

## Samples

None recorded yet.

## Original software

- [Himegari Dungeon Meister](https://archive.org/details/20231212_20231212_1839), Eushully, April 2009, the disc for Windows
- [Kamidori Alchemy Meister](https://archive.org/details/KAMIDORI), Eushully, April 2011, the disc for Windows, with an English translation in a folder of its own
- [The maker's page on Himegari Dungeon Meister](https://www.eukleia.co.jp/eushully/eu010.html), in Japanese

## Related formats

- [Eushully GP picture](../e/eushully-gp.md): the older picture of the same maker
- [BMP](../b/bmp.md): the picture inside
- [Aoi AGF](../a/aoi-agf.md): another format with the same ending

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ACGF`, or zero |
| 0x04 | 4 | 1: 24 bits per pixel, 2: 32 bits (with an alpha part) |
| 0x08 | 4 | zero |
| 0x0C | 4 | unpacked size of the first part |
| 0x10 | 4 | the unpacked size again |
| 0x14 | 4 | packed size of the first part |
| 0x18 | | first part |

The second part follows directly: three numbers as at 0x0C, then its data. A part is only packed when the sizes differ. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**First part.** It is the header of a BMP file with two filling bytes before the info header, so that this one starts at 0x10. The width is at 0x14, the height at 0x18 and the bits per pixel, a number of two bytes, at 0x1E. With 8 bits or fewer the palette starts at 0x38, with blue, green, red and an unused byte for each colour.

**Second part.** The pixels as in a BMP: the bottom row first, each row filled up to a multiple of four bytes, 4 or 8 bits with palette, or blue, green, red (with 32 bits a fourth byte that isn't used).

**Alpha part**, only with type 2:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ACIF` |
| 0x04 | 4 | type, 2 |
| 0x08 | 4 | zero |
| 0x0C | 4 | length |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x18 | 12 | the three sizes, as above |
| 0x24 | | one byte for each pixel, top row first, no filling |

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageAGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eushully/ImageAGF.cs)
- [Crass, `ARCGameEngine.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ARCGameEngine/ARCGameEngine.cpp)
- [amayui-cn, `format.js`](https://github.com/neko-para/amayui-cn/blob/4b8021bbaa18d0f40f6c93b27bc4b20edf652e9f/scripts/agf/format.js)
- [asmodean, exs4alf](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exs4alf.html)
