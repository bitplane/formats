---
id: f-and-c-mca
name: "F&C MCA pictures"
also_known_as: ["MCA"]
kinds: ["raster", "animation"]
extensions: ["mca"]
mime_types: []
platforms: ["Windows"]
developers: ["F&C"]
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

# F&C MCA pictures

Several pictures in one file, from ADVWin32, the engine of the Japanese maker F&C. In the game that piaradish rebuilds they are strips of poses, and eyes and mouths that are laid over a figure.

## How to recognise it

The file starts with `MCA ` (the letters and a space).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | opens the file as a folder with pictures; the key has to be given |
| [piaradish](https://github.com/blitzmikyu/piaradish) | rebuilds a game of the engine and reads these files. Its README has rules for AI agents that work on it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ArcMCA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ArcMCA.cs): the reader
- [piaradish, notes on the formats](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/docs/pia2-asset-formats.md) and [`pia2img.py`](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/piaradish/pia2img.py): written description, checked with 255 files, and the reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [F&C MCG picture](../f/f-and-c-mcg.md): the single picture

## Technical specification

All numbers have the low byte first and are four bytes long.

| Offset | Meaning |
|---|---|
| 0x00 | `MCA ` |
| 0x04 | version, 1 (piaradish) |
| 0x10 | place of the table |
| 0x14 | bits per pixel |
| 0x20 | number of pictures |

At the place of the table stands a palette of 256 colours with four bytes each when the pictures have 8 bits. Then comes the place of each picture. A picture has a header of 0x20 bytes:

| Offset | Meaning |
|---|---|
| 0x00 | 0 plain, 1 packed |
| 0x04 | x position (piaradish) |
| 0x08 | y position (piaradish) |
| 0x0C | width |
| 0x10 | height |
| 0x14 | packed size |
| 0x18 | unpacked size |

The data are scrambled with a key of one byte in the same way as [F&C MCG picture](../f/f-and-c-mcg.md) 1.01, but here the last byte is scrambled too, so the first number added to the key is the full length. After that a packed picture is unpacked with the LZSS from [F&C ACD picture](../f/f-and-c-acd.md). The rows are filled up to a multiple of four bytes. Without palette the colours are blue, green, red.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ArcMCA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ArcMCA.cs)
- [piaradish, notes on the formats](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/docs/pia2-asset-formats.md)
- [`pia2img.py`](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/piaradish/pia2img.py)
