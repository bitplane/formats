---
id: nippon-ichi-nmt
name: "Nippon Ichi NMT texture"
also_known_as: ["nismultitexform"]
kinds: ["raster", "texture"]
extensions: ["nmt"]
mime_types: []
platforms: ["PlayStation Vita", "PlayStation 3", "Windows"]
developers: ["Nippon Ichi Software"]
first_released: "<=2014"
date_basis: "sourced limit: the year of the PlayStation Vita version of Disgaea 4"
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

# Nippon Ichi NMT texture

A texture of Nippon Ichi Software from Disgaea 4 on the PlayStation Vita. It can hold several palettes for one picture, which the game uses for effects.

## How to recognise it

Begins with the text `nismultitexform` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/NMT.cs) (Windows) | converts to PNG |
| [GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NipponIchi/ImageNMT.cs) (Windows) | shows and converts pictures of 32 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet, `NMT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/NMT.cs): all the kinds
- [GARbro, `ImageNMT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NipponIchi/ImageNMT.cs): a second reader, for 32 bits only
- [Disgaea Modding Knowledge, `textures.md`](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md): a written description of this and other textures of the maker. Most of the commits of this repository are marked as written with Claude

## Samples

None recorded yet.

## Original software

- [Makai Senki Disgaea 4](https://archive.org/details/redump_disc_61293) (Nippon Ichi Software, PlayStation 3): the Japanese disc

The format comes from the later version for the PlayStation Vita, which was not found. Whether the PlayStation 3 disc has it isn't known. It was not opened for this page.

## Related formats

- [TXF texture (Disgaea 4)](../n/nippon-ichi-txf.md) and [TX2 and TXP textures (Nippon Ichi Software)](../n/nippon-ichi-tx2.md): other textures by the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `nismultitexform` and zero |
| 0x10 | 4 | not known, maybe 0 |
| 0x14 | 4 + 4 | sizes, twice almost the size of the file |
| 0x1C | 4 | not known, maybe 0 |
| 0x20 | 1 | format |
| 0x21 | 4 | not known |
| 0x25 | 1 | number of palettes |
| 0x26 | 2 | width |
| 0x28 | 2 | height |
| 0x2A | 2 | not known, maybe 1 |
| 0x2C | 2 | bytes in a row |
| 0x2E | 2 | not known, maybe 0 |
| 0x30 | | the palettes, then the pixels |

| Format | Pixels |
|---|---|
| 0x02 | 32 bits: blue, green, red, alpha |
| 0x0A | 4 bits, palettes of 16 colours |
| 0x0E | 8 bits, palettes of 256 colours |

A colour of a palette has 4 bytes: blue, green, red, alpha. After the pixels come 32 bytes or more that begin with the text `nis uti chu eoc `.

## Open questions and notes

- The order of the two pixels in a byte of the 4-bit kind should be checked against a file.

## Sources

- Date: [Wikipedia, Disgaea 4](https://en.wikipedia.org/wiki/Disgaea_4): the Vita version came out in January 2014. The format may be older
- [Disgaea Modding Knowledge, `textures.md`](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md)
- [Scarlet, `NMT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/NMT.cs)
- [GARbro, `ImageNMT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NipponIchi/ImageNMT.cs)
