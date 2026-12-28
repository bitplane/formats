---
id: mutation-rbm
name: "Mutation RBM picture"
also_known_as: ["RBM"]
kinds: ["raster"]
extensions: ["rbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Mutation"]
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

# Mutation RBM picture

A picture with 24 bits per pixel from the visual novel maker Mutation. Whole pixels are packed in a simple LZ way.

## How to recognise it

The file starts with `RBM` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mutation/ImageRBM.cs): header and packing
- [GARbro, `ArcDPF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mutation/ArcDPF.cs): an archive of this maker, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the game that the sources name; no site of the maker was found.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `RBM`, 0 |
| 0x04 | 2 | not known |
| 0x06 | 2 | width |
| 0x08 | 2 | height |
| 0x0A | | packed pixels |

A byte holds eight flags, from the highest bit down.

- 0: one new pixel, blue, green, red.
- 1: a copy. A number of 2 bytes follows. Its low 4 bits plus 1 are the length, its upper 12 bits plus 1 the distance back. Both count pixels, so distance 1 is the last pixel.

The bottom row comes first, without padding.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageRBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mutation/ImageRBM.cs)
- [GARbro, `ArcDPF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mutation/ArcDPF.cs)
