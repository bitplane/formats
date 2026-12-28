---
id: carriere-cgd
name: "Carriere CGD"
also_known_as: ["CGD/CARRIERE"]
kinds: ["raster"]
extensions: ["cgd"]
mime_types: []
platforms: ["Windows"]
developers: ["Carriere"]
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

# Carriere CGD

Plain pictures with 32 bits a pixel from visual novels by the Japanese maker Carriere.

## How to recognise it

Starts with `cgd` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Carriere/ImageCGD.cs): the header and the pixels. A search of public code found no other reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and all its games, without a result. The [site of the maker](https://web.archive.org/web/20041205125056/http://www.carriere.jp/products.html), saved in 2004, lists its games for Windows, among them Marionette (2003) and Angel Maid (2004), and a [page with patches](https://web.archive.org/web/20041209041755/http://www.carriere.jp/support.html). Whether the patches were saved too was not found out.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `cgd`, 0 |
| 4 | 8 | not known |
| 12 | 4 | width, little-endian |
| 16 | 4 | height, little-endian |
| 20 | | pixels |

A pixel is blue, green, red and alpha. The top row comes first and there is no packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Carriere/ImageCGD.cs)
