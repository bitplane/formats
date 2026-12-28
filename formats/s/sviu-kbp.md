---
id: sviu-kbp
name: "SVIU KBP picture"
also_known_as: ["KBP1", "KBP2"]
kinds: ["raster"]
extensions: ["kbp"]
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

# SVIU KBP picture

A plain picture, in grey or in full colour, for the Japanese visual novel engine that GARbro calls SVIU System.

## How to recognise it

The file starts with `KBP1` or `KBP2`.

## Versions and variants

GARbro treats both signatures the same way. The difference between them isn't known.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sviu/ImageKBP.cs)

## Samples

None recorded yet.

## Original software

Not found. GARbro names one game with the engine, Fall in Love. It was looked for by name in the titles of archive.org.

## Related formats

- [SVIU GBP picture](../s/sviu-gbp.md): the packed picture of the same engine

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `KBP1` or `KBP2` |
| 0x04 | 4 | not known |
| 0x08 | 2 | width |
| 0x0A | 2 | not known |
| 0x0C | 2 | height |
| 0x0E | 2 | not known |
| 0x10 | 4 | place of the pixels |

Numbers have the low byte first. No field gives the depth. The reader divides the length of the pixel data by the number of pixels: 1 means 8-bit grey, 4 means blue, green, red and an unused byte. The top row comes first and nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageKBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sviu/ImageKBP.cs)
