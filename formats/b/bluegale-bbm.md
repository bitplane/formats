---
id: bluegale-bbm
name: "BlueGale BBM"
also_known_as: []
kinds: ["raster"]
extensions: ["bbm"]
mime_types: []
platforms: ["Windows"]
developers: ["BlueGale"]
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
needs: ["date", "samples", "documentation"]
---

# BlueGale BBM

A Windows bitmap whose first 100 bytes have all their bits turned over, from visual novels by BlueGale.

## How to recognise it

Starts with the bytes `BD B2`, which are `BM` with all bits turned over.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlueGale/ImageBBM.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [Bikini Junkie](https://archive.org/details/bikini-junkie-japones_202307), BlueGale, April 2010, for Windows, a visual novel for adults. GARbro's list names it among the games of this maker that it reads; whether it holds pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [BlueGale ZBM](bluegale-zbm.md): the packed form
- [BMP](../b/bmp.md)

## Technical specification

Turn over all bits of the first 100 bytes (exclusive or with 0xFF) and the file is a [BMP](../b/bmp.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageBBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlueGale/ImageBBM.cs)
