---
id: parsley-pcg
name: "Software House Parsley PCG picture"
also_known_as: ["PCG0"]
kinds: ["raster"]
extensions: ["pcg"]
mime_types: []
platforms: ["Windows"]
developers: ["Software House Parsley"]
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

# Software House Parsley PCG picture

A plain 32-bit picture from games of the Japanese maker Software House Parsley.

## How to recognise it

The file starts with `PCG0`. Its length is width x height x 4, plus 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/SoftwareHouseParsley/ImagePCG.cs)

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The web archive's list for parsley.co.jp could not be read.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PCG0` |
| 0x04 | 8 | not known |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | | pixels: blue, green, red, alpha, the top row first |

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/SoftwareHouseParsley/ImagePCG.cs)
