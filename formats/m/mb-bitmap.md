---
id: mb-bitmap
name: "BMP with other first letters"
also_known_as: ["BMP/MB"]
kinds: ["raster"]
extensions: ["bmp", "gra", "xxx"]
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

# BMP with other first letters

A normal [BMP](../b/bmp.md) file whose first two letters were changed, so that usual programs don't open it. It is found in old Japanese games; GARbro doesn't name a maker.

## How to recognise it

The file starts with `MB`, `MC`, `MK`, `CL` or `XX` instead of `BM`. The rest is a BMP header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes these files; it writes `MB` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImageMB.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game or maker for this format, so there was no name to search for.

## Related formats

- [BMP](../b/bmp.md): the format it is made from

## Technical specification

Put `BM` in the first two bytes, and the file is a BMP file. Nothing else differs.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageMB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImageMB.cs)
