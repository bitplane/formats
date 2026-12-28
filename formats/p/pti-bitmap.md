---
id: pti-bitmap
name: "PTI bitmap"
also_known_as: ["PTI"]
kinds: ["raster"]
extensions: ["pti"]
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

# PTI bitmap

A [BMP](../b/bmp.md) file with two more bytes in its first header, from Japanese games. GARbro doesn't name a maker.

## How to recognise it

The file starts with `BM`; bytes 14 and 15 are zero and byte 16 is 28 (hex). In a normal BMP file the 28 is byte 14.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePTI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePTI.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game or maker, so there was no name to search for.

## Related formats

- [BMP](../b/bmp.md): the format it is made from
- [PTI image](../p/pti-image.md): other files with this ending

## Technical specification

The first header has 16 bytes, not 14; the last two are zero. The second header (`BITMAPINFOHEADER`, 40 bytes) and all the rest follow as in a BMP file.

GARbro takes the two bytes out and writes the file size new. With 24 bits per pixel the pixels can be two bytes short; it then adds two bytes of FF.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePTI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePTI.cs)
