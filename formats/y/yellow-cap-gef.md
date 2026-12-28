---
id: yellow-cap-gef
name: "Yellow Cap GEF and GGF picture"
also_known_as: ["GEF", "GGF"]
kinds: ["raster"]
extensions: ["gef", "ggf"]
mime_types: []
platforms: ["Windows"]
developers: ["Yellow Cap"]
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

# Yellow Cap GEF and GGF picture

A PNG or BMP picture behind a short header, from Windows visual novels of the maker Yellow Cap.

## How to recognise it

A GEF file starts with the bytes `00 01 01 00` or `00 01 01 FF`, and a PNG file starts at offset 12. A GGF file has `BM` at offset 8.

## Versions and variants

| Ending | Picture inside |
|---|---|
| `.gef` | [PNG](../p/png.md) |
| `.ggf` | [BMP](../b/bmp.md) |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGEF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/YellowCap/ImageGEF.cs): the kind with PNG
- [GARbro, `ImageGGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/YellowCap/ImageGGF.cs): the kind with BMP

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web were searched for the maker.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

**GEF**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `00 01 01 00` or `00 01 01 FF`, meaning not known |
| 0x04 | 4 | width, the same as in the PNG |
| 0x08 | 4 | height, the same as in the PNG |
| 0x0C | | a whole PNG file |

**GGF**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width, the same as in the BMP |
| 0x04 | 4 | height, the same as in the BMP |
| 0x08 | | a whole BMP file |

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGEF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/YellowCap/ImageGEF.cs)
- [GARbro, `ImageGGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/YellowCap/ImageGGF.cs)
