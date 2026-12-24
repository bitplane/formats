---
id: f-and-c-clm
name: "F&C CLM picture"
also_known_as: ["CLM"]
kinds: ["raster"]
extensions: ["clm"]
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

# F&C CLM picture

A packed picture from ADVWin32, the engine of the Japanese maker F&C. The author of piaradish, who rebuilds a game of that engine, found that the program lays these pictures over the scene: bars for the choices and parts of the menus.

## How to recognise it

The file starts with `CLM 1.00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [piaradish](https://github.com/blitzmikyu/piaradish) | rebuilds a game of the engine and reads its pictures. Its README has rules for AI agents that work on it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCLM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageCLM.cs): all depths
- [piaradish, notes on the formats](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/docs/pia2-asset-formats.md): written description of the header, checked with 70 files of 8 bits

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [F&C MCG picture](../f/f-and-c-mcg.md) and [F&C MCA pictures](../f/f-and-c-mca.md): other pictures of the engine

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `CLM 1.00` |
| 0x10 | 4 | place of the data, at least 0x40 |
| 0x1C | 4 | width |
| 0x20 | 4 | height |
| 0x24 | 4 | bits per pixel: 8, 24 or 32 |
| 0x28 | 4 | unpacked size |

The sources say nothing about the other fields. With 8 bits the data start with a palette of 256 colours: blue, green, red and a fourth byte. GARbro leaves the fourth byte out; the notes of piaradish take it for a mark of transparent colours.

The pixels follow, packed with the LZSS that is described on [F&C ACD picture](../f/f-and-c-acd.md). The rows go from top to bottom and are not filled up. Colours are blue, green, red; with 32 bits a fourth byte follows, which GARbro doesn't use.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCLM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageCLM.cs)
- [piaradish, notes on the formats](https://github.com/blitzmikyu/piaradish/blob/c4bab16cc56f4af96d87b154d763194cb5b37e98/docs/pia2-asset-formats.md)
