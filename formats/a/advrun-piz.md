---
id: advrun-piz
name: "ADVRUN PIZ"
also_known_as: ["PIZ"]
kinds: ["raster"]
extensions: ["piz"]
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

# ADVRUN PIZ

A Windows bitmap packed with zlib, used by visual novels that run on the ADVRUN program. Not the same as the PIZ packing inside OpenEXR files.

## How to recognise it

No signature. The first four bytes hold the size of the file less 4, and a zlib stream follows, whose first byte is usually `78`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AdvRun/ImagePIZ.cs): the whole of it

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the engine and for the games that GARbro names.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of bytes that follow, little-endian |
| 4 | | zlib stream |

Unpacked, the stream is a whole BMP file with its header.

## Open questions and notes

- The maker of ADVRUN isn't named in the source.

## Sources

- Date: no source
- [GARbro, `ImagePIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AdvRun/ImagePIZ.cs)
