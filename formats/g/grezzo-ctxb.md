---
id: grezzo-ctxb
name: "CTXB texture (Grezzo)"
also_known_as: []
kinds: ["texture"]
extensions: ["ctxb"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Grezzo"]
first_released: "<=2011"
date_basis: "sourced limit: the year of a game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CTXB texture (Grezzo)

The textures of the games Grezzo made for the Nintendo 3DS, above all the new versions of The Legend of Zelda: Ocarina of Time and Majora's Mask. A file holds one or more named pictures.

## How to recognise it

Begins with the text `ctxb`. The text `tex ` follows, mostly at offset 0x18.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_grezzo/Images/Ctxb.cs) (Windows, Linux, macOS) | shows, exports and replaces the pictures |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CTXB.cs) (Windows) | converts to PNG |
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Grezzo/CTXB.cs) (Windows) | shows and exports the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Ctxb.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_grezzo/Images/Ctxb.cs)
- [Scarlet, `CTXB.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CTXB.cs): by the person who first worked the format out

## Samples

None recorded yet.

## Original software

- [Majora's Mask 3D, European demo](https://archive.org/details/LNZ-CTR-AJRP-EUR): 1 November 2014, cartridge for shops, `.3ds` file (268,435,456 bytes)
- [Ocarina of Time 3D, USA](https://archive.org/details/the-legend-of-zelda-ocarina-of-time-3-d-usa-ntsc): `.cia` file (477,205,504 bytes)
- [Majora's Mask 3D, USA, revision 1](https://archive.org/details/legend-of-zelda-the-majoras-mask-3-d-usa-en-fr-es-rev-1)

The files are not visible in the file lists.

## Related formats

- [CTX 10 texture (Kadokawa)](../k/kadokawa-ctx.md) and [STEX texture (Atlus)](../a/atlus-stex.md): other textures of the console that use the same numbers for the format

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ctxb` |
| 0x04 | 4 | size of the file |
| 0x08 | 4 | number of sections |
| 0x0C | 4 | not known, or the high half of the number before |
| 0x10 | 4 | where the first section is |
| 0x14 | 4 | where the pixel data begins |

The section is the text `tex` and a space, its size and the number of pictures (4 bytes each), and then 36 bytes for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the pixels |
| 0x04 | 2 | number of mipmaps, with the picture itself |
| 0x06 | 1 | 1 if the picture is ETC1 |
| 0x07 | 1 | 1 if it is the sides of a cube |
| 0x08 | 2 + 2 | width, height |
| 0x0C | 2 | order of the parts of a pixel |
| 0x0E | 2 | type of a pixel |
| 0x10 | 4 | where the pixels are, counted from the pixel data |
| 0x14 | 16 | name |

The numbers for order and type are the same as in [CTX 10 texture (Kadokawa)](../k/kadokawa-ctx.md). For ETC1 the type doesn't count. The pixels are in tiles of 8 × 8, one row of tiles after the other. Inside a tile the bits of x and y are mixed, with x in the lowest bit.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, The Legend of Zelda: Ocarina of Time 3D](https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_3D): the game came out in 2011
- [Kuriimu2, `Ctxb.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_grezzo/Images/Ctxb.cs)
- [Scarlet, `CTXB.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CTXB.cs)
