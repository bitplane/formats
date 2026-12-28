---
id: hmp-bef-alp
name: "BeF ALP mask"
also_known_as: ["ALP", "ALP/BeF"]
kinds: ["raster"]
extensions: ["alp"]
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

# BeF ALP mask

A bare mask of 320 × 480 pixels with 65 steps of opacity. In GARbro it stands with the formats of the maker h.m.p.

## How to recognise it

There is no signature. The file has exactly 153,600 bytes and the ending `.alp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it as greys |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageALP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/hmp/ImageALP.cs): the whole format

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the games that GARbro names beside BeF, "Akirame Mania na Onna" and "Manatsu no Yoru no Yume".

## Related formats

- [h.m.p CBF and MBP picture](../h/hmp-cbf.md)

## Technical specification

There is no header. The file is 320 × 480 bytes, one for each pixel, the top row first. A byte goes from 0 to 64. GARbro multiplies it by 255 and divides by 64 to get a grey.

## Open questions and notes

- The source doesn't say what BeF stands for.
- The source doesn't say if 64 means full or no opacity.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageALP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/hmp/ImageALP.cs)
