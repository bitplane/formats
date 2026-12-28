---
id: crossnet-grb
name: "CrossNet GRB picture"
also_known_as: ["GRB"]
kinds: ["raster"]
extensions: ["grb"]
mime_types: []
platforms: ["Windows"]
developers: ["CrossNet"]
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

# CrossNet GRB picture

A picture with 256 or 2 colours of the visual novel maker CrossNet. Each byte is either new or copied from one of three neighbours, and each row can choose its neighbours.

## How to recognise it

There is no signature. The first four bytes are the number 8 or 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/CrossNet/ImageGRB.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for CrossNet by title and in its full texts, without a result. A web search for the maker and its games found nothing either.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | bits per pixel: 8 or 1 |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | where the control bits are |
| 0x0C | 4 | not known |
| 0x10 | 4 | where the new bytes are |
| 0x14 | 4 | not known |
| 0x18 | | palette: 256 or 2 colours of blue, green, red and an unused byte |
| | height | one byte for each row: the way of copying, 0 to 3 |

Each row is filled up to a multiple of 4 bytes. The bottom row comes first. Each byte of a row has two control bits, the highest ones of a control byte first. 0 takes the next new byte. 1 to 3 copy a finished byte:

| Way of the row | 1 | 2 | 3 |
|---|---|---|---|
| 0 | 1 to the left | the row before | the row before, 1 to the left |
| 1 | 1 to the left | 2 to the left | 3 to the left |
| 2 | the row before | 2 rows before | 3 rows before |
| 3 | the row before, 1 to the left | the row before | the row before, 1 to the right |

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGRB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/CrossNet/ImageGRB.cs)
