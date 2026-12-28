---
id: rits-hbm
name: "Rit's HBM picture"
also_known_as: []
kinds: ["raster"]
extensions: ["hbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Rit's"]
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

# Rit's HBM picture

A 16-bit picture of the Japanese visual novel maker Rit's, plain or packed with zlib.

## How to recognise it

The file starts with `HBM` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Rits/ImageHBM.cs)

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org gave no game of Rit's, and the web archive's list for rits.co.jp is empty.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `HBM`, 0 |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 1 | flags |

| Flag | Meaning |
|---|---|
| 0x10 | packed with zlib; the data starts at 0x14 |
| 0x20 | the bottom row comes first; without it the top row |

Without the flag 0x10 the pixels start at 0x10. A pixel has two bytes: 5 bits blue (lowest), 5 green, 5 red. Rows are filled up to a multiple of four bytes.

## Open questions and notes

- One search of public code found no other reader.

## Sources

- Date: no source
- [GARbro, `ImageHBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Rits/ImageHBM.cs)
