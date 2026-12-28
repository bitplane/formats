---
id: furyu-rtex
name: "RTEX texture (FuRyu)"
also_known_as: []
kinds: ["texture"]
extensions: ["rtex"]
mime_types: []
platforms: ["Nintendo 3DS", "PlayStation Vita"]
developers: ["FuRyu"]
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
needs: ["date", "samples"]
---

# RTEX texture (FuRyu)

The textures of games by FuRyu, such as Gaki no Tsukai on the Nintendo 3DS. One file is one picture, mostly packed with zlib.

## How to recognise it

Begins with the text `RTEX` and four zero bytes. The picture data mostly begins with the text `RZ`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/FurYu/plugin_furyu/Images/Rtex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture (3DS) |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/RTEX.cs) (Windows) | converts the picture to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Rtex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/FurYu/plugin_furyu/Images/Rtex.cs): the 3DS
- [Scarlet, `RTEX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/RTEX.cs): a second reader, with more formats. Its author wasn't sure of the meaning of the format fields

## Samples

None recorded yet.

## Original software

- [Downtown no Gaki no Tsukai ya Arahende!! Zettai ni Tsukamatte wa Ikenai Gasu Kurobikari Land](https://archive.org/details/downtown-no-gaki-no-tsukai-ya-arahende-zettai-ni-tsukamatte-wa-ikenai-gasu-kurobikari-land): 17 December 2015, for the Nintendo 3DS, `.3ds` file of 152,551,424 bytes

The page there names other companies as makers. That it is the game meant by the source is likely by the name, but not proven.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the 3DS

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `RTEX` |
| 0x04 | 4 | zero |
| 0x08 | 2 + 2 | width, height |
| 0x0C | 2 + 2 | stored width, stored height |
| 0x10 | 4 | where the picture data begins |
| 0x14 | 4 | size of the picture data |
| 0x18 | 2 | format |
| 0x1A | 2 | order of the pixels: 0x20 is the tile order of the 3DS |
| 0x1C | 4 | maybe the bytes in a row |

The picture data mostly begins with `RZ` and the size after unpacking (4 bytes). A zlib stream follows, 6 bytes after the start of the data. Scarlet also takes data without `RZ`, as plain pixels.

| Format | Pixels | Named by |
|---|---|---|
| 0x02 | 32 bits | Scarlet |
| 0x04 | 32 bits | Kuriimu2 |
| 0x0D | 16 bits, 4 for each part | Scarlet |
| 0x14 | 24 bits | Scarlet |
| 0x1F | 16 bits, 5 red, 6 green, 5 blue | Kuriimu2 |
| 0x33 | 8 bits grey, 8 alpha | Scarlet |
| 0x34 | 4 bits grey, 4 alpha | both |
| 0x1014 | DXT1 | Scarlet |
| 0x4002 | DXT5 | Scarlet |

In the files of the 3DS the pixels are in tiles of 8 × 8, and the bottom row comes first.

## Open questions and notes

- The two readers cut the field at 0x18 in different ways: Kuriimu2 takes one byte for the format, Scarlet two.

## Sources

- Date: no source
- [Kuriimu2, `Rtex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/FurYu/plugin_furyu/Images/Rtex.cs)
- [Scarlet, `RTEX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/RTEX.cs)
