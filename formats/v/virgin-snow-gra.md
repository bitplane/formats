---
id: virgin-snow-gra
name: "Virgin Snow GRA picture"
also_known_as: ["GRA", "GRA/VS"]
kinds: ["raster"]
extensions: ["gra"]
mime_types: []
platforms: ["Windows"]
developers: ["Kurumi"]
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

# Virgin Snow GRA picture

A BMP file in a scrambled zlib stream, from a Windows visual novel. In GARbro it stands with the formats of the maker Kurumi.

## How to recognise it

The file starts with the text `Virgin Snow Compressed Data 1.0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kurumi/ImageGRA.cs): the whole format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Kurumi GRA picture](../k/kurumi-gra.md): another picture with the same ending

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 31 | `Virgin Snow Compressed Data 1.0` |
| 0x1F | 1 | not checked by GARbro |
| 0x20 | | scrambled data |

Combine the bytes from 0x20 on by exclusive or with 5A hex and A5 hex in turn, beginning with 5A. The result is a [zlib](https://www.zlib.net/) stream, and that holds a whole [BMP](../b/bmp.md) file.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kurumi/ImageGRA.cs)
