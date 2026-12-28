---
id: psm-png
name: "PSM picture"
also_known_as: ["PSM"]
kinds: ["raster"]
extensions: ["psm"]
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

# PSM picture

A [PNG](../p/png.md) file with one changed byte. It comes from Japanese games; GARbro doesn't name a maker.

## How to recognise it

The file starts with ED 50 4E 47 (hex).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePSM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePSM.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game or maker, so there was no name to search for.

## Related formats

- [Zenos PNX picture](../z/zenos-pnx.md), [PNX scrambled PNG](../p/pnx-xored-png.md): other changed PNG files

## Technical specification

Put 89 (hex) in the place of the first byte. The rest is a PNG file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePSM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePSM.cs)
