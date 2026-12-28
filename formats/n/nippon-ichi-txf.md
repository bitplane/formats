---
id: nippon-ichi-txf
name: "TXF texture (Disgaea 4)"
also_known_as: []
kinds: ["texture"]
extensions: ["txf"]
mime_types: []
platforms: ["PlayStation 3", "PlayStation Vita", "PlayStation 4", "Windows"]
developers: ["Nippon Ichi Software"]
first_released: "<=2011"
date_basis: "sourced limit: the year of Disgaea 4"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# TXF texture (Disgaea 4)

The textures of games by Nippon Ichi Software from the time of the PlayStation 3, such as Disgaea 4. A header of 16 bytes is followed by one picture.

## How to recognise it

There is no signature. The size at offset 12, high byte first, and the 16 bytes of the header make the size of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXF.cs) (Windows) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet, `TXF.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXF.cs): the reader this page follows
- [Disgaea Modding Knowledge, textures](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md): which games use it. The notes were written partly with an AI helper

## Samples

None recorded yet.

## Original software

- [Makai Senki Disgaea 4](https://archive.org/details/redump_disc_61293) (Nippon Ichi Software, PlayStation 3): the Japanese disc

It was not opened for this page.

## Related formats

- [TX2 and TXP textures (Nippon Ichi Software)](../n/nippon-ichi-tx2.md) and [NMT texture (nismultitexform)](../n/nippon-ichi-nmt.md): other textures by the same maker
- [NLTX texture](nippon-ichi-nltx.md): the later format of the maker

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | format |
| 0x01 | 3 | not known |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | not known |
| 0x0C | 4 | size of the pixels |
| 0x10 | | pixels |

| Format | Pixels |
|---|---|
| 0x00 | 32 bits: alpha, red, green, blue |
| 0x02, 0x04, 0x06 | DXT1, DXT3, DXT5 |
| 0x0B | 16 bits, high byte first: 1 of alpha, 5 of red, 5 of green, 5 of blue |
| 0x0C | 16 bits, high byte first: 4 each of alpha, red, green, blue |
| 0x0D | 16 bits: 5 of red, 6 of green, 5 of blue. The author of Scarlet only assumes this one |

## Open questions and notes

- The notes on Disgaea say that some files called `.txf` in Disgaea 5 are DDS files, and that in Disgaea D2 the texture is packed and comes after the text `txf` and a zero byte.

## Sources

- Date: [Wikipedia, Disgaea 4](https://en.wikipedia.org/wiki/Disgaea_4): the game came out in February 2011. The format may be older
- [Scarlet, `TXF.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXF.cs)
- [Disgaea Modding Knowledge, textures](https://github.com/Sean13128/Disgaea-Modding-Knowledge/blob/548c51d9b5fa8af1ec1996642382bc55fa0f5f8e/formats/textures.md)
