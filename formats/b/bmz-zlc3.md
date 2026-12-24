---
id: bmz-zlc3
name: "BMZ (ZLC3)"
also_known_as: ["ZLC3"]
kinds: ["raster"]
extensions: ["bmz"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# BMZ (ZLC3)

A Windows bitmap packed with zlib behind a header of eight bytes, found in several visual novels by different makers.

## How to recognise it

Starts with `ZLC3`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the picture into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBMZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlackRainbow/ImageBMZ.cs)
- [arc_unpacker, `bmz_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/gsd/bmz_image_decoder.cc)
- [exaqugsp by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exaqugsp.html): came with `zlc32bmp`, a tool for this format; the oldest game named is from December 2007

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ZLC3` |
| 4 | 4 | unpacked size, little-endian |
| 8 | | a zlib stream that holds a complete [BMP](../b/bmp.md) |

## Open questions and notes

None recorded yet.

## Sources

- Date limit: the archived page of exaqugsp
- [GARbro, `ImageBMZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlackRainbow/ImageBMZ.cs)
- [arc_unpacker, `bmz_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/gsd/bmz_image_decoder.cc)
- [exaqugsp by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exaqugsp.html)
