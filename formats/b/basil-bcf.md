---
id: basil-bcf
name: "BasiL BCF"
also_known_as: []
kinds: ["raster"]
extensions: ["bcf"]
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

# BasiL BCF

Pictures with 24 bits a pixel and an optional mask, from games that run on the BasiL engine.

## How to recognise it

Starts with `BCF` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBCF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Basil/ImageBCF.cs). A search of public code found no other reader; Crass reads only the engine's [NG3](basil-ng3.md) pictures.

## Samples

None recorded yet.

## Original software

Not found. The sources of the tools name no game, and the titles on archive.org gave nothing for the name.

## Related formats

- [BasiL NG3](basil-ng3.md): another picture format of the engine

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BCF` and 0 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | bytes in a row |
| 12 | 1 | how copies in the pixels are split |
| 13 | 1 | the same for the mask |
| 16 | 4 | place of the pixel data |
| 20 | 4 | place of its flags |
| 24 | 4 | place of the mask data; 0 if there is no mask |
| 28 | 4 | place of its flags |

Pixels are blue, green, red, bottom row first. The mask has one byte a pixel, also with the bottom row first, in rows that aren't filled up. Flags are read from the lowest bit. 0 is a plain byte. 1 is a copy of 2 bytes: the low n bits are the length less 3 and the rest is the distance less 1. The split value 0, 1, 2, 3 or 4 makes n 3, 4, 5, 6 or 7.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageBCF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Basil/ImageBCF.cs)
- [NG3](basil-ng3.md)
