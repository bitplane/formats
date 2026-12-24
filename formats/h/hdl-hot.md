---
id: hdl-hot
name: "HDL HOT picture"
also_known_as: ["HOT"]
kinds: ["raster"]
extensions: ["hot"]
mime_types: []
platforms: ["Windows"]
developers: ["HDL"]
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

# HDL HOT picture

A picture with 15 bits per pixel, packed with runs, used by the visual novel engine HDL.

## How to recognise it

The file starts with `HOT` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHOT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Hdl/ImageHOT.cs): header and runs

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `HOT` and a zero |
| 0x04 | 3 | not known |
| 0x07 | 1 | flags: GARbro only reads files with bit 0 and bit 5 set |
| 0x08 | 4 | not known |
| 0x0C | 2 | width |
| 0x0E | 2 | height |
| 0x10 | 16 | not known |
| 0x20 | | pixels |

A pixel has 2 bytes: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14. If bit 15 is set, one more byte follows. It says how many times the pixel is written. The top row comes first, and runs go on from row to row.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageHOT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Hdl/ImageHOT.cs)
