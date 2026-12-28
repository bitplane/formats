---
id: hmp-cbf
name: "h.m.p CBF and MBP picture"
also_known_as: ["CBF", "CBF/MA", "MBP"]
kinds: ["raster"]
extensions: ["cbf", "mbp"]
mime_types: []
platforms: ["Windows"]
developers: ["h.m.p", "Sepia"]
first_released: "<=1999"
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

# h.m.p CBF and MBP picture

Two plain pictures with 15 bits per pixel from Windows visual novels of the group h.m.p.

## How to recognise it

A CBF file starts with `MA-CBF`. An MBP file has no signature. Its length is 2 × width × height + 8.

## Versions and variants

| Ending | Pixels start at | First row |
|---|---|---|
| `.cbf` | 0x24 | bottom |
| `.mbp` | 0x08 | top |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCBF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/hmp/ImageCBF.cs): the kind with a signature, with the date
- [GARbro, `ImageMBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/hmp/ImageMBP.cs): the kind without

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the games Hikari no Naka de Dakishimete (Sepia, 1999), Rinjin Mousou (Sepia, 2000) and Depaga (Sweet, 2000).

## Related formats

- [BeF ALP mask](../h/hmp-bef-alp.md)

## Technical specification

Numbers have the low byte first.

**CBF**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 6 | `MA-CBF` |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x24 | | pixels, the bottom row first |

The other bytes aren't known.

**MBP**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width |
| 0x04 | 4 | height |
| 0x08 | | pixels, the top row first |

A pixel has 2 bytes: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14. Rows have no padding.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro for CBF. For MBP it is 2000.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageCBF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/hmp/ImageCBF.cs)
- [GARbro, `ImageMBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/hmp/ImageMBP.cs)
