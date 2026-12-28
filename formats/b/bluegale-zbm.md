---
id: bluegale-zbm
name: "BlueGale ZBM"
also_known_as: []
kinds: ["raster"]
extensions: ["zbm"]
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

# BlueGale ZBM

A packed Windows bitmap from visual novels by BlueGale.

## How to recognise it

Starts with `amp_`. Pictures by Crowd have the same ending but another format; they start with `SZDD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageZBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlueGale/ImageZBM.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [Bikini Junkie](https://archive.org/details/bikini-junkie-japones_202307), BlueGale, April 2010, for Windows, a visual novel for adults. GARbro's list names it among the games of this maker that it reads; whether it holds pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [BlueGale BBM](bluegale-bbm.md): the same bitmap without the packing

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `amp_` |
| 4 | 2 | version, 1 |
| 6 | 4 | unpacked size |
| 10 | 4 | place of the packed data |

The data are read as bits, highest first. The first bit is skipped. Then come codes of 8 bits:

| Code | Meaning |
|---|---|
| 0 | end |
| 1 to 127 | that many plain bytes follow, 8 bits each |
| 128 to 255 | 10 bits with a distance follow: copy code less 128 bytes of the output; distance 1 is the byte just before |

The result is a [BMP](../b/bmp.md). If it starts with `BD B2`, the first 100 bytes have all their bits turned over.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageZBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlueGale/ImageZBM.cs)
