---
id: g2-bgra
name: "G2 BGRA picture"
also_known_as: ["BGRA", "ARGB"]
kinds: ["raster"]
extensions: ["argb", "arg"]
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

# G2 BGRA picture

An unpacked picture with alpha from the Japanese engine that GARbro calls G2.

## How to recognise it

The file starts with `BGRA`, then four bytes 08.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/G2/ImageBGRA.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the games that GARbro names, Hiru wa Betsu no Kao, Kimi to Koishite Musubarete and Majiresu!!.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `BGRA` |
| 0x04 | 4 | four times 08; probably the bits of each channel |
| 0x08 | 4 | width, low byte first |
| 0x0C | 4 | height, low byte first |
| 0x10 | | the pixels: blue, green, red, alpha, top row first |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageBGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/G2/ImageBGRA.cs)
