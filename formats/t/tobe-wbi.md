---
id: tobe-wbi
name: "TOBE WBI picture"
also_known_as: ["WBI"]
kinds: ["raster"]
extensions: ["wbi"]
mime_types: []
platforms: ["Windows"]
developers: ["TOBE"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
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

# TOBE WBI picture

A picture with 24 bits per pixel in simple runs, from Windows visual novels of the maker TOBE.

## How to recognise it

The file starts with `WBI-V1.00` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageWBI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tobe/ImageWBI.cs): header and runs, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for One's Own and for the maker TOBE. No address of a site of the maker was found.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 10 | `WBI-V1.00`, 0 |
| 0x0E | 2 | width |
| 0x10 | 2 | height |
| 0x1C | 1 | the run code |
| 0x20 | | packed pixels |

The other bytes of the header aren't known.

Read a pixel: blue, green, red. Then look at the next byte. If it isn't the run code, it is the blue of the next pixel. If it is the run code, one more byte n follows:

- n above 0: the pixel stands for n pixels in all. The next pixel starts after n. Its blue is not checked for the run code.
- n = 0: this is no run. The run code is the blue of the next pixel, and the 0 is left out. Green and red follow after the 0.

The bottom row comes first, without padding.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageWBI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tobe/ImageWBI.cs)
