---
id: nis-nmt
name: "Nippon Ichi NMT texture"
also_known_as: ["nismultitexform"]
kinds: ["raster", "texture"]
extensions: ["nmt"]
mime_types: []
platforms: ["PlayStation Vita", "PlayStation 3", "Windows"]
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
needs: ["date", "samples", "original software"]
---

# Nippon Ichi NMT texture

A texture of the Japanese game maker Nippon Ichi Software. The indexed kinds can hold several palettes for one picture.

## How to recognise it

The file starts with `nismultitexform` and a zero byte.

## Versions and variants

| Byte at 0x20 | Pixels |
|---|---|
| 0x02 | 32-bit colours |
| 0x0A | 4-bit indexed |
| 0x0E | 8-bit indexed |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the 32-bit kind |
| [Scarlet](https://github.com/xdanieldzd/Scarlet) | turns the three kinds into PNG, one picture per palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Disgaea Modding Knowledge, `textures.md`](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md): a written description of this and other textures of the maker. Most of the commits of this repository are marked as written with Claude
- [Scarlet, `NMT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/NMT.cs)
- [GARbro, `ImageNMT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NipponIchi/ImageNMT.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `nismultitexform`, 0 |
| 0x10 | 16 | four numbers, not known; two of them are close to the size of the file |
| 0x20 | 1 | kind of pixel |
| 0x21 | 4 | not known |
| 0x25 | 1 | number of palettes |
| 0x26 | 2 | width |
| 0x28 | 2 | height |
| 0x2A | 2 | not known |
| 0x2C | 2 | length of a row in bytes |
| 0x2E | 2 | not known |
| 0x30 | | palettes, then pixels |

A palette has 16 or 256 colours of four bytes: blue, green, red, alpha. The 32-bit pixels have the same order. The top row comes first. After the pixels there is an end block of at least 32 bytes that starts with `nis uti chu eoc `.

## Open questions and notes

- The order of the two pixels in a byte of the 4-bit kind should be checked against a file.

## Sources

- Date: no source
- [Disgaea Modding Knowledge, `textures.md`](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md)
- [Scarlet, `NMT.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/NMT.cs)
- [GARbro, `ImageNMT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/NipponIchi/ImageNMT.cs)
