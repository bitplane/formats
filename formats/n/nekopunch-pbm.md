---
id: nekopunch-pbm
name: "Studio Nekopunch PBM picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio Nekopunch"]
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

# Studio Nekopunch PBM picture

A BMP file packed with LZSS, from the Japanese game maker Studio Nekopunch. It has nothing to do with the Portable Bitmap format that uses the same ending.

## How to recognise it

There is no signature. The lowest three bits of the byte at offset 4 are set, and `BM` follows at offset 5.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows files with the ending `.pbm` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Nekopunch/ImagePBM.cs)

## Samples

None recorded yet.

## Original software

Not found. A search of the titles on archive.org and one web search for the maker gave nothing. No site of the maker was found.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

The first four bytes are the length of the BMP file, low byte first. The packed file starts at offset 4.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The three set bits at offset 4 are the first three marks for plain bytes, which is why `BM` can be read there.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Nekopunch/ImagePBM.cs)
